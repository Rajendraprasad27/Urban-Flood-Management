import geopandas as gpd
import pandas as pd
import os

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
DATA_RAW = os.path.join(SCRIPT_DIR, "../data/raw")
DATA_PROCESSED = os.path.join(SCRIPT_DIR, "../data/processed")

def process_kml(filename, flag_name):
    path = os.path.join(DATA_RAW, filename)
    if not os.path.exists(path):
        print(f"File not found: {path}")
        return pd.DataFrame()
    
    print(f"Processing {filename}...")
    try:
        gdf = gpd.read_file(path)
        if gdf.empty: return pd.DataFrame()

        # Extract coordinates
        if gdf.geometry.iloc[0].geom_type == 'Point':
            gdf["Latitude"] = gdf.geometry.y
            gdf["Longitude"] = gdf.geometry.x
        else:
            gdf["Latitude"] = gdf.geometry.centroid.y
            gdf["Longitude"] = gdf.geometry.centroid.x
        
        gdf[flag_name] = 1
        
        # Keep Name (Ward) and flag
        cols = ["Name", "Latitude", "Longitude", flag_name]
        available = [c for c in cols if c in gdf.columns]
        df = gdf[available].copy()
        df.rename(columns={"Name": "Ward"}, inplace=True)
        return df
    except Exception as e:
        print(f"Error processing {filename}: {e}")
        return pd.DataFrame()

# Process both files
flood_df = process_kml("Flood Prone Locations Map.kml", "FloodProne")
lowlying_df = process_kml("BBMP Low Lying Areas (3).kml", "LowLyingArea")

# Merge them by Ward (or just concat and handle duplicates)
geo_df = pd.merge(flood_df, lowlying_df, on=["Ward", "Latitude", "Longitude"], how="outer")
geo_df["FloodProne"] = geo_df["FloodProne"].fillna(0).astype(int)
geo_df["LowLyingArea"] = geo_df["LowLyingArea"].fillna(0).astype(int)

# Save
output_path = os.path.join(DATA_PROCESSED, "geographic_risk.csv")
geo_df.to_csv(output_path, index=False)
print(f"Geographic risk data saved to {output_path} ({len(geo_df)} locations)")