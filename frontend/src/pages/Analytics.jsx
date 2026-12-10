
import { useEffect, useState } from "react";

function Analytics() {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
  fetch("http://localhost:8000/analytics", {
    credentials: "include"
  })
    .then((response) => {
      if (!response.ok) {
        throw new Error("Unable to fetch analytics");
      }
      return response.json();
    })
    .then((data) => {
      setAnalytics(data);
      setLoading(false);
    })
    .catch((err) => {
      setError(err.message);
      setLoading(false);
    });
}, []);

  const page = {
    minHeight: "100vh",
    padding: "28px",
    background: "#0b1422",
    color: "#f1f5f9",
    fontFamily: "Arial, sans-serif",
    boxSizing: "border-box",
  };

  const card = {
    background: "#172337",
    border: "1px solid #293b52",
    borderRadius: "14px",
    padding: "20px",
    minWidth: 0,
  };

  if (loading) {
    return (
      <div style={{ ...page, display: "grid", placeItems: "center" }}>
        <h2>Loading PCB analytics...</h2>
      </div>
    );
  }

  if (error) {
    return (
      <div style={page}>
        <h2 style={{ color: "#f87171" }}>Analytics unavailable</h2>
        <p>{error}</p>
        <p>Check whether the FastAPI backend is running.</p>
      </div>
    );
  }

  const total = Number(analytics.total_inspections) || 0;
  const passed = Number(analytics.pass_count) || 0;
  const review = Number(analytics.review_count) || 0;
  const failed = Number(analytics.fail_count) || 0;
  const defects = Number(analytics.defect_count) || 0;

  const severity = analytics.severity_distribution || {};
  const low = Number(severity.Low) || 0;
  const medium = Number(severity.Medium) || 0;
  const high = Number(severity.High) || 0;

  const deviation = Number(analytics.average_deviation) || 0;
  const correctionCycles = Number(analytics.correction_cycles) || 0;
  const mostDefective = analytics.most_defective_component || "N/A";

  const percent = (value) =>
    total > 0 ? ((value / total) * 100).toFixed(1) : "0.0";

  const severityTotal = low + medium + high;

  const severityWidth = (value) =>
    severityTotal > 0 ? (value / severityTotal) * 100 : 0;

  const pieBackground = total > 0
    ? `conic-gradient(
        #22c55e 0% ${passed / total * 100}%,
        #f59e0b ${passed / total * 100}% ${(passed + review) / total * 100}%,
        #ef4444 ${(passed + review) / total * 100}% 100%
      )`
    : "#334155";

  const StatCard = ({ title, value, color, subtitle }) => (
    <div style={{
      ...card,
      borderTop: `3px solid ${color}`,
    }}>
      <p style={{
        color: "#94a3b8",
        fontSize: "12px",
        margin: "0 0 12px",
      }}>
        {title.toUpperCase()}
      </p>

      <h2 style={{
        fontSize: "32px",
        margin: "0 0 8px",
        color,
      }}>
        {value}
      </h2>

      <p style={{
        color: "#94a3b8",
        fontSize: "12px",
        margin: 0,
      }}>
        {subtitle}
      </p>
    </div>
  );

  const SeverityBar = ({ label, value, color }) => (
    <div style={{ marginBottom: "22px" }}>
      <div style={{
        display: "flex",
        justifyContent: "space-between",
        marginBottom: "9px",
        fontSize: "14px",
      }}>
        <span>{label}</span>
        <strong>{value}</strong>
      </div>

      <div style={{
        height: "12px",
        background: "#26364b",
        borderRadius: "20px",
        overflow: "hidden",
      }}>
        <div style={{
          width: `${severityWidth(value)}%`,
          height: "100%",
          background: color,
          borderRadius: "20px",
          transition: "width 0.5s ease",
        }} />
      </div>
    </div>
  );

  return (
    <div style={page}>

      {/* HEADER */}
      <div style={{ marginBottom: "28px" }}>
        <div style={{
          color: "#38bdf8",
          fontSize: "12px",
          letterSpacing: "2px",
        }}>
          PCB-X / PERFORMANCE MONITORING
        </div>

        <h1 style={{ fontSize: "30px", margin: "10px 0" }}>
          PCB Inspection Analytics
        </h1>

        <p style={{ color: "#94a3b8", margin: 0 }}>
          Inspection statistics, defect distribution and performance analysis.
        </p>
      </div>

      {/* SUMMARY */}
      <h2 style={{ fontSize: "19px", marginBottom: "15px" }}>
        Inspection Summary
      </h2>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))",
        gap: "15px",
        marginBottom: "30px",
      }}>
        <StatCard
          title="Total Inspections"
          value={total}
          color="#60a5fa"
          subtitle="All recorded inspections"
        />

        <StatCard
          title="Passed"
          value={passed}
          color="#4ade80"
          subtitle={`${percent(passed)}% of inspections`}
        />

        <StatCard
          title="Review"
          value={review}
          color="#fbbf24"
          subtitle={`${percent(review)}% of inspections`}
        />

        <StatCard
          title="Failed"
          value={failed}
          color="#f87171"
          subtitle={`${percent(failed)}% of inspections`}
        />

        <StatCard
          title="Total Defects"
          value={defects}
          color="#c084fc"
          subtitle="Recorded defect count"
        />
      </div>

      {/* INSPECTION CHARTS */}
      <h2 style={{ fontSize: "19px", marginBottom: "15px" }}>
        Inspection Performance
      </h2>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(270px, 1fr))",
        gap: "18px",
        marginBottom: "30px",
      }}>

        {/* PIE CHART */}
        <div style={card}>
          <h3 style={{ marginTop: 0 }}>Inspection Result Distribution</h3>

          <div style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            padding: "20px 0",
          }}>
            <div style={{
              width: "190px",
              height: "190px",
              borderRadius: "50%",
              background: pieBackground,
              display: "grid",
              placeItems: "center",
            }}>
              <div style={{
                width: "112px",
                height: "112px",
                borderRadius: "50%",
                background: "#172337",
                display: "grid",
                placeItems: "center",
                textAlign: "center",
              }}>
                <div>
                  <strong style={{ fontSize: "28px" }}>{total}</strong>
                  <div style={{ color: "#94a3b8", fontSize: "11px" }}>
                    INSPECTIONS
                  </div>
                </div>
              </div>
            </div>
          </div>

          {[
            ["Passed", passed, "#22c55e"],
            ["Review", review, "#f59e0b"],
            ["Failed", failed, "#ef4444"],
          ].map(([label, value, color]) => (
            <div key={label} style={{
              display: "flex",
              justifyContent: "space-between",
              margin: "12px 0",
              fontSize: "14px",
            }}>
              <span>
                <span style={{ color, marginRight: "9px" }}>●</span>
                {label}
              </span>
              <strong>{value}</strong>
            </div>
          ))}
        </div>

        {/* SEVERITY CHART */}
        <div style={card}>
          <h3 style={{ marginTop: 0 }}>Defect Severity Distribution</h3>

          <p style={{
            color: "#94a3b8",
            fontSize: "13px",
            marginBottom: "28px",
          }}>
            Distribution of recorded defects by severity level.
          </p>

          <SeverityBar
            label="Low Severity"
            value={low}
            color="#22c55e"
          />

          <SeverityBar
            label="Medium Severity"
            value={medium}
            color="#f59e0b"
          />

          <SeverityBar
            label="High Severity"
            value={high}
            color="#ef4444"
          />

          <div style={{
            color: "#94a3b8",
            fontSize: "12px",
            borderTop: "1px solid #293b52",
            paddingTop: "15px",
          }}>
            Total classified defects: {severityTotal}
          </div>
        </div>
      </div>

      {/* DETAILED ANALYTICS */}
      <h2 style={{ fontSize: "19px", marginBottom: "15px" }}>
        Detailed Analytics
      </h2>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))",
        gap: "15px",
        marginBottom: "30px",
      }}>
        <StatCard
          title="Low Severity"
          value={low}
          color="#4ade80"
          subtitle="Low-level defects"
        />

        <StatCard
          title="Medium Severity"
          value={medium}
          color="#fbbf24"
          subtitle="Moderate defects"
        />

        <StatCard
          title="High Severity"
          value={high}
          color="#f87171"
          subtitle="High-level defects"
        />

        <StatCard
          title="Average Deviation"
          value={`${deviation.toFixed(2)} mm`}
          color="#38bdf8"
          subtitle="Average positional deviation"
        />

        <StatCard
          title="Most Defective Component"
          value={mostDefective}
          color="#c084fc"
          subtitle="Component with most recorded defects"
        />

        <StatCard
          title="Correction Cycles"
          value={correctionCycles}
          color="#fb923c"
          subtitle="Recorded correction cycles"
        />
      </div>

      {/* PERFORMANCE SUMMARY */}
      <div style={{
        ...card,
        borderColor: "#28634c",
        background: "#10251f",
      }}>
        <h2 style={{
          marginTop: 0,
          color: "#4ade80",
          fontSize: "19px",
        }}>
          Inspection Performance Overview
        </h2>

        <p style={{
          color: "#d1fae5",
          lineHeight: "1.8",
          fontSize: "14px",
        }}>
          The PCB-X analytics dashboard summarizes {total} recorded
          inspections, including {passed} passed inspections,
          {` ${review} `}review inspections and {` ${failed} `}failed
          inspections. A total of {defects} defects have been recorded.
          The severity distribution, average deviation, most defective
          component and correction cycles provide additional information
          about the inspection performance.
        </p>
      </div>

      <p style={{
        color: "#64748b",
        fontSize: "12px",
        marginTop: "22px",
      }}>
        PCB-X | Analytics powered by MongoDB inspection records
      </p>
    </div>
  );
}

export default Analytics;
