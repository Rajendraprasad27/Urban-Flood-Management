import pandas as pd
import numpy as np
import os

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
WEATHER_PATH = os.path.join(SCRIPT_DIR, "../data/processed/live_rainfall.csv")
GEO_PATH = os.path.join(SCRIPT_DIR, "../data/processed/geographic_risk.csv")
OUTPUT_PATH = os.path.join(SCRIPT_DIR, "../data/processed/final_dataset.csv")

risk_mapping = {"Low": 1, "Medium": 2, "High": 3, "Critical": 4}

try:
    if not os.path.exists(WEATHER_PATH):
        print(f"Error: Weather data not found at {WEATHER_PATH}")
        exit(1)
        
    weather = pd.read_csv(WEATHER_PATH)
    
    # Load geo if exists, else create empty
    if os.path.exists(GEO_PATH):
        geo = pd.read_csv(GEO_PATH)
    else:
        print("Warning: Geographic risk data not found. Using defaults.")
        geo = pd.DataFrame(columns=["Ward", "FloodProne", "LowLyingArea", "Latitude", "Longitude"])

    # Clean Ward names
    weather["Ward_Clean"] = weather["Ward"].astype(str).str.strip().str.lower().str.replace(r'\s+', ' ', regex=True)
    geo["Ward_Clean"] = geo["Ward"].astype(str).str.strip().str.lower().str.replace(r'\s+', ' ', regex=True)

    # Merge
    print("Merging weather and geographic data...")
    merged = pd.merge(
        weather,
        geo.drop(columns=["Ward"]) if "Ward" in geo.columns else geo, 
        on="Ward_Clean",
        how="left"
    )

    # Map Risk Score
    merged["RiskScore"] = merged["FloodRisk"].map(risk_mapping).fillna(1).astype(int)

    # Fill missing values for flags
    merged["FloodProne"] = merged["FloodProne"].fillna(0).astype(int)
    merged["LowLyingArea"] = merged["LowLyingArea"].fillna(0).astype(int)

    # Handle missing coordinates (approximate with city center)
    merged["Latitude"] = merged["Latitude"].fillna(12.9716)
    merged["Longitude"] = merged["Longitude"].fillna(77.5946)

    # Add small jitter so overlapping wards are visible on the map
    np.random.seed(42) # Reproducible jitter
    merged["Latitude"] += np.random.uniform(-0.03, 0.03, size=len(merged))
    merged["Longitude"] += np.random.uniform(-0.03, 0.03, size=len(merged))

    # Final column selection
    final_cols = [
        "Zone", "Ward", "Rainfall", "Humidity", "Temperature", "WindSpeed",
        "FloodProne", "LowLyingArea", "Latitude", "Longitude", "RiskScore"
    ]
    
    final_df = merged[[c for c in final_cols if c in merged.columns]].copy()

    final_df.to_csv(OUTPUT_PATH, index=False)
    print(f"Final dataset saved to {OUTPUT_PATH} ({len(final_df)} rows)")

except Exception as e:
    print(f"Error merging data: {e}")