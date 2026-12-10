
import { useEffect, useState } from "react";

function Defects() {
  const [inspection, setInspection] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchLatestInspection() {
      try {
        const response = await fetch(
          "http://localhost:8000/latest-inspection",
          {
            method: "GET",
            credentials: "include",
          }
        );

        if (!response.ok) {
          throw new Error("Unable to fetch inspection data.");
        }

        const data = await response.json();
        setInspection(data.inspection);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchLatestInspection();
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

    return styles[status] || { background: "#e9efff", color: "#52658c" };
  };

  const severityStyle = (severity) => {
    const styles = {
      Low: { background: "#dcfce7", color: "#15803d" },
      Medium: { background: "#fef3c7", color: "#a16207" },
      High: { background: "#fee2e2", color: "#b91c1c" },
    };

    return styles[severity] || { background: "#edf0f7", color: "#64748b" };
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
        <div style={card}>Loading inspection details...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div style={page}>
        <div style={card}>
          <h2 style={heading}>Detected Defects</h2>
          <p style={{ color: "#dc2626" }}>{error}</p>
          <p style={muted}>Please check that you are logged in and the backend is running.</p>
        </div>
      </div>
    );
  }

  if (!inspection) {
    return (
      <div style={page}>
        <div style={card}>
          <h2 style={heading}>Detected Defects</h2>
          <p style={muted}>No inspection records found. Please perform an inspection first.</p>
        </div>
      </div>
    );
  }

  const defects = inspection.defect_details || [];

  return (
    <div style={page}>
      <div style={{ marginBottom: "28px" }}>
        <p style={{ color: "#7c6ce0", fontSize: "12px", fontWeight: "bold", letterSpacing: "2px" }}>
          PCB-X / INSPECTION MONITORING
        </p>
        <h1 style={{ ...heading, fontSize: "32px" }}>Detected Defects</h1>
        <p style={muted}>A detailed view of component defects found during the latest PCB inspection.</p>
      </div>

      <div
        style={{
          ...card,
          background: "linear-gradient(120deg, #ffffff, #f0f4ff)",
          marginBottom: "25px",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "15px" }}>
          <div>
            <p style={{ ...muted, margin: "0 0 7px" }}>LATEST INSPECTION</p>
            <h2 style={{ margin: 0, color: "#344a75", fontSize: "21px" }}>
              Inspection Summary
            </h2>
          </div>
          <Badge style={statusStyle(inspection.status)}>
            {inspection.status || "N/A"}
          </Badge>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
            gap: "15px",
            marginTop: "24px",
          }}
        >
          {[
            ["Inspection ID", inspection.inspection_id || "N/A"],
            ["Inspection Type", inspection.inspection_type || "Initial Inspection"],
            ["Defects Found", defects.length],
          ].map(([label, value]) => (
            <div key={label} style={{ background: "#ffffff", padding: "16px", borderRadius: "13px", border: "1px solid #e8edf8" }}>
              <p style={{ ...muted, margin: "0 0 8px", fontSize: "12px" }}>{label}</p>
              <strong style={{ color: "#354b73", fontSize: "16px", overflowWrap: "anywhere" }}>{value}</strong>
            </div>
          ))}
        </div>
      </div>

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "10px", marginBottom: "17px" }}>
        <div>
          <h2 style={{ ...heading, fontSize: "22px" }}>Defect Details</h2>
          <p style={{ ...muted, margin: 0 }}>Component-wise inspection findings</p>
        </div>
        <Badge style={{ background: "#e9e5ff", color: "#6954c8" }}>
          {defects.length} {defects.length === 1 ? "Defect" : "Defects"}
        </Badge>
      </div>

      {defects.length > 0 ? (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "18px" }}>
          {defects.map((defect, index) => (
            <div
              key={`${defect.component || "component"}-${index}`}
              style={{
                ...card,
                borderTop: "4px solid #8b7cf6",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "10px", marginBottom: "20px" }}>
                <div>
                  <p style={{ ...muted, margin: "0 0 5px", fontSize: "12px" }}>COMPONENT</p>
                  <h3 style={{ margin: 0, color: "#344a75", fontSize: "22px" }}>
                    {defect.component || "Unknown"}
                  </h3>
                </div>
                <div style={{ width: "42px", height: "42px", borderRadius: "13px", background: "#eeeaff", color: "#7563d7", display: "grid", placeItems: "center", fontWeight: "bold" }}>
                  {index + 1}
                </div>
              </div>

              <div style={{ marginBottom: "17px" }}>
                <p style={{ ...muted, margin: "0 0 5px", fontSize: "12px" }}>DEFECT TYPE</p>
                <strong style={{ color: "#465a7c" }}>{defect.defect_type || "Not specified"}</strong>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", marginBottom: "18px" }}>
                <div style={{ background: "#f4f6ff", borderRadius: "12px", padding: "13px" }}>
                  <p style={{ ...muted, margin: "0 0 6px", fontSize: "11px" }}>DEVIATION</p>
                  <strong style={{ fontSize: "20px", color: "#5266b5" }}>{defect.deviation_mm ?? 0} mm</strong>
                </div>
                <div style={{ background: "#f4f6ff", borderRadius: "12px", padding: "13px" }}>
                  <p style={{ ...muted, margin: "0 0 6px", fontSize: "11px" }}>ORIENTATION</p>
                  <strong style={{ fontSize: "20px", color: "#5266b5" }}>{defect.angle_difference ?? 0}°</strong>
                </div>
              </div>

              <div style={{ borderTop: "1px solid #edf0f7", paddingTop: "15px" }}>
                <p style={{ ...muted, margin: "0 0 8px", fontSize: "12px" }}>SEVERITY LEVEL</p>
                <Badge style={severityStyle(defect.severity || inspection.severity)}>
                  {defect.severity || inspection.severity || "Not specified"}
                </Badge>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div style={{ ...card, textAlign: "center", padding: "35px 20px" }}>
          <div style={{ fontSize: "38px", marginBottom: "12px" }}>
            {inspection.status === "PASS" ? "✓" : "ℹ"}
          </div>
          <h3 style={{ color: inspection.status === "PASS" ? "#15803d" : "#52658c", margin: "0 0 8px" }}>
            {inspection.status === "PASS" ? "No Defects Detected!" : "No Individual Defect Details"}
          </h3>
          <p style={muted}>
            {inspection.status === "PASS"
              ? "All inspected components passed. No defects were recorded."
              : "No individual defect details were saved for this inspection."}
          </p>
        </div>
      )}
    </div>
  );
}

export default Defects;
