import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestRegressor
from sklearn.metrics import mean_absolute_error, mean_squared_error, r2_score
import joblib
import os
from alerts import send_flood_alert

# 1. Data Loading
SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
DATA_PATH = os.path.join(SCRIPT_DIR, "../data/processed/final_dataset.csv")
MODEL_PATH = os.path.join(SCRIPT_DIR, "flood_model.pkl")

def train_pipeline():
    if not os.path.exists(DATA_PATH):
        print(f"Dataset not found at {DATA_PATH}")
        return

    print("Loading dataset...")
    df = pd.read_csv(DATA_PATH)
    
    # Handle missing values (though merge_data should have handled most)
    df = df.dropna(subset=["RiskScore"])
    
    # 2. Feature Selection
    features = [
        "Rainfall", "Humidity", "Temperature", "WindSpeed", 
        "FloodProne", "LowLyingArea", "Latitude", "Longitude"
    ]
    target = "RiskScore"

    X = df[features]
    y = df[target]

    # Check for variance in target
    if y.nunique() <= 1:
        print("WARNING: Target 'RiskScore' has only one class in the current dataset.")
        print("The model will not be able to learn patterns effectively until there is more diverse weather data.")
        # We continue to build the pipeline as requested.

    # 3. Train-Test Split
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

    # 4. Model Training
    print("Training RandomForestRegressor model...")
    model = RandomForestRegressor(n_estimators=100, random_state=42)
    model.fit(X_train, y_train)

    # 5. Model Evaluation
    y_pred = model.predict(X_test)
    
    mae = mean_absolute_error(y_test, y_pred)
    rmse = np.sqrt(mean_squared_error(y_test, y_pred))
    r2 = r2_score(y_test, y_pred) if len(y_test) > 1 and y_test.nunique() > 1 else 0.0

    print("\n--- Model Evaluation ---")
    print(f"MAE: {mae:.4f}")
    print(f"RMSE: {rmse:.4f}")
    print(f"R² Score: {r2:.4f}")
    print(f"Model Accuracy (approx): {max(0, r2) * 100:.2f}%")

    # Feature Importance
    importance = pd.Series(model.feature_importances_, index=features).sort_values(ascending=False)
    print("\nFeature Importance:")
    print(importance)

    # 6. Risk Classification Logic
    def get_risk_level(score):
        score = round(score)
        if score >= 4: return "Critical"
        if score >= 3: return "High"
        if score >= 2: return "Medium"
        return "Low"

    # 7. Ranking System
    print("\n--- Current Ward Risk Ranking ---")
    df["PredictedRiskScore"] = model.predict(X)
    df["PredictedRiskLevel"] = df["PredictedRiskScore"].apply(get_risk_level)
    
    # Sort by score descending
    ranked_df = df.sort_values(by="PredictedRiskScore", ascending=False)
    
    # 8. Output Top 5 Dangerous Wards
    top_5 = ranked_df.head(5)[["Ward", "Zone", "PredictedRiskScore", "PredictedRiskLevel"]]
    print("\nTOP 5 Dangerous Wards:")
    print(top_5.to_string(index=False))

    # 9. Automated Alerting Logic
    high_risk_wards = ranked_df[ranked_df["PredictedRiskScore"] >= 3.0]
    if not high_risk_wards.empty:
        print(f"\n{len(high_risk_wards)} High Risk Wards detected! Triggering alerts...")
        send_flood_alert(high_risk_wards)

    # 9. Model Saving
    joblib.dump(model, MODEL_PATH)
    print(f"\nModel saved as {MODEL_PATH}")

    # Return for use in prediction pipeline
    return model, features

# 10. Prediction Workflow Example
def prediction_pipeline(new_ward_data):
    # Load model
    if not os.path.exists(MODEL_PATH):
        print("Model file not found. Please train first.")
        return
    
    model = joblib.load(MODEL_PATH)
    features = [
        "Rainfall", "Humidity", "Temperature", "WindSpeed", 
        "FloodProne", "LowLyingArea", "Latitude", "Longitude"
    ]
    
    # Process
    X_new = new_ward_data[features]
    predictions = model.predict(X_new)
    
    return predictions

if __name__ == "__main__":
    train_pipeline()