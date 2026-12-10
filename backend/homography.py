import cv2
import numpy as np
from pathlib import Path


# Input image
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
    / "aligned_pcb.png"
)


# Read image
image = cv2.imread(str(FRAME_PATH))

if image is None:
    print("ERROR: Image not found.")
    print(FRAME_PATH)
    exit()


# --------------------------------------------------
# 1. Source points
# Detected fiducial positions
# --------------------------------------------------

source_points = np.float32([
    [60, 60],       # ID 0 - top left
    [940, 60],      # ID 1 - top right
    [60, 640],      # ID 2 - bottom left
    [940, 640]      # ID 3 - bottom right
])


# --------------------------------------------------
# 2. Destination points
# Desired aligned PCB positions
# --------------------------------------------------

destination_points = np.float32([
    [60, 60],
    [940, 60],
    [60, 640],
    [940, 640]
])


# --------------------------------------------------
# 3. Calculate homography matrix
# --------------------------------------------------

H, status = cv2.findHomography(
    source_points,
    destination_points
)


print("Homography matrix:")
print(H)


# --------------------------------------------------
# 4. Apply perspective transformation
# --------------------------------------------------

aligned_image = cv2.warpPerspective(
    image,
    H,
    (1000, 700)
)


# --------------------------------------------------
# 5. Save aligned image
# --------------------------------------------------

cv2.imwrite(
    str(OUTPUT_PATH),
    aligned_image
)


print()
print("PCB alignment complete.")
print("Aligned image saved to:")
print(OUTPUT_PATH)