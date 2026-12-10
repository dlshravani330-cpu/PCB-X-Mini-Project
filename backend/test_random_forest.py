import joblib
import pandas as pd
from pathlib import Path


# --------------------------------------------------
# Model path
# --------------------------------------------------

MODEL_PATH = (
    Path(__file__).resolve().parent.parent
    / "models"
    / "random_forest_model.joblib"
)


# --------------------------------------------------
# Load trained model
# --------------------------------------------------

model = joblib.load(MODEL_PATH)


# --------------------------------------------------
# New unseen defect
# --------------------------------------------------

new_defect = pd.DataFrame([
    {
        "deviation_mm": 2.2,
        "angle_difference": 6,
        "criticality": 2,
        "defect_type": 2
    }
])


# --------------------------------------------------
# Predict severity
# --------------------------------------------------

prediction = model.predict(new_defect)


# Convert number back to severity
severity_mapping = {
    0: "Low",
    1: "Medium",
    2: "High"
}


predicted_severity = severity_mapping[prediction[0]]


# --------------------------------------------------
# Display result
# --------------------------------------------------

print()
print("New Defect Prediction")
print("---------------------")

print("Deviation       :", new_defect["deviation_mm"][0], "mm")
print("Angle Difference:", new_defect["angle_difference"][0], "degrees")
print("Criticality     :", new_defect["criticality"][0])
print("Defect Type     : Misplacement")

print()
print("Predicted Severity:", predicted_severity)