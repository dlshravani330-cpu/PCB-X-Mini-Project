# Defect information

component = "R5"
deviation = 2.2
angle_difference = 6
criticality = 2
defect_type = "Misplacement"
severity = "High"


# Generate explanation

print()
print("AI Defect Explanation")
print("---------------------")

print(f"Component: {component}")

print(
    f"{component} is misplaced by "
    f"{deviation:.2f} mm."
)

print(
    f"The component has an angle difference of "
    f"{angle_difference} degrees."
)

if criticality == 3:
    criticality_text = "high"
elif criticality == 2:
    criticality_text = "medium"
else:
    criticality_text = "low"

print(
    f"The component has {criticality_text} criticality."
)

print(
    f"The detected defect type is {defect_type}."
)

print(
    f"The predicted severity is {severity}."
)

print()
print("Recommended Correction:")
print(
    f"Check the position of {component} and "
    f"reposition it according to the reference layout."
)