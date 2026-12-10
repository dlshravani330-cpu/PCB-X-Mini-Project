import cv2
import math
from pathlib import Path


# --------------------------------------------------
# Input image
# --------------------------------------------------

IMAGE_PATH = (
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
    / "defect_overlay.png"
)


# Read image
image = cv2.imread(str(IMAGE_PATH))

if image is None:
    print("ERROR: aligned_pcb.png not found.")
    print(IMAGE_PATH)
    exit()


# --------------------------------------------------
# Component information
# --------------------------------------------------

components = {
    "R5": {
        "expected": (300, 250),
        "actual": (305, 253),
        "width": 80,
        "height": 40
    },

    "C7": {
        "expected": (500, 200),
        "actual": (500, 200),
        "width": 60,
        "height": 40
    },

    "C3": {
        "expected": (700, 350),
        "actual": (698, 350),
        "width": 60,
        "height": 40
    }
}


# --------------------------------------------------
# Check every component
# --------------------------------------------------

for component_id, data in components.items():

    expected_x, expected_y = data["expected"]
    actual_x, actual_y = data["actual"]

    width = data["width"]
    height = data["height"]


    # Calculate deviation
    dx = actual_x - expected_x
    dy = actual_y - expected_y

    deviation = math.sqrt(dx**2 + dy**2)


    # Decide status
    if deviation <= 0.5:
        status = "PASS"
        box_color = (0, 255, 0)

    elif deviation <= 1.5:
        status = "REVIEW"
        box_color = (0, 255, 255)

    else:
        status = "FAIL"
        box_color = (0, 0, 255)


    # --------------------------------------------------
    # Draw bounding box
    # --------------------------------------------------

    x1 = int(actual_x - width / 2)
    y1 = int(actual_y - height / 2)

    x2 = int(actual_x + width / 2)
    y2 = int(actual_y + height / 2)


    cv2.rectangle(
        image,
        (x1, y1),
        (x2, y2),
        box_color,
        3
    )


    # --------------------------------------------------
    # Draw component name
    # --------------------------------------------------

    cv2.putText(
        image,
        component_id,
        (x1, y1 - 10),
        cv2.FONT_HERSHEY_SIMPLEX,
        0.7,
        box_color,
        2
    )


    # --------------------------------------------------
    # Draw status and deviation
    # --------------------------------------------------

    cv2.putText(
        image,
        f"{status} | {deviation:.2f} mm",
        (x1, y2 + 25),
        cv2.FONT_HERSHEY_SIMPLEX,
        0.6,
        box_color,
        2
    )


# --------------------------------------------------
# Save output
# --------------------------------------------------

cv2.imwrite(
    str(OUTPUT_PATH),
    image
)


print()
print("Defect overlay complete.")
print("Output saved to:")
print(OUTPUT_PATH)