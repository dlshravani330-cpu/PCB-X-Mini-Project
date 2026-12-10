
import { useEffect, useState } from "react";

function Dashboard() {
  const [analytics, setAnalytics] = useState(null);
  const [inspections, setInspections] = useState([]);
  const [error, setError] = useState("");
  const [historyError, setHistoryError] = useState("");

  useEffect(() => {
    fetch("http://localhost:8000/analytics", {
      credentials: "include"
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to load analytics");
        }
        return response.json();
      })
      .then(setAnalytics)
      .catch(() => {
        setError("Could not load analytics. Check the backend.");
      });

    fetch("http://localhost:8000/inspections", {
      credentials: "include"
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to load history");
        }
        return response.json();
      })
      .then((data) => {
        const records = (data.inspections || []).filter(
          (record) => record.inspection_id
        );

        setInspections(records.reverse());
      })
      .catch(() => {
        setHistoryError("Could not load inspection history.");
      });
  }, []);

  const total = Number(analytics?.total_inspections || 0);
  const passed = Number(analytics?.pass_count || 0);
  const review = Number(analytics?.review_count || 0);
  const failed = Number(analytics?.fail_count || 0);
  const defects = Number(analytics?.defect_count || 0);

  const getPercentage = (value) =>
    total > 0 ? Math.round((value / total) * 100) : 0;

  const statusStyle = (status) => {
    const styles = {
      PASS: { background: "#dcfce7", color: "#15803d" },
      FAIL: { background: "#fee2e2", color: "#dc2626" },
      REVIEW: { background: "#fef3c7", color: "#b45309" }
    };

    return {
      display: "inline-block",
      padding: "6px 12px",
      borderRadius: "20px",
      fontSize: "12px",
      fontWeight: "700",
      background: (styles[status] || {}).background || "#f1f5f9",
      color: (styles[status] || {}).color || "#475569"
    };
  };

  const statCards = [
    {
      title: "Total Inspections",
      value: total,
      icon: "📋",
      color: "#6366f1",
      background: "#eef2ff",
      description: "All saved inspection records"
    },
    {
      title: "Passed Boards",
      value: passed,
      icon: "✓",
      color: "#16a34a",
      background: "#dcfce7",
      description: "Successfully inspected"
    },
    {
      title: "Review Required",
      value: review,
      icon: "◷",
      color: "#d97706",
      background: "#fef3c7",
      description: "Needs further attention"
    },
    {
      title: "Failed Boards",
      value: failed,
      icon: "✕",
      color: "#dc2626",
      background: "#fee2e2",
      description: "Defects identified"
    },
    {
      title: "Total Defects",
      value: defects,
      icon: "⚠",
      color: "#0891b2",
      background: "#cffafe",
      description: "Defects recorded"
    }
  ];

  const systemItems = [
    { name: "Camera System", detail: "Virtual camera ready", icon: "📷" },
    { name: "AI Inspection", detail: "Inspection module ready", icon: "🤖" },
    { name: "Random Forest Model", detail: "ML model ready", icon: "🧠" },
    { name: "PCB-X System", detail: "System active", icon: "⚡" }
  ];

  return (
    <div style={{
      minHeight: "100vh",
      background: "#f5f7fc",
      padding: "28px",
      color: "#1e293b",
      fontFamily: "Inter, Arial, sans-serif"
    }}>

      {/* Welcome section */}
      <div style={{
        background: "linear-gradient(120deg, #172554, #3730a3, #6366f1)",
        borderRadius: "20px",
        padding: "30px",
        color: "white",
        marginBottom: "28px",
        position: "relative",
        overflow: "hidden",
        boxShadow: "0 12px 30px rgba(49,46,129,0.18)"
      }}>
        <div style={{ position: "relative", zIndex: 1 }}>
          <div style={{
            fontSize: "12px",
            letterSpacing: "2px",
            color: "#c7d2fe",
            fontWeight: "700",
            marginBottom: "12px"
          }}>
            PCB-X INTELLIGENT INSPECTION PLATFORM
          </div>

          <h1 style={{
            fontSize: "30px",
            margin: "0 0 10px",
            fontWeight: "800"
          }}>
            Welcome to PCB-X 👋
          </h1>

          <p style={{
            color: "#e0e7ff",
            fontSize: "15px",
            margin: 0,
            lineHeight: 1.7
          }}>
            Your AI-powered PCB engineering and autonomous inspection
            dashboard.
          </p>

          <div style={{
            marginTop: "22px",
            display: "inline-flex",
            alignItems: "center",
            gap: "9px",
            background: "rgba(255,255,255,0.14)",
            padding: "9px 15px",
            borderRadius: "30px",
            fontSize: "13px"
          }}>
            <span style={{
              height: "9px",
              width: "9px",
              background: "#4ade80",
              borderRadius: "50%"
            }} />
            System Operational
          </div>
        </div>

        <div style={{
          position: "absolute",
          right: "35px",
          top: "15px",
          fontSize: "115px",
          opacity: 0.13
        }}>
          ◈
        </div>
      </div>

      {/* Statistics */}
      <div style={{ marginBottom: "28px" }}>
        <h2 style={{ fontSize: "21px", marginBottom: "5px" }}>
          Inspection Overview
        </h2>
        <p style={{ color: "#64748b", fontSize: "13px", marginTop: "5px" }}>
          Live statistics from your saved PCB inspection records.
        </p>

        {error && (
          <p style={{ color: "#dc2626", fontSize: "14px" }}>
            {error}
          </p>
        )}

        {!analytics && !error && (
          <p style={{ color: "#64748b" }}>Loading analytics...</p>
        )}

        {analytics && (
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
            gap: "17px",
            marginTop: "20px"
          }}>
            {statCards.map((card) => (
              <div
                key={card.title}
                style={{
                  background: "white",
                  borderRadius: "17px",
                  padding: "21px",
                  border: "1px solid #e9edf5",
                  boxShadow: "0 4px 15px rgba(15,23,42,0.04)",
                  transition: "transform 0.2s"
                }}
              >
                <div style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center"
                }}>
                  <span style={{
                    fontSize: "13px",
                    color: "#64748b",
                    fontWeight: "600"
                  }}>
                    {card.title}
                  </span>

                  <span style={{
                    width: "39px",
                    height: "39px",
                    borderRadius: "12px",
                    background: card.background,
                    color: card.color,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "21px",
                    fontWeight: "bold"
                  }}>
                    {card.icon}
                  </span>
                </div>

                <h2 style={{
                  fontSize: "32px",
                  margin: "17px 0 5px",
                  color: "#172554",
                  fontWeight: "800"
                }}>
                  {card.value}
                </h2>

                <p style={{
                  margin: 0,
                  fontSize: "11px",
                  color: "#94a3b8"
                }}>
                  {card.description}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Middle section */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
        gap: "20px",
        marginBottom: "28px"
      }}>

        {/* System status */}
        <div style={{
          background: "white",
          border: "1px solid #e9edf5",
          borderRadius: "18px",
          padding: "23px",
          boxShadow: "0 4px 15px rgba(15,23,42,0.04)"
        }}>
          <h2 style={{ fontSize: "19px", margin: "0 0 6px" }}>
            System Status
          </h2>
          <p style={{
            fontSize: "12px",
            color: "#94a3b8",
            marginBottom: "20px"
          }}>
            Current platform components
          </p>

          {systemItems.map((item) => (
            <div
              key={item.name}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "13px 0",
                borderBottom: "1px solid #f1f5f9"
              }}
            >
              <div style={{
                display: "flex",
                alignItems: "center",
                gap: "12px"
              }}>
                <div style={{
                  width: "37px",
                  height: "37px",
                  background: "#eef2ff",
                  borderRadius: "11px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "17px"
                }}>
                  {item.icon}
                </div>

                <div>
                  <div style={{
                    fontSize: "13px",
                    fontWeight: "700"
                  }}>
                    {item.name}
                  </div>
                  <div style={{
                    fontSize: "11px",
                    color: "#94a3b8",
                    marginTop: "3px"
                  }}>
                    {item.detail}
                  </div>
                </div>
              </div>

              <span style={{
                fontSize: "11px",
                fontWeight: "700",
                color: "#15803d",
                background: "#dcfce7",
                padding: "6px 9px",
                borderRadius: "20px"
              }}>
                READY
              </span>
            </div>
          ))}
        </div>

        {/* Inspection distribution */}
        <div style={{
          background: "white",
          border: "1px solid #e9edf5",
          borderRadius: "18px",
          padding: "23px",
          boxShadow: "0 4px 15px rgba(15,23,42,0.04)"
        }}>
          <h2 style={{ fontSize: "19px", margin: "0 0 6px" }}>
            Inspection Distribution
          </h2>

          <p style={{
            fontSize: "12px",
            color: "#94a3b8",
            marginBottom: "25px"
          }}>
            Overview of PCB inspection results
          </p>

          {[
            { label: "PASS", value: passed, color: "#22c55e" },
            { label: "REVIEW", value: review, color: "#f59e0b" },
            { label: "FAIL", value: failed, color: "#ef4444" }
          ].map((item) => (
            <div key={item.label} style={{ marginBottom: "24px" }}>
              <div style={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: "9px",
                fontSize: "13px"
              }}>
                <strong>{item.label}</strong>
                <span style={{ color: "#64748b" }}>
                  {item.value} ({getPercentage(item.value)}%)
                </span>
              </div>

              <div style={{
                height: "10px",
                background: "#f1f5f9",
                borderRadius: "20px",
                overflow: "hidden"
              }}>
                <div style={{
                  height: "100%",
                  width: `${getPercentage(item.value)}%`,
                  background: item.color,
                  borderRadius: "20px",
                  transition: "width 0.5s"
                }} />
              </div>
            </div>
          ))}

          <div style={{
            background: "#f8fafc",
            borderRadius: "12px",
            padding: "13px",
            marginTop: "8px",
            fontSize: "12px",
            color: "#64748b"
          }}>
            Total recorded inspections: <strong>{total}</strong>
          </div>
        </div>
      </div>

      {/* Inspection history */}
      <div style={{
        background: "white",
        borderRadius: "18px",
        border: "1px solid #e9edf5",
        padding: "23px",
        boxShadow: "0 4px 15px rgba(15,23,42,0.04)"
      }}>
        <div style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "10px",
          marginBottom: "5px"
        }}>
          <h2 style={{ fontSize: "19px", margin: 0 }}>
            Recent Inspection History
          </h2>

          <span style={{
            background: "#eef2ff",
            color: "#4f46e5",
            padding: "7px 12px",
            borderRadius: "20px",
            fontSize: "11px",
            fontWeight: "700"
          }}>
            MONGODB RECORDS
          </span>
        </div>

        <p style={{
          fontSize: "12px",
          color: "#94a3b8",
          marginBottom: "20px"
        }}>
          Previously saved PCB inspection records.
        </p>

        {historyError && (
          <p style={{ color: "#dc2626" }}>{historyError}</p>
        )}

        {!historyError && inspections.length === 0 && (
          <div style={{
            textAlign: "center",
            padding: "35px 10px",
            color: "#94a3b8",
            background: "#f8fafc",
            borderRadius: "12px"
          }}>
            <div style={{ fontSize: "30px" }}>📋</div>
            <p>No saved inspection records found.</p>
          </div>
        )}

        {inspections.length > 0 && (
          <div style={{ overflowX: "auto" }}>
            <table style={{
              width: "100%",
              minWidth: "650px",
              borderCollapse: "collapse",
              textAlign: "left"
            }}>
              <thead>
                <tr style={{
                  background: "#f8fafc",
                  color: "#64748b"
                }}>
                  {[
                    "Inspection ID",
                    "Component",
                    "Defect Type",
                    "Severity",
                    "Status"
                  ].map((heading) => (
                    <th key={heading} style={{
                      padding: "15px 12px",
                      fontSize: "11px",
                      letterSpacing: "0.5px",
                      borderBottom: "1px solid #e2e8f0"
                    }}>
                      {heading.toUpperCase()}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {inspections.map((record, index) => (
                  <tr
                    key={record.inspection_id || index}
                    style={{
                      borderBottom: "1px solid #f1f5f9"
                    }}
                  >
                    <td style={{
                      padding: "15px 12px",
                      fontSize: "12px",
                      fontWeight: "700",
                      color: "#4f46e5"
                    }}>
                      {record.inspection_id}
                    </td>

                    <td style={{
                      padding: "15px 12px",
                      fontSize: "13px"
                    }}>
                      {record.component || "-"}
                    </td>

                    <td style={{
                      padding: "15px 12px",
                      fontSize: "12px",
                      color: "#64748b"
                    }}>
                      {record.defect_type || "-"}
                    </td>

                    <td style={{
                      padding: "15px 12px",
                      fontSize: "12px",
                      fontWeight: "600"
                    }}>
                      {record.severity || "-"}
                    </td>

                    <td style={{ padding: "15px 12px" }}>
                      <span style={statusStyle(record.status)}>
                        {record.status || "UNKNOWN"}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <p style={{
        textAlign: "center",
        color: "#94a3b8",
        fontSize: "11px",
        marginTop: "25px"
      }}>
        PCB-X | AI-Powered PCB Engineering & Autonomous Inspection System
      </p>
    </div>
  );
}

export default Dashboard;
