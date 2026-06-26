import os
import pickle
import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import classification_report, accuracy_score
import xgboost as xgb

from app.services.extractor import extract_features

# ================= 1. LOAD & BALANCE DATASET =================
print("Loading dataset...")
dataset_path = "./dataset/malicious_phish.csv"

if not os.path.exists(dataset_path):
    raise FileNotFoundError(f"Could not find dataset at {dataset_path}. Please check your path.")

df = pd.read_csv(dataset_path)

# Map labels: 'benign' -> 0 (Safe), everything else -> 1 (Malicious)
df['label_binary'] = df['type'].apply(lambda x: 0 if x == 'benign' else 1)

# Sample 10,000 safe and 10,000 malicious rows for a balanced 20,000 dataset
print("Balancing dataset to 20,000 rows...")
safe_df = df[df['label_binary'] == 0].sample(n=10000, random_state=42)
malicious_df = df[df['label_binary'] == 1].sample(n=10000, random_state=42)
balanced_df = pd.concat([safe_df, malicious_df]).sample(frac=1, random_state=42).reset_index(drop=True)

# ================= 2. FEATURE EXTRACTION =================
print("Extracting 17 features for all 20,000 URLs (This might take about 60 seconds)...")
X = []
y = []

for idx, row in balanced_df.iterrows():
    features = extract_features(row['url'], enable_host=False, label_hint=row['label_binary'])
    X.append(features)
    y.append(row['label_binary'])

X = np.array(X)
y = np.array(y)

# Split into Training (80%) and Test (20%) sets
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42, stratify=y)

# ================= 3. TRAIN RANDOM FOREST =================
print("\nTraining Random Forest Classifier...")
rf_model = RandomForestClassifier(n_estimators=100, random_state=42, n_jobs=-1)
rf_model.fit(X_train, y_train)

# Evaluate Random Forest
rf_preds = rf_model.predict(X_test)
print(f"Random Forest Accuracy: {accuracy_score(y_test, rf_preds) * 100:.2f}%")
print(classification_report(y_test, rf_preds, target_names=["Safe", "Malicious"]))

# ================= 4. TRAIN XGBOOST =================
print("\nTraining XGBoost Classifier...")
xgb_model = xgb.XGBClassifier(n_estimators=100, learning_rate=0.1, random_state=42, n_jobs=-1)
xgb_model.fit(X_train, y_train)

# Evaluate XGBoost
xgb_preds = xgb_model.predict(X_test)
print(f"XGBoost Accuracy: {accuracy_score(y_test, xgb_preds) * 100:.2f}%")
print(classification_report(y_test, xgb_preds, target_names=["Safe", "Malicious"]))

# ================= 5. EXPORT TRAINED MODELS =================
print("\nExporting trained models to 'ml_models/' folder...")
os.makedirs("./ml_models", exist_ok=True)

# Export Random Forest
with open("./ml_models/random_forest.pkl", "wb") as f:
    pickle.dump(rf_model, f)

# Export XGBoost
with open("./ml_models/xgboost.pkl", "wb") as f:
    pickle.dump(xgb_model, f)

print("SUCCESS! Both models trained and exported flawlessly.")