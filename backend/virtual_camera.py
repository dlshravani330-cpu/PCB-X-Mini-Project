from pathlib import Path
from PIL import Image, ImageDraw


# Folder where virtual camera frames will be saved
FRAME_DIR = Path(__file__).resolve().parent.parent / "data" / "frames"
FRAME_DIR.mkdir(parents=True, exist_ok=True)


def create_virtual_camera_frame():
    # Create a simple PCB image
    width = 1000
    height = 700

    image = Image.new("RGB", (width, height), "#164f35")
    draw = ImageDraw.Draw(image)

    # PCB border
    draw.rectangle(
        [20, 20, width - 20, height - 20],
        outline="white",
        width=4
    )

    # Grid
    for x in range(50, width, 50):
        draw.line(
            [(x, 20), (x, height - 20)],
            fill="#ffffff",
            width=1
        )

    for y in range(50, height, 50):
        draw.line(
            [(20, y), (width - 20, y)],
            fill="#ffffff",
            width=1
        )

    # Components
    components = [
        ("R5", 250, 200, 120, 60),
        ("C7", 550, 200, 120, 60),
        ("C3", 350, 450, 120, 60),
        ("U1", 650, 450, 180, 120),
    ]

    for name, x, y, w, h in components:
        draw.rectangle(
            [x, y, x + w, y + h],
            fill="#555555",
            outline="white",
            width=3
        )

        draw.text(
            (x + w // 2 - 10, y + h // 2 - 8),
            name,
            fill="white"
        )

    # Four corner fiducials
    
    # Four corner fiducials with stable IDs
    fiducials = [
        (0, 60, 60),
        (1, 940, 60),
        (2, 60, 640),
        (3, 940, 640),
    ]

    for fiducial_id, x, y in fiducials:
        draw.ellipse(
            [x - 12, y - 12, x + 12, y + 12],
            fill="#d18b35"
        )

    # Save virtual camera frame
    frame_path = FRAME_DIR / "virtual_camera_frame.png"
    image.save(frame_path)

    return str(frame_path)