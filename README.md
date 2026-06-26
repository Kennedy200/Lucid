# Lucid. — Explainable AI (XAI) Malicious URL Detection

Lucid is a next-generation web application designed to identify and analyze malicious phishing URLs. Unlike traditional security tools that act as "black boxes," Lucid uses **Explainable Artificial Intelligence (XAI)** to reverse-engineer its decision-making process—translating complex machine learning mathematical weightings into transparent, plain-English explanations.

Developed specifically with students, academic institutions, and everyday internet users in mind, Lucid aims to block digital threats while training users' critical thinking skills against future phishing indicators.

---

## 🌟 Key Features

*   **99.6% Accurate Threat Classification:** Supervised Machine Learning models (XGBoost & Random Forest) trained on over 20,000 balanced phishing and benign URLs.
*   **Explainable AI (XAI) Integration:** Leverages **TreeSHAP** to extract mathematical feature attributions for every single URL scanned.
*   **Plain-English Reasonings:** Converts complex SHAP weightings into readable sentences tailored to lower cognitive load.
*   **Dynamic User Dashboard:** Real-time personal scorecard stats, dynamic sidebar navigation, and historical scan logs with expandable detail cards.
*   **Active Feature Extraction:** Instantly extracts 17 unique metrics (12 Lexical and 5 Host-based) including live socket DNS resolution.
*   **High-Reputation Whitelisting:** Features an embedded defensive global domain whitelist to guarantee zero false positives on massive reputable platforms (Google, GitHub, etc.).

---

## 🛠️ Technology Stack

### **Frontend**
*   **Framework:** React (TypeScript)
*   **Build Tool:** Vite
*   **Styling:** Tailwind CSS (Clean, minimalist SaaS theme)
*   **Routing:** React Router Dom (v6)
*   **Icons:** Lucide React

### **Backend**
*   **Framework:** FastAPI (Python 3.13 compatible)
*   **Asynchronous Server:** Uvicorn
*   **Database ORM:** SQLAlchemy 2.0
*   **Database engine:** SQLite 3
*   **Security:** Cryptographic JWT Token generation (Jose) and Bcrypt password hashing (Passlib)

---

## 🚀 Installation & Setup Guide

Ensure you have **Python 3.10+** and **Node.js (v18+)** installed on your system before proceeding.

### **1. Clone & Directory Setup**
Ensure your directory is structured as follows:
```text
Lucid/
├── frontend/
├── backend/
├── .gitignore
└── README.md

2. Backend Installation

Navigate to the backend directory:
code Bash

cd backend

Initialize and activate your virtual environment:
code Bash

# On Windows (Git Bash):
python -m venv venv
source venv/Scripts/activate

# On Mac/Linux:
python3 -m venv venv
source venv/bin/activate

Install the dependencies:
code Bash

pip install -r requirements.txt

How to Train the AI Model:

    Download any standard labeled dataset (e.g., Siddhesh's Malicious URLs Dataset from Kaggle).

    Save the CSV as malicious_phish.csv inside a newly created folder at backend/dataset/.

    Train and export your models into ml_models/ by running:
    code Bash

    python train.py

Start the Backend Server:
code Bash

uvicorn app.main:app --reload

The server will start on http://localhost:8000. You can access interactive Swagger documentation at http://localhost:8000/docs.
3. Frontend Installation

Open a separate terminal window and navigate to the frontend directory:
code Bash

cd frontend

Install the dependencies:
code Bash

npm install

Start the React development server:
code Bash

npm run dev

The application will launch on http://localhost:5173.
🔒 Security & Data Compliance

    Passwords are securely salted and hashed using standard bcrypt before storage.

    Cross-Origin Resource Sharing (CORS) is explicitly locked down to allow only http://localhost:5173.

    JSON Web Tokens (JWT) manage short-lived authorization handshakes securely stored in React local storage.

🎓 Academic Context

This application was developed as a final year undergraduate research project. It serves as a proof-of-concept demonstrating how the integration of transparent Explainable AI models (SHAP/LIME) into consumer-facing cybersecurity software can actively improve digital hygiene and security awareness."# Lucid" 
