
import { useEffect, useState } from "react";

function Correction() {
  const [inspection, setInspection] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchInspection() {
      try {
        const response = await fetch(
          "http://localhost:8000/latest-inspection",
          {
            method: "GET",
            credentials: "include",
          }
        );

        if (!response.ok) {
          throw new Error("Unable to load correction details.");
        }

        const data = await response.json();
        setInspection(data.inspection);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchInspection();
  }, []);

  const page = {
    minHeight: "100vh",
    padding: "30px",
    boxSizing: "border-box",
    background: "linear-gradient(135deg, #f5f7ff 0%, #eef4ff 55%, #f8f5ff 100%)",
    color: "#24324b",
    fontFamily: "Arial, sans-serif",
  };

  const card = {
    background: "#ffffff",
    border: "1px solid #e5eaf5",
    borderRadius: "18px",
    padding: "22px",
    boxShadow: "0 8px 24px rgba(40, 60, 100, 0.06)",
  };

  const heading = {
    color: "#263b65",
    fontSize: "25px",
    margin: "0 0 8px",
  };

  const muted = {
    color: "#78869f",
    fontSize: "14px",
    lineHeight: "1.7",
  };

  const statusStyle = (status) => {
    const styles = {
      PASS: { background: "#dcfce7", color: "#15803d" },
      REVIEW: { background: "#fef3c7", color: "#a16207" },
      FAIL: { background: "#fee2e2", color: "#b91c1c" },
    };

    return styles[status] || {
      background: "#e9efff",
      color: "#52658c",
    };
  };

  const Badge = ({ children, style }) => (
    <span
      style={{
        display: "inline-block",
        padding: "7px 13px",
        borderRadius: "30px",
        fontSize: "12px",
        fontWeight: "bold",
        ...style,
      }}
    >
      {children}
    </span>
  );

  if (loading) {
    return (
      <div style={{ ...page, display: "grid", placeItems: "center" }}>
        <div style={card}>Loading correction details...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div style={page}>
        <div style={card}>
          <h2 style={heading}>PCB Correction</h2>
          <p style={{ color: "#dc2626" }}>{error}</p>
        </div>
      </div>
    );
  }

  if (!inspection) {
    return (
      <div style={page}>
        <div style={card}>
          <h2 style={heading}>PCB Correction</h2>
          <p style={muted}>
            No inspection records found. Please perform an inspection first.
          </p>
        </div>
      </div>
    );
  }

  const defects = inspection.defect_details || [];

  return (
    <div style={page}>
      {/* HEADER */}
      <div style={{ marginBottom: "28px" }}>
        <p
          style={{
            color: "#7c6ce0",
            fontSize: "12px",
            fontWeight: "bold",
            letterSpacing: "2px",
          }}
        >
          PCB-X / COMPONENT RESTORATION
        </p>

        <h1 style={{ ...heading, fontSize: "32px" }}>
          PCB Correction
        </h1>

        <p style={muted}>
          Recommended actions to correct detected PCB component defects and
          restore the board to its reference layout.
        </p>
      </div>

      {/* INSPECTION SUMMARY */}
      <div
        style={{
          ...card,
          background: "linear-gradient(120deg, #ffffff, #f0f4ff)",
          marginBottom: "27px",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "15px",
          }}
        >
          <div>
            <p
              style={{
                ...muted,
                margin: "0 0 7px",
                fontSize: "12px",
                fontWeight: "bold",
                letterSpacing: "1px",
              }}
            >
              LATEST INSPECTION
            </p>

            <h2 style={{ margin: 0, color: "#344a75", fontSize: "21px" }}>
              Correction Overview
            </h2>
          </div>

          <Badge style={statusStyle(inspection.status)}>
            {inspection.status || "N/A"}
          </Badge>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))",
            gap: "15px",
            marginTop: "24px",
          }}
        >
          {[
            ["Inspection ID", inspection.inspection_id || "N/A"],
            ["Inspection Status", inspection.status || "N/A"],
            ["Defects Found", defects.length],
          ].map(([label, value]) => (
            <div
              key={label}
              style={{
                background: "#ffffff",
                border: "1px solid #e8edf8",
                borderRadius: "13px",
                padding: "16px",
              }}
            >
              <p style={{ ...muted, margin: "0 0 8px", fontSize: "12px" }}>
                {label}
              </p>

              <strong
                style={{
                  color: "#354b73",
                  fontSize: "16px",
                  overflowWrap: "anywhere",
                }}
              >
                {value}
              </strong>
            </div>
          ))}
        </div>
      </div>

      {/* CORRECTION CARDS */}
      <div style={{ marginBottom: "18px" }}>
        <h2 style={{ ...heading, fontSize: "22px" }}>
          Suggested Corrections
        </h2>

        <p style={{ ...muted, margin: 0 }}>
          Component-wise correction instructions based on the latest inspection.
        </p>
      </div>

      {defects.length > 0 ? (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "18px",
          }}
        >
          {defects.map((defect, index) => (
            <div
              key={`${defect.component || "component"}-${index}`}
              style={{
                ...card,
                borderTop: "4px solid #8b7cf6",
              }}
            >
              {/* COMPONENT NAME */}
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: "10px",
                  marginBottom: "20px",
                }}
              >
                <div>
                  <p
                    style={{
                      ...muted,
                      margin: "0 0 5px",
                      fontSize: "11px",
                      fontWeight: "bold",
                      letterSpacing: "1px",
                    }}
                  >
                    COMPONENT
                  </p>

                  <h3
                    style={{
                      margin: 0,
                      color: "#344a75",
                      fontSize: "22px",
                    }}
                  >
                    {defect.component || "Unknown"}
                  </h3>
                </div>

                <div
                  style={{
                    width: "42px",
                    height: "42px",
                    borderRadius: "13px",
                    background: "#eeeaff",
                    color: "#7563d7",
                    display: "grid",
                    placeItems: "center",
                    fontWeight: "bold",
                    fontSize: "18px",
                  }}
                >
                  {index + 1}
                </div>
              </div>

              {/* DEFECT TYPE */}
              <div
                style={{
                  background: "#f5f6ff",
                  borderRadius: "12px",
                  padding: "14px",
                  marginBottom: "15px",
                }}
              >
                <p style={{ ...muted, margin: "0 0 6px", fontSize: "11px" }}>
                  DETECTED DEFECT
                </p>

                <strong style={{ color: "#465a7c" }}>
                  {defect.defect_type || "Not specified"}
                </strong>
              </div>

              {/* MEASUREMENTS */}
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: "12px",
                  marginBottom: "18px",
                }}
              >
                <div
                  style={{
                    background: "#f4f6ff",
                    borderRadius: "12px",
                    padding: "13px",
                  }}
                >
                  <p style={{ ...muted, margin: "0 0 6px", fontSize: "11px" }}>
                    DEVIATION
                  </p>

                  <strong style={{ color: "#5266b5", fontSize: "19px" }}>
                    {defect.deviation_mm ?? 0} mm
                  </strong>
                </div>

                <div
                  style={{
                    background: "#f4f6ff",
                    borderRadius: "12px",
                    padding: "13px",
                  }}
                >
                  <p style={{ ...muted, margin: "0 0 6px", fontSize: "11px" }}>
                    ORIENTATION
                  </p>

                  <strong style={{ color: "#5266b5", fontSize: "19px" }}>
                    {defect.angle_difference ?? 0}°
                  </strong>
                </div>
              </div>

              {/* RECOMMENDED ACTION */}
              <div
                style={{
                  background: "#effaf4",
                  border: "1px solid #d8f1e4",
                  borderRadius: "13px",
                  padding: "17px",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "9px",
                    marginBottom: "10px",
                  }}
                >
                  <span style={{ color: "#168653", fontSize: "19px" }}>
                    ✓
                  </span>

                  <strong style={{ color: "#18764d", fontSize: "14px" }}>
                    Recommended Correction
                  </strong>
                </div>

                <p
                  style={{
                    color: "#527466",
                    fontSize: "13px",
                    lineHeight: "1.8",
                    margin: 0,
                  }}
                >
                  {defect.correction ||
                    `Correct the position and orientation of ${
                      defect.component || "the component"
                    } according to the reference PCB layout.`}
                </p>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div style={{ ...card, textAlign: "center", padding: "35px 20px" }}>
          <div
            style={{
              width: "55px",
              height: "55px",
              borderRadius: "50%",
              background: "#dcfce7",
              color: "#15803d",
              display: "grid",
              placeItems: "center",
              fontSize: "27px",
              margin: "0 auto 15px",
            }}
          >
            ✓
          </div>

          <h3 style={{ color: "#15803d", margin: "0 0 8px" }}>
            {inspection.status === "PASS"
              ? "No Correction Required!"
              : "No Correction Details Available"}
          </h3>

          <p style={muted}>
            {inspection.status === "PASS"
              ? "The latest inspection passed without recorded defects. All inspected components are in acceptable condition."
              : "No individual correction instructions are available for this inspection."}
          </p>
        </div>
      )}

      {/* NEXT STEP */}
      <div
        style={{
          ...card,
          marginTop: "27px",
          background: "linear-gradient(120deg, #f0f4ff, #ffffff)",
          borderColor: "#dce5ff",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "13px" }}>
          <div
            style={{
              width: "42px",
              height: "42px",
              borderRadius: "13px",
              background: "#e5eaff",
              color: "#5266b5",
              display: "grid",
              placeItems: "center",
              fontSize: "21px",
            }}
          >
            ↻
          </div>

          <h2 style={{ margin: 0, color: "#354b73", fontSize: "20px" }}>
            Next Step: Re-inspection
          </h2>
        </div>

        <p style={{ color: "#65738d", fontSize: "14px", lineHeight: "1.9", margin: 0 }}>
          Open the Inspection page and use the virtual PCB's Apply Correction
          feature to simulate the recommended corrections. After applying
          corrections, perform a re-inspection to verify whether the PCB
          components have returned to their correct positions and orientations.
        </p>

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "10px",
            marginTop: "18px",
          }}
        >
          {["Apply Correction", "Start Re-scan", "Verify Final Result"].map(
            (step, index) => (
              <div
                key={step}
                style={{
                  background: "#ffffff",
                  border: "1px solid #e2e8f5",
                  padding: "10px 13px",
                  borderRadius: "10px",
                  color: "#52658c",
                  fontSize: "12px",
                  fontWeight: "bold",
                }}
              >
                {index + 1}. {step}
              </div>
            )
          )}
        </div>
      </div>

      <p
        style={{
          color: "#94a3b8",
          fontSize: "12px",
          textAlign: "center",
          marginTop: "24px",
        }}
      >
        PCB-X | Intelligent PCB Correction and Re-inspection System
      </p>
    </div>
  );
}

export default Correction;
