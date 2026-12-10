import math


# Expected position of R5
expected_x = 300
expected_y = 250


# Actual position of R5
# This simulates the misplaced R5 defect
actual_x = 305
actual_y = 253


# Calculate X and Y deviation
dx = actual_x - expected_x
dy = actual_y - expected_y


# Calculate total position deviation
deviation = math.sqrt(dx**2 + dy**2)


print("R5 Position Deviation")
print("---------------------")

print(f"Expected Position : ({expected_x}, {expected_y})")
print(f"Actual Position   : ({actual_x}, {actual_y})")

print(f"X Deviation (dx)  : {dx}")
print(f"Y Deviation (dy)  : {dy}")

print(f"Position Deviation: {deviation:.2f}")