# Position deviation
deviation = 5.83


# Decision thresholds
if deviation <= 0.5:
    status = "PASS"

elif deviation <= 1.5:
    status = "REVIEW"

else:
    status = "FAIL"


print("PCB Inspection Result")
print("----------------------")

print(f"Position Deviation : {deviation:.2f} mm")
print(f"Inspection Status   : {status}")