import pandas as pd

# load dataset
df = pd.read_csv("data/processed/merged_rainfall.csv")

print("Original Shape:", df.shape)

# remove duplicate rows
df.drop_duplicates(inplace=True)

# -----------------------------
# KEEP ONLY THE (mm) COLUMNS
# -----------------------------

required_columns = [
    'District/Taluk/Hobli',
    'Annual Actual (mm)',
    'Pre-Monsoon Actual (mm)',
    'SWM Actual (mm)',
    'NEM Actual (mm)',
    'Year'
]

df = df[required_columns]

# rename columns
df.rename(columns={
    'District/Taluk/Hobli': 'Location',
    'Annual Actual (mm)': 'Annual_Actual',
    'Pre-Monsoon Actual (mm)': 'PreMonsoon_Actual',
    'SWM Actual (mm)': 'SWM_Actual',
    'NEM Actual (mm)': 'NEM_Actual'
}, inplace=True)

# rainfall columns
rainfall_cols = [
    'Annual_Actual',
    'PreMonsoon_Actual',
    'SWM_Actual',
    'NEM_Actual'
]

# clean numeric values
for col in rainfall_cols:

    df[col] = (
        df[col]
        .astype(str)
        .str.replace(',', '', regex=False)
        .str.strip()
    )

    df[col] = pd.to_numeric(df[col], errors='coerce')

# remove rows where Annual rainfall missing
df = df[df['Annual_Actual'].notna()]

# create flood label
df['Flood_Risk'] = df['Annual_Actual'].apply(
    lambda x: 1 if x > 1200 else 0
)

print("\nCleaned Shape:", df.shape)

print("\nSample Data:")
print(df.head())

# save cleaned dataset
df.to_csv("data/processed/cleaned_data.csv", index=False)

print("\nPreprocessing Completed Successfully!")