# Rising Waters — Flood Risk Prediction & Dashboard

An interactive, AI-driven flood risk prediction application and forecasting dashboard. The system utilizes machine learning models trained on meteorological data to assess real-time flood probability based on user-entered environmental features.

---

## 🚀 System Architecture & Working

The project consists of a decoupled architecture with a Python machine learning backend and a modern web application frontend.

```mermaid
graph TD
    A[User Input / Dashboard] -->|Submit Request| B{Flask API Online?}
    B -->|Yes| C[Flask Server app.py]
    B -->|No / Offline| D[Client Sim / Math Formula]
    C -->|Run Scaler + XGBoost| E[Load floods.save & transform.save]
    E -->|Return JSON Response| F[Display Risk % & Report]
    D -->|Evaluate Scaled Score| F
```

### 1. Machine Learning Pipeline (Backend)
- **Data Preprocessing (`train_models.py`, `prepare_data.py`)**:
  - Implements **IQR Capping** to handle and clean outliers in numerical weather columns.
  - Normalizes numerical variables using a `StandardScaler`.
  - Performs label/categorical mapping for features such as **Cloud Cover** (`Low: 0`, `Medium: 1`, `High: 2`).
- **Model Training & Comparison**:
  - Trains and evaluates four different algorithms: **Decision Tree**, **Random Forest**, **K-Nearest Neighbors (KNN)**, and **XGBoost Classifier**.
  - **XGBoost** is chosen as the primary deployment model due to its high generalization stability on structured meteorological variables.
  - The trained model and scaler are serialized to `floods.save` and `transform.save`.
- **API Web Service (`app.py`)**:
  - A lightweight Flask server exposes a POST endpoint `/api/predict` (port `5000`) that processes incoming payloads, performs model inference, and returns flood probability scores.

### 2. Modern Web Dashboard (Frontend)
- **Framework**: Built with **TanStack Start**, **React**, **TypeScript**, and **Vite**.
- **Interactive UI Components**:
  - **Live Forecast Dashboard (`src/routes/index.tsx`)**: Allows users to input meteorology parameters manually or cycle through valid test datasets using an **autofill cycle feature**.
  - **Offline Robustness**: If the Flask backend is unreachable, the UI seamlessly transitions to an analytical client-side math simulation to calculate risk probability without crashing.
  - **History Logger**: Remembers and tracks past predictions during the active session.
  - **Report Generation**: Prints clean, formal PDF/Print-ready flood risk assessment documents.
  - **Support Pages**:
    - **Overview**: Highlights core system objectives and indicators.
    - **Methodology**: Details the math, science, and data parameters used.
    - **Models Comparison**: Compares metrics (accuracy, confusion matrix) for Decision Tree, KNN, Random Forest, and XGBoost.
    - **About / Team**: Explains project background.

---

## 📊 Key Meteorological Parameters

Predictions are made based on the following meteorological inputs:

| Parameter | Type | Unit / Scale | Description |
|---|---|---|---|
| **Annual Rainfall** | Float | mm | Accumulated yearly rainfall |
| **Seasonal Rainfall** | Float | mm | Rainfall volume in the current monsoon/rainy season |
| **Cloud Visibility** | Float | km | Average visual distance allowed by cloud/fog conditions |
| **Temperature** | Float | °C | Current/expected ambient temperature |
| **Humidity** | Float | % | Ambient humidity percentage |
| **Cloud Cover** | Category | Low / Medium / High | Relative density of cloud cover |

---

## 🛠️ Installation & Setup

### Prerequisites
- [Node.js](https://nodejs.org/) (v18+)
- [Python](https://www.python.org/) (v3.9+)

### Step 1: Set up the Python Backend & Train Models
1. Open a terminal in the root directory.
2. (Optional) Activate your virtual environment:
   ```bash
   # Windows:
   .venv\Scripts\activate
   ```
3. Install dependencies:
   ```bash
   pip install flask pandas numpy scikit-learn xgboost joblib openpyxl
   ```
4. Train the ML models:
   ```bash
   python train_models.py
   ```
   *This outputs evaluation metrics for all four models and saves `floods.save` and `transform.save`.*
5. Run the Flask API server:
   ```bash
   python app.py
   ```
   *The server runs locally at `http://127.0.0.1:5000/`.*

### Step 2: Set up the Web Dashboard
1. Open a new terminal in the root directory.
2. Install frontend dependencies:
   ```bash
   npm install
   # Or using bun
   bun install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Access the web dashboard in your browser (typically `http://localhost:3000/`).

---

## 📁 File Structure

```text
Rising-Water/
├── app.py                     # Flask API Server
├── train_models.py            # Model training & comparison script
├── prepare_data.py            # Dataset initialization
├── flood_dataset.xlsx         # Primary meteorological dataset
├── floods.save                # Serialized XGBoost model
├── transform.save             # Serialized StandardScaler
├── package.json               # Frontend dependencies & scripts
├── vite.config.ts             # Vite bundler configurations
└── src/                       # Frontend application source
    ├── routes/                # File-based routes (TanStack Router)
    │   ├── index.tsx          # Main forecasting dashboard (home)
    │   ├── overview.tsx       # System overview page
    │   ├── methodology.tsx    # Technical methodology page
    │   └── models.tsx         # Model performance dashboard
    └── styles.css             # Tailwind CSS styles
```
