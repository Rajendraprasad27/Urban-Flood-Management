# Bengaluru Urban Flood Management & Early Warning System

An end-to-end predictive flood monitoring and early warning system designed for Bengaluru wards. The application combines web scraping, geospatial data analysis, machine learning prediction, automated email alerting, and a React-based interactive live dashboard.

---

## 🏗️ System Architecture & Workflow

The system is split into a **Python-based ML/Data Backend** and a **Vite + React Frontend**.

```mermaid
flowchart TD
    subgraph Data Acquisition & ingestion
        A[Bengaluru Megha Sandesha Website] -->|Scraped by Selenium| B([scraper.py])
        B -->|Saves current metrics| C[(live_rainfall.csv)]
        D[BBMP KML Maps] -->|Parsed by Geopandas| E([process_kml.py])
        E -->|Extracts low-lying & flood-prone locations| F[(geographic_risk.csv)]
    end

    subgraph Data Pipeline & ML Engine
        C & F --> G([merge_data.py])
        G -->|Cleans, joins, & adds coordinate jitter| H[(final_dataset.csv)]
        H --> I([train_model.py])
        I -->|Trains Random Forest Regressor| J[flood_model.pkl]
    end

    subgraph API & Alerts
        J --> K([app.py Flask Server])
        I -->|If RiskScore >= 3| L([alerts.py])
        L -->|SMTP Email Alert| M[Authorities / BBMP Control Room]
    end

    subgraph User Interface
        K -->|JSON Endpoints| N[React Dashboard]
        N -->|Interactive Leaflet Map| O[Visual Map & Charts]
        N -->|Ward Predictor Form| P[Manual Risk Simulator]
    end
```

### 1. Data Ingestion & Scraper Pipeline
- **Automated Weather Scraper** ([backend/scraper/scraper.py](file:///d:/urban-flood-management/backend/scraper/scraper.py)): Launches a headless Chrome browser to query the "Bengaluru Megha Sandesha" portal. It runs custom JavaScript to extract live chart data (Temperature, Humidity, Rainfall, Wind Speed) for all wards across 8 distinct city zones and saves it to [live_rainfall.csv](file:///d:/urban-flood-management/data/processed/live_rainfall.csv). The scraper is designed to poll every 15 minutes and immediately kick off the data merge and training pipeline.
- **Geographic Parser** ([backend/process_kml.py](file:///d:/urban-flood-management/backend/process_kml.py)): Utilizes `geopandas` to parse raw KML map files (Low-Lying Areas and Flood Prone Locations) from [data/raw/](file:///d:/urban-flood-management/data/raw) to compile coordinates and flag geographical flood risk factors into [geographic_risk.csv](file:///d:/urban-flood-management/data/processed/geographic_risk.csv).
- **Synthetic Data Injector** ([backend/inject_data.py](file:///d:/urban-flood-management/backend/inject_data.py)): Generates and appends synthetic records representing critical conditions (e.g., rainfall > 100mm in low-lying and flood-prone wards) to balance target data and improve ML classification weights for rare high-risk scenarios.

### 2. Machine Learning Pipeline & Alerts
- **Data Merger** ([backend/merge_data.py](file:///d:/urban-flood-management/backend/merge_data.py)): Cleans and aligns ward names from geographic and weather datasets, resolves missing coordinates, applies coordinate jittering (so overlapping markers remain distinct on a map), maps descriptive flood risks into a numeric score (1 = Low to 4 = Critical), and writes the final [final_dataset.csv](file:///d:/urban-flood-management/data/processed/final_dataset.csv).
- **ML Trainer** ([backend/train_model.py](file:///d:/urban-flood-management/backend/train_model.py)): Splits the dataset, trains a Scikit-learn `RandomForestRegressor` on features (Rainfall, Humidity, Temperature, WindSpeed, FloodProne, LowLyingArea, Latitude, Longitude), reports model performance (MAE, RMSE, R²), outputs top 5 dangerous wards, and saves the trained model to [backend/flood_model.pkl](file:///d:/urban-flood-management/backend/flood_model.pkl).
- **SMTP Emergency Alerts** ([backend/alerts.py](file:///d:/urban-flood-management/backend/alerts.py)): Triggered automatically if the ML training pipeline detects any ward with a predicted RiskScore $\ge 3.0$ (High/Critical). It aggregates information and sends an urgent email notification to the BBMP monitoring team using Python's `smtplib`.

### 3. Flask REST API Server
The server ([backend/app.py](file:///d:/urban-flood-management/backend/app.py)) runs on port 5000 and exposes the following endpoints:
- `GET /` - Root endpoint listing status and active endpoints.
- `GET /api/wards` - Returns current data for all wards.
- `GET /api/top-risks` - Returns the top 5 wards sorted by flood risk score.
- `GET /api/alerts` - Returns list of active high/critical warning alerts.
- `GET /live-predict` - A compatibility endpoint returning city-wide weather summary and warning status.

### 4. Frontend Dashboard
A modern, dark-themed responsive dashboard built with Vite + React. Key features include:
- **Interactive Map** ([frontend/src/components/MapView.jsx](file:///d:/urban-flood-management/frontend/src/components/MapView.jsx)): Renders all Bengaluru wards on a Leaflet map with color-coded circles matching the ward's current risk level (Red for Critical, Orange for High, Yellow for Medium, Green for Low).
- **Top Risks Widgets** ([frontend/src/components/TopRiskWards.jsx](file:///d:/urban-flood-management/frontend/src/components/TopRiskWards.jsx)): Lists the 5 wards facing the highest risk scores.
- **Dynamic Alerts Panel** ([frontend/src/components/EmergencyAlerts.jsx](file:///d:/urban-flood-management/frontend/src/components/EmergencyAlerts.jsx)): Displays warning cards for high risk wards with AI prediction confidence and details.
- **Interactive Risk Simulator** ([frontend/src/components/WardPredictor.jsx](file:///d:/urban-flood-management/frontend/src/components/WardPredictor.jsx)): Allows operators to manually simulate weather conditions (Rainfall, Wind Speed, Temperature, etc.) for specific coordinates to predict potential risk outcomes.
- **Data Visualizations** ([frontend/src/components/FloodChart.jsx](file:///d:/urban-flood-management/frontend/src/components/FloodChart.jsx)): Renders bar charts and scatter plots tracking risk distribution and environmental factors.

---

## 🛠️ Tools & Technologies Used

### Frontend Stack
* **Vite** (v8.0.12) - Fast, lightweight build system.
* **React** (v19.2.6) - Dynamic user interface library.
* **Tailwind CSS** (v4.3.0) - Modern utility-first CSS styling engine.
* **Leaflet & React Leaflet** (v1.9.4 / v5.0.0) - High-performance interactive maps.
* **Recharts** (v3.8.1) - Responsive SVG charts for metric trends.
* **Framer Motion** (v12.38.0) - Smooth visual transitions and entry micro-animations.
* **Axios** (v1.16.1) - Promise-based HTTP client for API communication.
* **Lucide React** (v1.14.0) - Vector icon pack.

### Backend Stack
* **Python** (3.8+) - Core programming language.
* **Flask & Flask-CORS** - RESTful server hosting API endpoints.
* **Pandas & NumPy** - Data cleaning, data merging, and numerical processing.
* **Scikit-Learn** - Machine learning modeling and evaluation.
* **Geopandas** - Geospatial processing of KML datasets.
* **Selenium & Webdriver Manager** - Headless web scraping automation.
* **Joblib** - Serialization of the trained machine learning model.
* **Smtplib & Email** - SMTP connection protocols for alerts.

---

## 📁 Repository Structure

```text
urban-flood-management/
├── backend/
│   ├── scraper/
│   │   └── scraper.py          # Selenium scraper for live weather charts
│   ├── routes/                 # Flask route configuration (if modularized)
│   ├── utils/                  # Helper modules
│   ├── alerts.py               # SMTP email dispatcher logic
│   ├── app.py                  # Flask REST API main entrypoint
│   ├── flood_model.pkl         # Serialized ML model
│   ├── inject_data.py          # Synthetic data generator
│   ├── merge_data.py           # Join weather & geospatial datasets
│   ├── preprocess.py           # Historical rainfall preprocessor
│   ├── process_kml.py          # Geopandas KML file parser
│   └── train_model.py          # Random Forest ML training pipeline
├── data/
│   ├── raw/                    # Original KML maps & historical CSV files
│   └── processed/              # Cleaned, merged, and final datasets
├── models/
│   └── flood_model.pkl         # Backed-up trained models
├── frontend/
│   ├── src/
│   │   ├── components/         # Reusable widgets (Map, Charts, Predictor, etc.)
│   │   ├── pages/              # Main view screens (Dashboard, Map, Settings)
│   │   ├── services/
│   │   │   └── api.js          # Axios API wrappers calling Flask
│   │   ├── App.jsx             # UI Router & Main Layout
│   │   ├── index.css           # Global CSS variables & Tailwind config
│   │   └── main.jsx            # React root entrypoint
│   ├── package.json            # Node project configuration
│   └── vite.config.js          # Vite config
├── .gitignore                  # Git untracked pattern specification
└── README.md                   # Main documentation (this file)
```

---

## 🚀 How to Run the Project

### Prerequisites
* **Python 3.8+** installed on your system.
* **Node.js 18+** and **npm** installed on your system.
* **Google Chrome** browser installed (required for the Selenium scraper).

---

### Step 1: Set Up & Run the Backend

1. **Navigate to the Backend Directory**:
   ```bash
   cd backend
   ```

2. **Create and Activate a Virtual Environment (Optional but Recommended)**:
   * **Windows (PowerShell)**:
     ```powershell
     python -m venv .venv
     .venv\Scripts\Activate.ps1
     ```
   * **macOS/Linux**:
     ```bash
     python3 -m venv .venv
     source .venv/bin/activate
     ```

3. **Install Backend Dependencies**:
   ```bash
   pip install flask flask-cors pandas numpy scikit-learn geopandas joblib selenium webdriver-manager
   ```
   > [!TIP]
   > On Windows, if `geopandas` fails to install due to binary dependencies (Fiona, Shapely, GDAL), consider installing it inside a Conda environment:
   > `conda install -c conda-forge geopandas`

4. **Configure Email Alerts (Optional)**:
   Open [backend/alerts.py](file:///d:/urban-flood-management/backend/alerts.py) and update the SMTP credentials to activate email dispatching:
   ```python
   SENDER_EMAIL = "your-email@gmail.com"
   SENDER_PASSWORD = "your-app-password" # Using App Passwords from Google Accounts
   RECEIVER_EMAIL = "bbmpfloodmonitor@gmail.com"
   ```

5. **Run the Automated Scraper & ML Pipeline**:
   The scraper will run in a loop, scraping the portal every 15 minutes, updating datasets, training the ML model, and sending alerts.
   ```bash
   python scraper/scraper.py
   ```
   *(Note: For the first run, this downloads webdriver binaries, scrapers the portal, and compiles `final_dataset.csv` and `flood_model.pkl`).*

6. **Start the Flask REST API Server**:
   In a new terminal window (with the virtual environment activated), start the API:
   ```bash
   python app.py
   ```
   The backend will be running at `http://127.0.0.1:5000`.

---

### Step 2: Set Up & Run the Frontend

1. **Navigate to the Frontend Directory**:
   ```bash
   cd ../frontend
   ```

2. **Install Frontend Dependencies**:
   ```bash
   npm install
   ```

3. **Run the Development Server**:
   ```bash
   npm run dev
   ```

4. **Access the Dashboard**:
   Open your browser and navigate to `http://localhost:5173`. You should see the Live Dashboard fetching data from the local Flask server.



## 🚀 Future Enhancements

- Integration with live rainfall and weather APIs for real-time flood prediction.
- SMS and mobile app notifications for emergency flood alerts.
- AI-based evacuation route recommendation during flood situations.
- Drone integration for flood damage assessment.
- Cloud deployment for improved scalability and reliability.

## 📌 Future Scope

- Predict flood risks using machine learning with historical weather data.
- Integrate IoT water-level sensors for continuous monitoring.
- Expand the system to support multiple cities beyond Bengaluru.
- Develop an Android and iOS mobile application for public alerts.
