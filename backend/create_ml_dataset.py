import pandas as pd
from pathlib import Path


# Location of the ML dataset
DATA_PATH = (
    Path(__file__).resolve().parent.parent
    / "data"
    / "ml"
    / "pcb_defects.csv"
)


# Training data
data = [
    [0.1, 0, 1, "None", "Low"],
    [0.2, 1, 1, "None", "Low"],
    [0.3, 0, 2, "None", "Low"],
    [0.4, 2, 1, "Minor", "Low"],

    [0.6, 2, 1, "Misplacement", "Medium"],
    [0.8, 3, 2, "Misplacement", "Medium"],
    [1.0, 5, 1, "Rotation", "Medium"],
    [1.2, 4, 2, "Misplacement", "Medium"],
    [1.4, 6, 2, "Rotation", "Medium"],

    [1.6, 5, 1, "Misplacement", "High"],
    [2.0, 8, 2, "Misplacement", "High"],
    [2.5, 10, 2, "Rotation", "High"],
    [3.0, 12, 3, "Misplacement", "High"],
    [3.5, 15, 3, "Missing", "High"],
    [4.0, 18, 3, "Misplacement", "High"],
    [5.0, 20, 3, "Missing", "High"],
]


# Column names
columns = [
    "deviation_mm",
    "angle_difference",
    "criticality",
    "defect_type",
    "severity"
]


# Create DataFrame
df = pd.DataFrame(data, columns=columns)


# Save CSV
df.to_csv(DATA_PATH, index=False)


print("ML dataset created successfully!")
print()
print(df)
print()
print("Saved to:")
print(DATA_PATH)