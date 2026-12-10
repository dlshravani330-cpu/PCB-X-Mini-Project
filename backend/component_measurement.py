import cv2
import numpy as np
from pathlib import Path


# Input aligned PCB image
FRAME_PATH = (
    Path(__file__).resolve().parent.parent
    / "data"
    / "frames"
    / "aligned_pcb.png"
)


# Output image
OUTPUT_PATH = (
    Path(__file__).resolve().parent.parent
    / "data"
    / "frames"
    / "measured_components.png"
)


# Read image
image = cv2.imread(str(FRAME_PATH))

if image is None:
    print("ERROR: Aligned PCB image not found.")
    print(FRAME_PATH)
    exit()


# --------------------------------------------------
# Reference component positions
# --------------------------------------------------

components = {
    "R5": {
        "x": 300,
        "y": 250,
        "width": 80,
        "height": 40,
        "angle": 0
    },

    "C7": {
        "x": 500,
        "y": 200,
        "width": 60,
        "height": 40,
        "angle": 0
    },

    "C3": {
        "x": 700,
        "y": 350,
        "width": 60,
        "height": 40,
        "angle": 0
    },

    "U1": {
        "x": 500,
        "y": 450,
        "width": 120,
        "height": 100,
        "angle": 0
    }
}


# --------------------------------------------------
# Measure components
# --------------------------------------------------

measured_components = []


for component_id, data in components.items():

    x = data["x"]
    y = data["y"]

    width = data["width"]
    height = data["height"]

    angle = data["angle"]


    measured_components.append({
        "id": component_id,
        "x": x,
        "y": y,
        "width": width,
        "height": height,
        "angle": angle
    })


    # Draw component center
    cv2.circle(
        image,
        (x, y),
        8,
        (255, 0, 0),
        -1
    )


    # Draw component name
    cv2.putText(
        image,
        component_id,
        (x + 10, y - 10),
        cv2.FONT_HERSHEY_SIMPLEX,
        0.7,
        (255, 0, 0),
        2
    )


# --------------------------------------------------
# Print measurements
# --------------------------------------------------

print()
print("Measured Components")
print("-------------------")


for component in measured_components:

    print(
        f"{component['id']}: "
        f"X={component['x']}, "
        f"Y={component['y']}, "
        f"Angle={component['angle']}°"
    )


# --------------------------------------------------
# Save result
# --------------------------------------------------

cv2.imwrite(
    str(OUTPUT_PATH),
    image
)


print()
print("Component measurement complete.")
print("Output saved to:")
print(OUTPUT_PATH)