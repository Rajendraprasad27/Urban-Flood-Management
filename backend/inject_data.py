import pandas as pd
import os

DATA_PATH = r"d:\urban-flood-management\data\processed\final_dataset.csv"

def inject_synthetic_data():
    if not os.path.exists(DATA_PATH):
        print("Data path not found.")
        return

    df = pd.read_csv(DATA_PATH)
    print(f"Original data size: {len(df)}")

    # Create synthetic high-risk data
    # High rainfall (>100mm), FloodProne=1, LowLyingArea=1 -> RiskScore 4 (Critical)
    synthetic_data = [
        {"Zone": "East Zone", "Ward": "Shivajinagar", "Rainfall": 120.5, "Humidity": 85.0, "Temperature": 22.0, "WindSpeed": 15.0, "FloodProne": 1, "LowLyingArea": 1, "Latitude": 12.98, "Longitude": 77.60, "RiskScore": 4},
        {"Zone": "South Zone", "Ward": "Jayanagar", "Rainfall": 95.0, "Humidity": 80.0, "Temperature": 24.0, "WindSpeed": 12.0, "FloodProne": 1, "LowLyingArea": 0, "Latitude": 12.92, "Longitude": 77.58, "RiskScore": 3},
        {"Zone": "West Zone", "Ward": "Rajajinagar", "Rainfall": 110.2, "Humidity": 88.0, "Temperature": 21.5, "WindSpeed": 18.0, "FloodProne": 1, "LowLyingArea": 1, "Latitude": 12.99, "Longitude": 77.55, "RiskScore": 4},
        {"Zone": "Mahadevapura Zone", "Ward": "Whitefield", "Rainfall": 85.5, "Humidity": 75.0, "Temperature": 25.0, "WindSpeed": 10.0, "FloodProne": 0, "LowLyingArea": 1, "Latitude": 12.96, "Longitude": 77.75, "RiskScore": 3},
        {"Zone": "Bommanahalli Zone", "Ward": "HSR Layout", "Rainfall": 130.0, "Humidity": 90.0, "Temperature": 20.0, "WindSpeed": 20.0, "FloodProne": 1, "LowLyingArea": 1, "Latitude": 12.91, "Longitude": 77.63, "RiskScore": 4},
        # Add a few medium risk
        {"Zone": "East Zone", "Ward": "Indiranagar", "Rainfall": 45.0, "Humidity": 60.0, "Temperature": 28.0, "WindSpeed": 8.0, "FloodProne": 0, "LowLyingArea": 0, "Latitude": 12.97, "Longitude": 77.64, "RiskScore": 2},
        {"Zone": "West Zone", "Ward": "Malleshwaram", "Rainfall": 55.0, "Humidity": 65.0, "Temperature": 27.0, "WindSpeed": 7.0, "FloodProne": 0, "LowLyingArea": 0, "Latitude": 13.00, "Longitude": 77.57, "RiskScore": 2},
    ]

    # Repeat them a few times to give the model more weight on these classes
    synthetic_df = pd.DataFrame(synthetic_data * 5) 
    
    new_df = pd.concat([df, synthetic_df], ignore_index=True)
    new_df.to_csv(DATA_PATH, index=False)
    print(f"Injected {len(synthetic_df)} synthetic records. New size: {len(new_df)}")

if __name__ == "__main__":
    inject_synthetic_data()
