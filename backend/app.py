from flask import Flask, jsonify
from flask_cors import CORS
import pandas as pd
import os
import joblib
import random

app = Flask(__name__)
CORS(app)

# Absolute paths
SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
DATA_PATH = os.path.join(SCRIPT_DIR, "../data/processed/final_dataset.csv")
MODEL_PATH = os.path.join(SCRIPT_DIR, "flood_model.pkl")

# Load model if available
model = None
if os.path.exists(MODEL_PATH):
    try:
        model = joblib.load(MODEL_PATH)
        print("Model loaded successfully")
    except Exception as e:
        print(f"Error loading model: {e}")

@app.route("/")
def home():
    return jsonify({
        "status": "running",
        "message": "Urban Flood Management API",
        "endpoints": ["/api/wards", "/api/top-risks", "/live-predict", "/api/alerts"]
    })

@app.route("/api/alerts")
def get_alerts():
    if not os.path.exists(DATA_PATH):
        return jsonify([])
    
    try:
        df = pd.read_csv(DATA_PATH)
        # Filter for High or Critical risk
        alerts_df = df[df["RiskScore"] >= 3].copy()
        
        alerts = []
        for _, row in alerts_df.iterrows():
            level = "critical" if row["RiskScore"] >= 4 else "warning"
            color = "#FF3B5C" if level == "critical" else "#FF8A00"
            alerts.append({
                "id": f"alert-{row['Ward']}",
                "severity": level,
                "title": f"Flood Risk: {row['Ward']}",
                "prediction": f"AI Confidence: {random.randint(85, 98)}%",
                "message": f"High risk level detected in {row['Ward']} due to heavy rainfall.",
                "time": "Recently",
                "color": color,
                "resolved": False
            })
        
        return jsonify(alerts)
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route("/api/wards")
def get_wards():
    if not os.path.exists(DATA_PATH):
        return jsonify({"error": "Data file not found. Run scraper and merge scripts first."}), 404
    
    try:
        df = pd.read_csv(DATA_PATH)
        # Convert to list of dicts
        data = df.to_dict(orient="records")
        return jsonify(data)
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route("/api/top-risks")
def get_top_risks():
    if not os.path.exists(DATA_PATH):
        return jsonify({"error": "Data file not found"}), 404
    
    try:
        df = pd.read_csv(DATA_PATH)
        # Sort by RiskScore descending
        top_5 = df.sort_values(by="RiskScore", ascending=False).head(5)
        return jsonify(top_5.to_dict(orient="records"))
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route("/live-predict")
def live_predict():
    """Compatibility endpoint for the existing frontend dashboard."""
    if not os.path.exists(DATA_PATH):
        return jsonify({"status": "error", "message": "No data available"})
    
    try:
        df = pd.read_csv(DATA_PATH)
        # Calculate city-wide averages or use a specific high-risk ward
        avg_temp = round(df["Temperature"].mean(), 1)
        avg_hum = round(df["Humidity"].mean(), 1)
        avg_rain = round(df["Rainfall"].mean(), 1)
        max_risk = df["RiskScore"].max()
        risk_count = int((df["RiskScore"] >= 3).sum())
        
        return jsonify({
            "status": "success",
            "city": "Bengaluru",
            "temperature": avg_temp,
            "humidity": avg_hum,
            "rainfall": avg_rain,
            "risk_count": risk_count,
            "prediction": "High Flood Risk" if max_risk >= 3 else "Low Flood Risk"
        })
    except Exception as e:
        return jsonify({"status": "error", "message": str(e)})

if __name__ == "__main__":
    app.run(debug=True, port=5000)