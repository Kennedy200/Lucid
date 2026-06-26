from datetime import datetime, timedelta, timezone
from jose import jwt, JWTError
from passlib.context import CryptContext

# ================= CONFIGURATION CONSTANTS =================
# In a real production app, these would go in a .env file.
# For local dev and simplicity, we declare them directly here.
SECRET_KEY = "SUPER_SECRET_LUCID_SECURITY_KEY_DO_NOT_SHARE_OR_LEAK"
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 60 * 24  # Tokens last for 24 hours

# Setup Passlib to use secure bcrypt hashing for user passwords
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")


# ================= PASSWORD UTILITIES =================

def hash_password(password: str) -> str:
    """Takes a plain-text password and returns a secure bcrypt hash."""
    return pwd_context.hash(password)


def verify_password(plain_password: str, hashed_password: str) -> bool:
    """Compares a plain password with a stored hash to see if they match."""
    return pwd_context.verify(plain_password, hashed_password)


# ================= JWT TOKEN UTILITIES =================

def create_access_token(data: dict, expires_delta: timedelta | None = None) -> str:
    """
    Generates a secure JSON Web Token (JWT) containing user data (like user_id).
    Used to keep users authenticated on the React frontend.
    """
    to_encode = data.copy()
    
    # Calculate token expiration timestamp
    if expires_delta:
        expire = datetime.now(timezone.utc) + expires_delta
    else:
        expire = datetime.now(timezone.utc) + timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    
    # Add expiration to the token payload
    to_encode.update({"exp": expire})
    
    # Encode and return the JWT token
    encoded_jwt = jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)
    return encoded_jwt