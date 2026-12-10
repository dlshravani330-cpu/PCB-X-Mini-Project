
import { useState } from "react";
import VirtualPCB from "../components/VirtualPCB";
import {
  Camera,
  ScanLine,
  CheckCircle,
  RotateCcw,
  AlertTriangle,
  Activity,
  Cpu,
  ShieldCheck,
  Clock,
  Database,
  Sparkles,
  Zap,
  Target,
  FileCheck,
  ChevronRight
} from "lucide-react";

const COMPONENT_DEFECTS = {
  R5: {
    component: "R5",
    defect_type: "Misplacement",
    deviation_mm: 3.2,
    angle_difference: 6,
    severity: "Medium",
    explanation: "R5 is misplaced by 3.2 mm compared with the reference PCB layout.",
    correction: "Reposition R5 according to the reference PCB layout."
  },
  C7: {
    component: "C7",
    defect_type: "Misplacement",
    deviation_mm: 2.5,
    angle_difference: 0,
    severity: "Low",
    explanation: "C7 is misplaced by 2.5 mm compared with the reference PCB layout.",
    correction: "Reposition C7 according to the reference PCB layout."
  },
  C3: {
    component: "C3",
    defect_type: "Misplacement",
    deviation_mm: 1.8,
    angle_difference: 0,
    severity: "Low",
    explanation: "C3 is misplaced by 1.8 mm compared with the reference PCB layout.",
    correction: "Reposition C3 according to the reference PCB layout."
  },
  U1: {
    component: "U1",
    defect_type: "Incorrect Orientation",
    deviation_mm: 0,
    angle_difference: 15,
    severity: "High",
    explanation: "U1 has an incorrect orientation of 15 degrees.",
    correction: "Rotate U1 to match the reference PCB orientation."
  }
};

const styles = {
  page: {
    padding: "8px",
    color: "#1e293b",
    width: "100%",
    boxSizing: "border-box"
  },
  card: {
    background: "#ffffff",
    border: "1px solid #e8eaf3",
    borderRadius: "20px",
    padding: "22px",
    boxShadow: "0 5px 24px rgba(30,41,59,0.045)",
    boxSizing: "border-box",
    minWidth: 0
  },
  muted: {
    color: "#7b8499",
    fontSize: "13px",
    lineHeight: "1.6"
  },
  sectionTitle: {
    fontSize: "17px",
    fontWeight: "750",
    color: "#202b45",
    margin: 0
  }
};

function Inspection() {
  const [scanning, setScanning] = useState(false);
  const [result, setResult] = useState("");
  const [saved, setSaved] = useState(false);
  const [saveError, setSaveError] = useState("");
  const [inspectionDetails, setInspectionDetails] = useState(null);
  const [activeDefects, setActiveDefects] = useState([]);
  const [scanProgress, setScanProgress] = useState(0);
  const [timeline, setTimeline] = useState([]);
  const [correctionApplied, setCorrectionApplied] = useState(false);
  const [correctedComponent, setCorrectedComponent] = useState("All Components");

  const defectDetected = activeDefects.length > 0;

  const handleDefectChange = (mode) => {
    let newDefects = [];

    if (mode === "single") {
      newDefects = [COMPONENT_DEFECTS.R5];
    }

    if (mode === "multiple") {
      newDefects = [
        COMPONENT_DEFECTS.R5,
        COMPONENT_DEFECTS.C7,
        COMPONENT_DEFECTS.C3,
        COMPONENT_DEFECTS.U1
      ];
    }

    if (mode === "none") {
      newDefects = [];
    }

    if (newDefects.length > 0) {
      setCorrectionApplied(false);

      setCorrectedComponent(
        newDefects.map((defect) => defect.component).join(", ")
      );
    }

    setActiveDefects(newDefects);
    setResult("");
    setSaved(false);
    setSaveError("");
    setInspectionDetails(null);
  };

  const handleCorrectionApplied = () => {
    setCorrectionApplied(true);
    setActiveDefects([]);
    setResult("");
    setSaved(false);
    setSaveError("");
    setInspectionDetails(null);
  };

  const startRescan = () => {
    if (scanning) return;

    setScanning(true);
    setResult("");
    setSaved(false);
    setSaveError("");
    setInspectionDetails(null);
    setScanProgress(0);

    const defectsForScan = [...activeDefects];
    const isReinspection = correctionApplied;

    setTimeline([
      ...(isReinspection
        ? [{
            message: "Correction Applied",
            detail: `Virtual correction completed for ${correctedComponent}.`,
            status: "completed"
          }]
        : []),
      {
        message: "Inspection Started",
        detail: isReinspection
          ? "Re-inspection started after virtual correction."
          : "Initial PCB scanning initiated.",
        status: "completed"
      },
      {
        message: "Reference Comparison",
        detail: "Comparing PCB components with the reference layout.",
        status: "completed"
      }
    ]);

    const progressInterval = setInterval(() => {
      setScanProgress((previous) => Math.min(previous + 5, 100));
    }, 100);

    setTimeout(async () => {
      clearInterval(progressInterval);
      setScanProgress(100);
      setScanning(false);

      const inspectionResult =
        defectsForScan.length > 0 ? "FAIL" : "PASS";

      setResult(inspectionResult);

      const maxSeverity = defectsForScan.some(
        (defect) => defect.severity === "High"
      )
        ? "High"
        : defectsForScan.some(
            (defect) => defect.severity === "Medium"
          )
          ? "Medium"
          : "Low";

      const inspectionData = {
        inspection_id: `TEST-${Date.now()}`,

        component: defectsForScan.length > 0
          ? defectsForScan.map((defect) => defect.component).join(", ")
          : "All Components",

        defect_type: defectsForScan.length > 1
          ? "Multiple Defects"
          : defectsForScan.length === 1
            ? defectsForScan[0].defect_type
            : "None",

        deviation_mm: defectsForScan.length > 0
          ? Math.max(...defectsForScan.map((defect) => defect.deviation_mm))
          : 0,

        angle_difference: defectsForScan.length > 0
          ? Math.max(...defectsForScan.map((defect) => defect.angle_difference))
          : 0,

        severity: maxSeverity,

        status: inspectionResult,

        explanation: defectsForScan.length > 0
          ? defectsForScan.map((defect) => defect.explanation).join(" ")
          : "All PCB components are in their expected positions. No defects detected.",

        correction: defectsForScan.length > 0
          ? defectsForScan.map((defect) => defect.correction).join(" ")
          : "No correction required.",

        defect_details: defectsForScan,

        inspection_type: isReinspection
          ? "Re-inspection"
          : "Initial Inspection",

        is_simulated: true
      };

      setInspectionDetails(inspectionData);

      setTimeline((previous) => [
        ...previous,
        {
          message: "Defect Detection",
          detail: defectsForScan.length > 0
            ? `${defectsForScan.length} defect(s) detected: ${defectsForScan.map((defect) => defect.component).join(", ")}.`
            : "No defects detected.",
          status: "completed"
        },
        {
          message: "Inspection Completed",
          detail: `Final result: ${inspectionResult}`,
          status: "completed"
        }
      ]);

      try {
        const response = await fetch(
          "http://localhost:8000/save-inspection",
          {
            method: "POST",
            credentials: "include",
            headers: {
              "Content-Type": "application/json"
            },
            body: JSON.stringify(inspectionData)
          }
        );

        if (!response.ok) {
          throw new Error("Failed to save inspection.");
        }

        setSaved(true);
        setCorrectionApplied(false);

      } catch (error) {
        console.error("Inspection save error:", error);

        setSaveError(
          "Could not save the inspection. Check that the backend is running and you are logged in."
        );
      }
    }, 2000);
  };

  const isPass = result === "PASS";
  const isFail = result === "FAIL";

  const iconBox = (background, color, icon) => (
    <div style={{
      width: "42px",
      height: "42px",
      borderRadius: "13px",
      background,
      color,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      flexShrink: 0
    }}>
      {icon}
    </div>
  );

  const statCard = (label, value, description, icon, background, color) => (
    <div style={{
      ...styles.card,
      padding: "17px",
      display: "flex",
      gap: "13px",
      alignItems: "center"
    }}>
      {iconBox(background, color, icon)}
      <div style={{ minWidth: 0 }}>
        <p style={{ ...styles.muted, margin: 0 }}>{label}</p>
        <h3 style={{
          fontSize: "23px",
          fontWeight: "800",
          margin: "3px 0",
          color: "#202b45"
        }}>
          {value}
        </h3>
        <p style={{ ...styles.muted, margin: 0, fontSize: "11px" }}>
          {description}
        </p>
      </div>
    </div>
  );

  return (
    <div style={styles.page}>

      {/* HERO SECTION */}
      <div style={{
        background: "linear-gradient(120deg, #252d63 0%, #4549a5 55%, #7066d8 100%)",
        borderRadius: "23px",
        padding: "27px",
        color: "white",
        marginBottom: "22px",
        position: "relative",
        overflow: "hidden",
        boxShadow: "0 12px 30px rgba(69,73,165,0.19)"
      }}>
        <div style={{
          position: "absolute",
          width: "210px",
          height: "210px",
          borderRadius: "50%",
          background: "rgba(255,255,255,0.06)",
          right: "-45px",
          top: "-90px"
        }} />

        <div style={{
          position: "absolute",
          width: "130px",
          height: "130px",
          borderRadius: "50%",
          background: "rgba(255,255,255,0.05)",
          right: "100px",
          bottom: "-95px"
        }} />

        <div style={{
          position: "relative",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "20px"
        }}>
          <div style={{ maxWidth: "540px" }}>
            <div style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "7px",
              padding: "7px 11px",
              borderRadius: "30px",
              background: "rgba(255,255,255,0.13)",
              fontSize: "11px",
              fontWeight: "700",
              letterSpacing: "1px",
              marginBottom: "15px"
            }}>
              <Sparkles size={14} />
              PCB-X INTELLIGENT INSPECTION
            </div>

            <h1 style={{
              fontSize: "clamp(25px, 4vw, 34px)",
              fontWeight: "800",
              margin: "0 0 10px",
              letterSpacing: "-0.7px"
            }}>
              PCB Inspection Center
            </h1>

            <p style={{
              color: "#e0e7ff",
              fontSize: "14px",
              lineHeight: "1.7",
              margin: 0
            }}>
              Intelligent component verification, defect detection
              and automated inspection tracking in one workspace.
            </p>
          </div>

          <div style={{
            width: "90px",
            height: "90px",
            borderRadius: "23px",
            background: "rgba(255,255,255,0.13)",
            border: "1px solid rgba(255,255,255,0.2)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0
          }}>
            <ScanLine size={48} />
          </div>
        </div>

        <div style={{
          position: "relative",
          display: "flex",
          gap: "20px",
          flexWrap: "wrap",
          marginTop: "25px",
          paddingTop: "18px",
          borderTop: "1px solid rgba(255,255,255,0.17)"
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "12px" }}>
            <Activity size={16} />
            Virtual Inspection
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "12px" }}>
            <Target size={16} />
            Reference Comparison
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "12px" }}>
            <ShieldCheck size={16} />
            AI Defect Analysis
          </div>
        </div>
      </div>

      {/* SUMMARY CARDS */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(175px, 1fr))",
        gap: "13px",
        marginBottom: "22px"
      }}>
        {statCard(
          "Inspection Status",
          isPass ? "PASS" : isFail ? "FAIL" : scanning ? "ACTIVE" : "READY",
          "Current inspection state",
          <ShieldCheck size={21} />,
          isPass ? "#dcfce7" : isFail ? "#fee2e2" : "#eef2ff",
          isPass ? "#15803d" : isFail ? "#dc2626" : "#4f46e5"
        )}

        {statCard(
          "Selected Defects",
          activeDefects.length,
          "Components selected for scanning",
          <AlertTriangle size={21} />,
          "#fff7ed",
          "#ea580c"
        )}

        {statCard(
          "Inspection Type",
          correctionApplied ? "RE-SCAN" : "INITIAL",
          "Current inspection cycle",
          <RotateCcw size={21} />,
          "#f3e8ff",
          "#9333ea"
        )}

        {statCard(
          "Save Status",
          saved ? "SAVED" : inspectionDetails ? "PENDING" : "WAITING",
          "Inspection database status",
          <Database size={21} />,
          saved ? "#dcfce7" : "#eff6ff",
          saved ? "#15803d" : "#2563eb"
        )}
      </div>

      {/* VIRTUAL PCB WORKSPACE */}
      <div style={{
        ...styles.card,
        marginBottom: "22px",
        padding: "20px"
      }}>
        <div style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: "12px",
          marginBottom: "18px"
        }}>
          <div style={{ display: "flex", gap: "11px", alignItems: "center" }}>
            {iconBox("#eef2ff", "#4f46e5", <Cpu size={22} />)}
            <div>
              <h3 style={styles.sectionTitle}>Virtual PCB Workspace</h3>
              <p style={{ ...styles.muted, margin: "4px 0 0" }}>
                Select components and simulate PCB defects
              </p>
            </div>
          </div>

          <span style={{
            padding: "7px 12px",
            borderRadius: "30px",
            background: "#eef2ff",
            color: "#4f46e5",
            fontSize: "11px",
            fontWeight: "700"
          }}>
            LIVE SIMULATION
          </span>
        </div>

        <div style={{
          borderRadius: "15px",
          background: "#f8faff",
          border: "1px solid #e8ecf8",
          padding: "10px"
        }}>
          <VirtualPCB
            onDefectChange={handleDefectChange}
            onCorrectionApplied={handleCorrectionApplied}
          />
        </div>
      </div>

      {/* INSPECTION CONTROL */}
      <div style={{
        ...styles.card,
        marginBottom: "22px"
      }}>
        <div style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "12px",
          marginBottom: "20px"
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: "11px" }}>
            {iconBox("#e0e7ff", "#4338ca", <ScanLine size={22} />)}
            <div>
              <h3 style={styles.sectionTitle}>Inspection Controls</h3>
              <p style={{ ...styles.muted, margin: "4px 0 0" }}>
                Configure and run the inspection process
              </p>
            </div>
          </div>

          <span style={{
            padding: "7px 12px",
            borderRadius: "30px",
            fontSize: "11px",
            fontWeight: "700",
            background: correctionApplied ? "#f3e8ff" : "#eef2ff",
            color: correctionApplied ? "#9333ea" : "#4f46e5"
          }}>
            {correctionApplied ? "RE-INSPECTION MODE" : "INITIAL MODE"}
          </span>
        </div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))",
          gap: "13px",
          marginBottom: "20px"
        }}>
          <div style={{
            padding: "15px",
            borderRadius: "13px",
            background: "#f8fafc",
            border: "1px solid #e8edf5"
          }}>
            <p style={{ ...styles.muted, margin: 0 }}>Inspection Type</p>
            <strong style={{ display: "block", marginTop: "7px", fontSize: "14px" }}>
              {correctionApplied ? "Re-inspection" : "Initial Inspection"}
            </strong>
          </div>

          <div style={{
            padding: "15px",
            borderRadius: "13px",
            background: defectDetected ? "#fff7ed" : "#f0fdf4",
            border: `1px solid ${defectDetected ? "#fed7aa" : "#bbf7d0"}`
          }}>
            <p style={{ ...styles.muted, margin: 0 }}>Selected Components</p>
            <strong style={{
              display: "block",
              marginTop: "7px",
              fontSize: "14px",
              color: defectDetected ? "#c2410c" : "#15803d"
            }}>
              {defectDetected
                ? activeDefects.map((defect) => defect.component).join(", ")
                : "No defects"}
            </strong>
          </div>
        </div>

        <button
          onClick={startRescan}
          disabled={scanning}
          style={{
            width: "100%",
            maxWidth: "310px",
            minHeight: "49px",
            padding: "13px 20px",
            border: "none",
            borderRadius: "12px",
            background: scanning
              ? "#94a3b8"
              : "linear-gradient(135deg, #4f46e5, #7c3aed)",
            color: "white",
            fontWeight: "700",
            fontSize: "14px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "10px",
            cursor: scanning ? "not-allowed" : "pointer",
            boxShadow: scanning ? "none" : "0 6px 16px rgba(79,70,229,0.22)"
          }}
        >
          {scanning ? (
            <>
              <Camera size={19} />
              Scanning PCB...
            </>
          ) : (
            <>
              <RotateCcw size={19} />
              {correctionApplied ? "Start Re-inspection" : "Start Inspection"}
              <ChevronRight size={18} />
            </>
          )}
        </button>

        {/* SCAN PROGRESS */}
        {scanning && (
          <div style={{
            marginTop: "23px",
            padding: "20px",
            borderRadius: "15px",
            background: "#f0f5ff",
            border: "1px solid #dbeafe"
          }}>
            <div style={{
              display: "flex",
              justifyContent: "space-between",
              gap: "10px",
              alignItems: "center"
            }}>
              <div style={{ display: "flex", gap: "9px", alignItems: "center" }}>
                <Activity color="#4f46e5" size={20} />
                <strong style={{ color: "#3730a3" }}>
                  PCB Inspection in Progress
                </strong>
              </div>

              <strong style={{ color: "#4f46e5" }}>
                {scanProgress}%
              </strong>
            </div>

            <p style={{
              ...styles.muted,
              margin: "12px 0"
            }}>
              Scanning components and comparing positions with the reference layout...
            </p>

            <div style={{
              width: "100%",
              height: "10px",
              background: "#dbeafe",
              borderRadius: "20px",
              overflow: "hidden"
            }}>
              <div style={{
                width: `${scanProgress}%`,
                height: "100%",
                background: "linear-gradient(90deg, #4f46e5, #8b5cf6)",
                borderRadius: "20px",
                transition: "width 0.1s linear"
              }} />
            </div>

            <div style={{
              display: "flex",
              justifyContent: "space-between",
              marginTop: "10px",
              fontSize: "11px",
              color: "#64748b"
            }}>
              <span>Reference comparison</span>
              <span>Defect verification</span>
              <span>Final result</span>
            </div>
          </div>
        )}
      </div>

      {/* RESULT SECTION */}
      {(isPass || isFail) && (
        <div style={{
          ...styles.card,
          marginBottom: "22px",
          padding: "23px",
          border: `1px solid ${isPass ? "#bbf7d0" : "#fecaca"}`,
          background: isPass
            ? "linear-gradient(135deg, #f0fdf4, #ffffff)"
            : "linear-gradient(135deg, #fff1f2, #ffffff)"
        }}>
          <div style={{
            display: "flex",
            alignItems: "center",
            gap: "15px"
          }}>
            <div style={{
              width: "58px",
              height: "58px",
              borderRadius: "17px",
              background: isPass ? "#dcfce7" : "#fee2e2",
              color: isPass ? "#16a34a" : "#dc2626",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0
            }}>
              {isPass
                ? <CheckCircle size={32} />
                : <AlertTriangle size={32} />}
            </div>

            <div>
              <p style={{
                fontSize: "11px",
                fontWeight: "800",
                letterSpacing: "1px",
                color: isPass ? "#15803d" : "#b91c1c",
                margin: "0 0 5px"
              }}>
                FINAL INSPECTION RESULT
              </p>

              <h2 style={{
                fontSize: "25px",
                margin: 0,
                color: isPass ? "#15803d" : "#b91c1c"
              }}>
                {isPass ? "PCB Inspection Passed" : "PCB Inspection Failed"}
              </h2>

              <p style={{
                margin: "7px 0 0",
                fontSize: "13px",
                color: "#64748b"
              }}>
                {isPass
                  ? "All simulated components are in their expected positions."
                  : "Defects detected. Component correction is required."}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* EVENT TIMELINE */}
      {timeline.length > 0 && (
        <div style={{
          ...styles.card,
          marginBottom: "22px"
        }}>
          <div style={{
            display: "flex",
            gap: "11px",
            alignItems: "center",
            marginBottom: "20px"
          }}>
            {iconBox("#f3e8ff", "#9333ea", <Clock size={21} />)}
            <div>
              <h3 style={styles.sectionTitle}>Inspection Event Timeline</h3>
              <p
          style={{ ...styles.muted, margin: "4px 0 0" }}>
                Step-by-step inspection activity
              </p>
            </div>
          </div>

          <div style={{ position: "relative" }}>
            {timeline.map((event, index) => (
              <div
                key={index}
                style={{
                  display: "flex",
                  gap: "14px",
                  marginBottom: index === timeline.length - 1 ? 0 : "17px"
                }}
              >
                <div style={{
                  width: "34px",
                  height: "34px",
                  borderRadius: "50%",
                  background: "#eef2ff",
                  color: "#4f46e5",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontWeight: "800",
                  fontSize: "12px",
                  flexShrink: 0
                }}>
                  {index + 1}
                </div>

                <div style={{
                  flex: 1,
                  padding: "13px 15px",
                  borderRadius: "12px",
                  background: "#f8fafc",
                  border: "1px solid #edf0f6"
                }}>
                  <div style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    flexWrap: "wrap",
                    gap: "8px"
                  }}>
                    <strong style={{ fontSize: "13px" }}>
                      {event.message}
                    </strong>

                    <span style={{
                      padding: "4px 8px",
                      borderRadius: "20px",
                      background: "#dcfce7",
                      color: "#15803d",
                      fontSize: "10px",
                      fontWeight: "700"
                    }}>
                      COMPLETED
                    </span>
                  </div>

                  <p style={{
                    ...styles.muted,
                    margin: "7px 0 0"
                  }}>
                    {event.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* INSPECTION DETAILS */}
      {inspectionDetails && (
        <div style={{
          ...styles.card,
          marginBottom: "22px"
        }}>
          <div style={{
            display: "flex",
            alignItems: "center",
            gap: "11px",
            marginBottom: "20px"
          }}>
            {iconBox("#e0e7ff", "#4338ca", <FileCheck size={21} />)}
            <div>
              <h3 style={styles.sectionTitle}>Inspection Report Details</h3>
              <p style={{ ...styles.muted, margin: "4px 0 0" }}>
                Detailed results from the latest scan
              </p>
            </div>
          </div>

          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
            gap: "12px"
          }}>
            {[
              ["Inspection ID", inspectionDetails.inspection_id],
              ["Status", inspectionDetails.status],
              ["Components", inspectionDetails.component],
              ["Defect Type", inspectionDetails.defect_type],
              ["Deviation", `${inspectionDetails.deviation_mm} mm`],
              ["Angle Difference", `${inspectionDetails.angle_difference}°`],
              ["Severity", inspectionDetails.severity],
              ["Inspection Type", inspectionDetails.inspection_type]
            ].map(([label, value]) => (
              <div key={label} style={{
                background: "#f8fafc",
                padding: "14px",
                borderRadius: "12px",
                border: "1px solid #edf0f6",
                minWidth: 0
              }}>
                <p style={{
                  ...styles.muted,
                  margin: 0,
                  fontSize: "11px"
                }}>
                  {label}
                </p>
                <strong style={{
                  display: "block",
                  marginTop: "7px",
                  fontSize: "13px",
                  overflowWrap: "anywhere",
                  color: label === "Status"
                    ? inspectionDetails.status === "PASS" ? "#15803d" : "#dc2626"
                    : "#26334e"
                }}>
                  {value}
                </strong>
              </div>
            ))}
          </div>

          {/* COMPONENT DEFECT TABLE */}
          {inspectionDetails.defect_details.length > 0 && (
            <div style={{ marginTop: "23px" }}>
              <h4 style={{ margin: "0 0 13px", color: "#26334e" }}>
                Detected Component Defects
              </h4>

              <div style={{
                overflowX: "auto",
                border: "1px solid #e8eaf3",
                borderRadius: "12px"
              }}>
                <table style={{
                  width: "100%",
                  borderCollapse: "collapse",
                  minWidth: "470px",
                  fontSize: "12px"
                }}>
                  <thead>
                    <tr style={{ background: "#f8fafc", textAlign: "left" }}>
                      {["Component", "Defect Type", "Deviation", "Angle", "Severity"].map((heading) => (
                        <th key={heading} style={{
                          padding: "13px 12px",
                          color: "#64748b",
                          fontWeight: "700"
                        }}>
                          {heading}
                        </th>
                      ))}
                    </tr>
                  </thead>

                  <tbody>
                    {inspectionDetails.defect_details.map((defect, index) => (
                      <tr key={index} style={{
                        borderTop: "1px solid #edf0f6"
                      }}>
                        <td style={{ padding: "13px 12px", fontWeight: "800" }}>
                          {defect.component}
                        </td>
                        <td style={{ padding: "13px 12px" }}>
                          {defect.defect_type}
                        </td>
                        <td style={{ padding: "13px 12px" }}>
                          {defect.deviation_mm} mm
                        </td>
                        <td style={{ padding: "13px 12px" }}>
                          {defect.angle_difference}°
                        </td>
                        <td style={{ padding: "13px 12px" }}>
                          <span style={{
                            padding: "5px 8px",
                            borderRadius: "20px",
                            background: defect.severity === "High"
                              ? "#fee2e2"
                              : defect.severity === "Medium"
                                ? "#ffedd5"
                                : "#dcfce7",
                            color: defect.severity === "High"
                              ? "#b91c1c"
                              : defect.severity === "Medium"
                              
                                ? "#c2410c"
                                : "#15803d",
                            fontWeight: "700"
                          }}>
                            {defect.severity}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* AI EXPLANATION */}
          <div style={{
            marginTop: "22px",
            padding: "17px",
            background: "#f5f3ff",
            border: "1px solid #e9d5ff",
            borderRadius: "13px"
          }}>
            <div style={{
              display: "flex",
              alignItems: "center",
              gap: "9px",
              color: "#6d28d9",
              marginBottom: "9px"
            }}>
              <Sparkles size={19} />
              <strong>AI Inspection Explanation</strong>
            </div>

            <p style={{
              margin: 0,
              fontSize: "13px",
              lineHeight: "1.7",
              color: "#514477"
            }}>
              {inspectionDetails.explanation}
            </p>
          </div>

          {/* SUGGESTED CORRECTION */}
          <div style={{
            marginTop: "14px",
            padding: "17px",
            background: "#eff6ff",
            border: "1px solid #bfdbfe",
            borderRadius: "13px"
          }}>
            <div style={{
              display: "flex",
              alignItems: "center",
              gap: "9px",
              color: "#1d4ed8",
              marginBottom: "9px"
            }}>
              <Zap size={19} />
              <strong>Suggested Correction</strong>
            </div>

            <p style={{
              margin: 0,
              fontSize: "13px",
              lineHeight: "1.7",
              color: "#334e7d"
            }}>
              {inspectionDetails.correction}
            </p>
          </div>
        </div>
      )}

      {/* DATABASE SAVE STATUS */}
      {saved && (
        <div style={{
          ...styles.card,
          padding: "17px",
          display: "flex",
          gap: "12px",
          alignItems: "center",
          background: "#f0fdf4",
          borderColor: "#bbf7d0",
          marginBottom: "15px"
        }}>
          <Database size={24} color="#16a34a" />
          <div>
            <strong style={{ color: "#15803d", fontSize: "14px" }}>
              Inspection Successfully Saved
            </strong>
            <p style={{
              color: "#4b7b5c",
              margin: "4px 0 0",
              fontSize: "12px"
            }}>
              The inspection record has been stored in MongoDB.
            </p>
          </div>
          <CheckCircle size={22} color="#16a34a" />
        </div>
      )}

      {saveError && (
        <div style={{
          ...styles.card,
          padding: "17px",
          background: "#fef2f2",
          borderColor: "#fecaca",
          color: "#b91c1c",
          display: "flex",
          alignItems: "center",
          gap: "10px"
        }}>
          <AlertTriangle size={21} />
          <p style={{ margin: 0, fontSize: "13px" }}>
            {saveError}
          </p>
        </div>
      )}

    </div>
  );
}

export default Inspection;
