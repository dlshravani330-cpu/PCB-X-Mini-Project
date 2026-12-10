import math


# Expected and actual positions
components = {
    "R5": {
        "expected": (300, 250),
        "actual": (305, 253)
    },

    "C7": {
        "expected": (500, 200),
        "actual": (500, 200)
    },

    "C3": {
        "expected": (700, 350),
        "actual": (698, 350)
    }
}


print("PCB Multiple Defect Inspection")
print("--------------------------------")


for component, data in components.items():

    expected_x, expected_y = data["expected"]
    actual_x, actual_y = data["actual"]

    dx = actual_x - expected_x
    dy = actual_y - expected_y

    deviation = math.sqrt(dx**2 + dy**2)

    if deviation <= 0.5:
        status = "PASS"

    elif deviation <= 1.5:
        status = "REVIEW"

    else:
        status = "FAIL"

    print()
    print(f"Component: {component}")
    print(f"Expected : ({expected_x}, {expected_y})")
    print(f"Actual   : ({actual_x}, {actual_y})")
    print(f"Deviation: {deviation:.2f} mm")
    print(f"Status   : {status}")