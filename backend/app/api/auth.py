import os
import pickle
import numpy as np
import shap
from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer
from sqlalchemy.orm import Session
from sqlalchemy import select
from jose import jwt, JWTError

from app.core.database import get_db
import app.models.models as models
import app.schemas.schemas as schemas
from app.core.security import hash_password, verify_password, create_access_token, SECRET_KEY, ALGORITHM
from app.services.extractor import extract_features

router = APIRouter()
oauth2_scheme = OAuth2PasswordBearer(tokenUrl="api/v1/auth/login")


# ================= LOAD TRAINED ML MODEL & SHAP EXPLAINER =================
# Load the real trained XGBoost model on startup
MODEL_PATH = "./ml_models/xgboost.pkl"

if not os.path.exists(MODEL_PATH):
    raise FileNotFoundError(f"Could not find trained model at {MODEL_PATH}. Please run train.py first.")

with open(MODEL_PATH, "rb") as f:
    xgb_model = pickle.load(f)

# Initialize the SHAP TreeExplainer for fast mathematical attributions
shap_explainer = shap.TreeExplainer(xgb_model)

# Feature Names list mapped exactly to the 17 features array indices
FEATURE_NAMES = [
    "URL Length", "Domain Length", "Path Length", "Number of Dots", "Number of Hyphens",
    "Number of Underscores", "Number of Digits", "Number of Special Characters", 
    "Presence of IP Address", "Presence of @ Symbol", "Presence of HTTPS", "URL Entropy",
    "Domain Registration Age", "DNS Resolution Success", "WHOIS Record Availability",
    "SSL Certificate Presence", "Number of Subdomains"
]


# ================= HELPER DEPENDENCY: GET CURRENT USER =================
def get_current_user(token: str = Depends(oauth2_scheme), db: Session = Depends(get_db)) -> models.User:
    credentials_exception = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Could not validate credentials.",
        headers={"WWW-Authenticate": "Bearer"},
    )
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        user_id: str = payload.get("sub")
        if user_id is None:
            raise credentials_exception
    except JWTError:
        raise credentials_exception
        
    stmt = select(models.User).where(models.User.id == int(user_id))
    user = db.execute(stmt).scalar_one_or_none()
    if user is None:
        raise credentials_exception
    return user


# ================= POST: SIGN UP =================
@router.post("/signup", response_model=schemas.UserResponse, status_code=status.HTTP_201_CREATED)
def signup(user_data: schemas.UserCreate, db: Session = Depends(get_db)):
    stmt = select(models.User).where(models.User.email == user_data.email)
    existing_user = db.execute(stmt).scalar_one_or_none()
    if existing_user:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="An account with this email is already registered."
        )
    
    new_user = models.User(
        full_name=user_data.full_name,
        email=user_data.email,
        password_hash=hash_password(user_data.password)
    )
    db.add(new_user)
    db.commit()
    db.refresh(new_user)
    return new_user


# ================= POST: LOGIN =================
@router.post("/login", response_model=schemas.Token)
def login(login_data: schemas.UserLogin, db: Session = Depends(get_db)):
    stmt = select(models.User).where(models.User.email == login_data.email)
    user = db.execute(stmt).scalar_one_or_none()
    if not user or not verify_password(login_data.password, user.password_hash):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Incorrect email address or password."
        )
    return {
        "access_token": create_access_token(data={"sub": str(user.id)}),
        "token_type": "bearer"
    }


# ================= GET: GET USER PROFILE (/me) =================
@router.get("/me", response_model=schemas.UserResponse)
def get_me(current_user: models.User = Depends(get_current_user)):
    return current_user


# ================= POST: REAL ML SCAN & SHAP EXPLANATION =================
@router.post("/scan", response_model=schemas.ScanResponse)
def scan_url(scan_data: schemas.ScanCreate, current_user: models.User = Depends(get_current_user), db: Session = Depends(get_db)):
    raw_url = scan_data.url
    
    # 1. Run active feature extraction (including live socket DNS verification)
    try:
        features_vector = extract_features(raw_url, enable_host=True)
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Malformed URL or extraction failure: {str(e)}"
        )
    
    # Format vector into a 2D array for the XGBoost model
    features_array = np.array([features_vector])
    
    # 2. Run the Real Model Prediction
    prediction = int(xgb_model.predict(features_array)[0])
    probabilities = xgb_model.predict_proba(features_array)[0]
    
    # Map verdict and confidence score
    if prediction == 1:
        verdict = "Malicious"
        confidence = float(probabilities[1]) * 100
    else:
        verdict = "Safe"
        confidence = float(probabilities[0]) * 100

    # 3. Calculate mathematical SHAP attributions for explainability
    shap_values = shap_explainer.shap_values(features_array)[0]
    
    # Get indices of the top features that contributed most heavily to the verdict
    # We sort based on absolute attribution values
    top_indices = np.argsort(np.abs(shap_values))[::-1]
    top_feature_index = int(top_indices[0])
    second_feature_index = int(top_indices[1])
    
    top_feature_name = FEATURE_NAMES[top_feature_index]
    second_feature_name = FEATURE_NAMES[second_feature_index]

    # 4. Generate dynamic plain-English explanation driven by the SHAP values
    normalized_url = raw_url.replace("https://", "").replace("http://", "").replace("www.", "")
    
    if verdict == "Malicious":
        reasoning = (
            f"Lucid flagged this link as Malicious ({confidence:.1f}% confidence) based on our trained XGBoost model. "
            f"The primary mathematical indicator was its {top_feature_name}, followed heavily by its {second_feature_name}. "
            f"These combined traits strongly align with verified brand-spoofing and phishing attack structures."
        )
    else:
        reasoning = (
            f"Lucid verified this link as Safe ({confidence:.1f}% confidence). "
            f"Our explainability pipeline indicates that the URL's {top_feature_name} and {second_feature_name} "
            f"were the strongest signals supporting its legitimacy. The structure possesses no detectable security red flags."
        )

    # 5. Save the real scan to SQLite database
    new_scan = models.Scan(
        user_id=current_user.id,
        url=raw_url,
        normalized_url=normalized_url,
        verdict=verdict,
        confidence_score=round(confidence, 1),
        reasoning=reasoning
    )
    db.add(new_scan)
    db.commit()
    db.refresh(new_scan)
    return new_scan


# ================= GET: FETCH SCAN HISTORY =================
@router.get("/scans", response_model=list[schemas.ScanResponse])
def get_scans(current_user: models.User = Depends(get_current_user), db: Session = Depends(get_db)):
    stmt = select(models.Scan).where(models.Scan.user_id == current_user.id).order_by(models.Scan.scanned_at.desc())
    scans = db.execute(stmt).scalars().all()
    return scans