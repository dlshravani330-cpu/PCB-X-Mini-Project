import pandas as pd
from pathlib import Path
from sklearn.ensemble import RandomForestClassifier
import joblib


# --------------------------------------------------
# File paths
# --------------------------------------------------

DATA_PATH = (
    Path(__file__).resolve().parent.parent
    / "data"
    / "ml"
    / "pcb_defects.csv"
)

MODEL_PATH = (
    Path(__file__).resolve().parent.parent
    / "models"
    / "random_forest_model.joblib"
)


# --------------------------------------------------
# Load dataset
# --------------------------------------------------

df = pd.read_csv(DATA_PATH)

print("Dataset loaded successfully!")
print()
print(df)


# --------------------------------------------------
# Convert defect type into numbers
# --------------------------------------------------

defect_mapping = {
    "None": 0,
    "Minor": 1,
    "Misplacement": 2,
    "Rotation": 3,
    "Missing": 4
}

df["defect_type"] = df["defect_type"].map(defect_mapping)


# --------------------------------------------------
# Convert severity into numbers
# --------------------------------------------------

severity_mapping = {
    "Low": 0,
    "Medium": 1,
    "High": 2
}

df["severity"] = df["severity"].map(severity_mapping)


# --------------------------------------------------
# Features and target
# --------------------------------------------------

X = df[
    [
        "deviation_mm",
        "angle_difference",
        "criticality",
        "defect_type"
    ]
]

y = df["severity"]


# --------------------------------------------------
# Train Random Forest
# --------------------------------------------------

model = RandomForestClassifier(
    n_estimators=100,
    random_state=42
)

model.fit(X, y)


# --------------------------------------------------
# Save model
# --------------------------------------------------

joblib.dump(model, MODEL_PATH)


print()
print("Random Forest training completed!")
print("Model saved successfully!")
print(MODEL_PATH)