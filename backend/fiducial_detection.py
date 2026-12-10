import cv2
import numpy as np
from pathlib import Path


# Location of the virtual camera image
FRAME_PATH = (
    Path(__file__).resolve().parent.parent
    / "data"
    / "frames"
    / "virtual_camera_frame.png"
)

# Output image
OUTPUT_PATH = (
    Path(__file__).resolve().parent.parent
    / "data"
    / "frames"
    / "detected_fiducials.png"
)


# Read the image
image = cv2.imread(str(FRAME_PATH))

if image is None:
    print("ERROR: Virtual camera image not found.")
    print(FRAME_PATH)
    exit()


# Convert image to HSV
hsv = cv2.cvtColor(image, cv2.COLOR_BGR2HSV)


# Detect the orange fiducials
lower_orange = np.array([5, 80, 80])
upper_orange = np.array([25, 255, 255])

mask = cv2.inRange(hsv, lower_orange, upper_orange)


# Find contours
contours, _ = cv2.findContours(
    mask,
    cv2.RETR_EXTERNAL,
    cv2.CHAIN_APPROX_SIMPLE
)


fiducials = []

for contour in contours:

    area = cv2.contourArea(contour)

    # Ignore very small objects
    if area < 100:
        continue

    moments = cv2.moments(contour)

    if moments["m00"] == 0:
        continue

    x = int(moments["m10"] / moments["m00"])
    y = int(moments["m01"] / moments["m00"])

    fiducials.append((x, y))


# We expect 4 fiducials
print("Detected fiducials:", len(fiducials))


# Sort points by position
fiducials.sort(key=lambda point: (point[1], point[0]))


# Assign IDs
if len(fiducials) == 4:

    top = sorted(fiducials[:2], key=lambda point: point[0])
    bottom = sorted(fiducials[2:], key=lambda point: point[0])

    ordered_fiducials = [
        top[0],       # ID 0 - top left
        top[1],       # ID 1 - top right
        bottom[0],    # ID 2 - bottom left
        bottom[1]     # ID 3 - bottom right
    ]

    for fiducial_id, (x, y) in enumerate(ordered_fiducials):

        # Draw circle
        cv2.circle(
            image,
            (x, y),
            18,
            (0, 255, 0),
            3
        )

        # Write ID
        cv2.putText(
            image,
            f"ID {fiducial_id}",
            (x + 20, y),
            cv2.FONT_HERSHEY_SIMPLEX,
            0.7,
            (0, 255, 0),
            2
        )

        print(
            f"ID {fiducial_id}: x={x}, y={y}"
        )

else:

    print("WARNING: Expected 4 fiducials.")
    print("Please check the virtual camera image.")


# Save the result
cv2.imwrite(str(OUTPUT_PATH), image)

print()
print("Detection complete.")
print("Output saved to:")
print(OUTPUT_PATH)