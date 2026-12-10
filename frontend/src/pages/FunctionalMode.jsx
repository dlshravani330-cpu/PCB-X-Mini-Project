
import { useState } from "react";
import {
  Zap,
  CheckCircle,
  XCircle,
  Lightbulb,
  Volume2,
  AlertTriangle,
  Activity,
  Cpu
} from "lucide-react";

function FunctionalMode() {
  const [testStarted, setTestStarted] = useState(false);
  const [testResult, setTestResult] = useState("");
  const [inspection, setInspection] = useState(null);
  const [error, setError] = useState("");

  // Warning buzzer sound
  const playBuzzer = () => {
    try {
      const AudioContext =
        window.AudioContext || window.webkitAudioContext;

      if (!AudioContext) return;

      const audio = new AudioContext();
      audio.resume();

      for (let i = 0; i < 3; i++) {
        const oscillator = audio.createOscillator();
        const gain = audio.createGain();

        oscillator.connect(gain);
        gain.connect(audio.destination);

        oscillator.type = "square";
        oscillator.frequency.value = 650;

        gain.gain.setValueAtTime(
          0.15,
          audio.currentTime + i * 0.4
        );

        gain.gain.setValueAtTime(
          0,
          audio.currentTime + i * 0.4 + 0.2
        );

        oscillator.start(audio.currentTime + i * 0.4);
        oscillator.stop(audio.currentTime + i * 0.4 + 0.2);
      }
    } catch (err) {
      console.log("Buzzer sound unavailable:", err);
    }
  };

  // Start functional test
  const startTest = async () => {
    setTestStarted(true);
    setTestResult("");
    setInspection(null);
    setError("");

    try {
      const response = await fetch(
        "http://localhost:8000/latest-inspection",
        {
          credentials: "include"
        }
      );

      if (!response.ok) {
        throw new Error("Unable to fetch latest inspection.");
      }

      const data = await response.json();
      const latestInspection = data.inspection;

      if (!latestInspection) {
        throw new Error(
          "No inspection record found. Please perform PCB inspection first."
        );
      }

      setInspection(latestInspection);

      const status = String(
        latestInspection.status || ""
      ).toUpperCase();

      const defects =
        latestInspection.defect_details ||
        latestInspection.defects ||
        [];

      const defectCount = Math.max(
        defects.length,
        Number(latestInspection.total_defects || 0),
        Number(latestInspection.defect_count || 0)
      );

      await new Promise(resolve =>
        setTimeout(resolve, 1500)
      );

      if (status === "PASS" && defectCount === 0) {
        setTestResult("PASS");
      } else {
        setTestResult("FAIL");
        playBuzzer();
      }

    } catch (err) {
      setError(err.message);
      setTestResult("ERROR");

    } finally {
      setTestStarted(false);
    }
  };

  const defects =
    inspection?.defect_details ||
    inspection?.defects ||
    [];

  const isPass = testResult === "PASS";
  const isFail = testResult === "FAIL";
  const hasResult = isPass || isFail;

  return (
    <div
      style={{
        padding: "10px",
        color: "#1e293b"
      }}
    >
      {/* Main Header */}
      <div
        style={{
          marginBottom: "25px",
          display: "flex",
          alignItems: "center",
          gap: "15px"
        }}
      >
        <div
          style={{
            width: "58px",
            height: "58px",
            borderRadius: "17px",
            background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "white",
            boxShadow: "0 8px 20px rgba(99,102,241,0.2)"
          }}
        >
          <Zap size={30} />
        </div>

        <div>
          <h2 style={{ margin: 0, fontSize: "25px" }}>
            Functional Mode
          </h2>

          <p
            style={{
              margin: "6px 0 0",
              color: "#64748b",
              fontSize: "14px"
            }}
          >
            PCB functional verification and hardware feedback
          </p>
        </div>
      </div>

      {/* Information Card */}
      <div
        style={{
          background: "white",
          padding: "22px",
          borderRadius: "18px",
          border: "1px solid #e2e8f0",
          boxShadow: "0 5px 18px rgba(15,23,42,0.04)",
          marginBottom: "22px"
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            marginBottom: "12px"
          }}
        >
          <Activity color="#6366f1" size={22} />
          <h3 style={{ margin: 0 }}>System Overview</h3>
        </div>

        <p
          style={{
            color: "#64748b",
            lineHeight: "1.7",
            margin: 0
          }}
        >
          Functional testing checks whether the PCB is ready
          for operation after visual inspection. The system
          evaluates the latest inspection result and provides
          virtual LED and buzzer feedback.
        </p>

        <div
          style={{
            marginTop: "18px",
            padding: "13px 15px",
            background: "#f8fafc",
            borderRadius: "12px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "10px"
          }}
        >
          <span style={{ color: "#64748b" }}>
            Latest PCB inspection status
          </span>

          <strong
            style={{
              color: isPass
                ? "#16a34a"
                : isFail
                ? "#dc2626"
                : "#64748b"
            }}
          >
            {isPass
              ? "PASS"
              : isFail
              ? "FAIL"
              : testResult === "ERROR"
              ? "UNKNOWN"
              : "Not Tested"}
          </strong>
        </div>
      </div>

      {/* Functional Test Card */}
      <div
        style={{
          background: "white",
          padding: "25px",
          borderRadius: "18px",
          border: "1px solid #e2e8f0",
          boxShadow: "0 5px 18px rgba(15,23,42,0.04)",
          marginBottom: "22px"
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            marginBottom: "12px"
          }}
        >
          <Cpu color="#6366f1" size={23} />
          <h3 style={{ margin: 0 }}>Functional Test</h3>
        </div>

        <p style={{ color: "#64748b", fontSize: "14px" }}>
          Start the test to verify the latest PCB inspection.
        </p>

        <button
          onClick={startTest}
          disabled={testStarted}
          style={{
            marginTop: "15px",
            padding: "14px 22px",
            border: "none",
            borderRadius: "12px",
            background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
            color: "white",
            fontSize: "15px",
            fontWeight: "600",
            display: "flex",
            alignItems: "center",
            gap: "10px",
            cursor: testStarted ? "not-allowed" : "pointer",
            opacity: testStarted ? 0.7 : 1,
            boxShadow: "0 6px 15px rgba(99,102,241,0.2)"
          }}
        >
          <Zap size={19} />

          {testStarted ? "Testing PCB..." : "Start Functional Test"}
        </button>

        {testStarted && (
          <p style={{ marginTop: "15px", color: "#6366f1" }}>
            <Activity size={16} /> Analyzing PCB inspection results...
          </p>
        )}

        {error && (
          <div
            style={{
              marginTop: "18px",
              padding: "15px",
              borderRadius: "12px",
              background: "#fef2f2",
              color: "#b91c1c"
            }}
          >
            <AlertTriangle size={20} />
            <p style={{ marginBottom: 0 }}>{error}</p>
          </div>
        )}
      </div>

      {/* PASS Result */}
      {isPass && (
        <div
          style={{
            background: "linear-gradient(135deg, #f0fdf4, #dcfce7)",
            border: "1px solid #86efac",
            padding: "22px",
            borderRadius: "18px",
            marginBottom: "22px",
            boxShadow: "0 8px 25px rgba(34,197,94,0.08)"
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              color: "#15803d"
            }}
          >
            <CheckCircle size={28} />
            <div>
              <h3 style={{ margin: 0 }}>
                Functional Test: PASS
              </h3>
              <p style={{ margin: "5px 0 0", fontSize: "14px" }}>
                PCB is ready for operation.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* FAIL Result */}
      {isFail && (
        <div
          style={{
            background: "linear-gradient(135deg, #fff1f2, #fee2e2)",
            border: "1px solid #fca5a5",
            padding: "22px",
            borderRadius: "18px",
            marginBottom: "22px"
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              color: "#b91c1c"
            }}
          >
            <XCircle size={28} />
            <div>
              <h3 style={{ margin: 0 }}>
                Functional Test: FAIL
              </h3>
              <p style={{ margin: "5px 0 0", fontSize: "14px" }}>
                PCB is not ready for operation. Defects detected.
              </p>
            </div>
          </div>

          {defects.length > 0 && (
            <div
              style={{
                marginTop: "18px",
                padding: "15px",
                background: "rgba(255,255,255,0.7)",
                borderRadius: "12px",
                color: "#991b1b"
              }}
            >
              <strong>Affected Components</strong>

              {defects.map((defect, index) => (
                <p key={index} style={{ margin: "9px 0 0" }}>
                  • {defect.component || defect.component_name || "Unknown Component"}
                  {" — "}
                  {defect.defect_type || "Defect detected"}
                </p>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Virtual Hardware Panel */}
      {hasResult && (
        <div
          style={{
            background: "white",
            padding: "25px",
            borderRadius: "18px",
            border: "1px solid #e2e8f0",
            boxShadow: "0 5px 18px rgba(15,23,42,0.04)"
          }}
        >
          <h3 style={{ margin: "0 0 8px" }}>
            Virtual Hardware Indicators
          </h3>

          <p
            style={{
              color: "#64748b",
              fontSize: "14px",
              marginBottom: "22px"
            }}
          >
            Live feedback based on the functional test result.
          </p>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))",
              gap: "16px"
            }}
          >
            {/* Glowing Green Bulb */}
            <div
              style={{
                padding: "25px 15px",
                borderRadius: "16px",
                background: isPass ? "#f0fdf4" : "#f8fafc",
                border: `1px solid ${isPass ? "#86efac" : "#e2e8f0"}`,
                textAlign: "center"
              }}
            >
              <div
                style={{
                  width: "90px",
                  height: "90px",
                  margin: "0 auto 15px",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  background: isPass
                    ? "radial-gradient(circle, #bbf7d0 0%, #4ade80 55%, #16a34a 100%)"
                    : "#e2e8f0",
                  boxShadow: isPass
                    ? "0 0 15px #4ade80, 0 0 35px rgba(34,197,94,0.65), 0 0 60px rgba(34,197,94,0.3)"
                    : "none",
                  transition: "all 0.3s ease"
                }}
              >
                <Lightbulb
                  size={45}
                  color={isPass ? "#ffffff" : "#94a3b8"}
                  fill={isPass ? "#ffffff" : "none"}
                  strokeWidth={1.8}
                  style={{
                    filter: isPass
                      ? "drop-shadow(0 0 8px white)"
                      : "none"
                  }}
                />
              </div>

              <h3
                style={{
                  margin: 0,
                  color: isPass ? "#15803d" : "#64748b"
                }}
              >
                Green LED
              </h3>

              <p
                style={{
                  margin: "8px 0 0",
                  fontWeight: "bold",
                  color: isPass ? "#16a34a" : "#64748b"
                }}
              >
                {isPass ? "ON - GLOWING" : "OFF"}
              </p>
            </div>

            {/* Buzzer Indicator */}
            <div
              style={{
                padding: "25px 15px",
                borderRadius: "16px",
                background: isFail ? "#fef2f2" : "#f8fafc",
                border: `1px solid ${isFail ? "#fca5a5" : "#e2e8f0"}`,
                textAlign: "center"
              }}
            >
              <div
                style={{
                  width: "90px",
                  height: "90px",
                  margin: "0 auto 15px",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  background: isFail
                    ? "radial-gradient(circle, #fecaca, #ef4444)"
                    : "#e2e8f0",
                  boxShadow: isFail
                    ? "0 0 20px rgba(239,68,68,0.4)"
                    : "none"
                }}
              >
                <Volume2
                  size={42}
                  color={isFail ? "#ffffff" : "#94a3b8"}
                />
              </div>

              <h3
                style={{
                  margin: 0,
                  color: isFail ? "#b91c1c" : "#64748b"
                }}
              >
                Buzzer
              </h3>

              <p
                style={{
                  margin: "8px 0 0",
                  fontWeight: "bold",
                  color: isFail ? "#dc2626" : "#64748b"
                }}
              >
                {isFail ? "ON - WARNING" : "OFF"}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default FunctionalMode;
