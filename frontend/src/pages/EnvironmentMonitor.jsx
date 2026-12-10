import { useState } from "react";
import { Thermometer, Droplets, Activity } from "lucide-react";

function EnvironmentMonitor() {
  const [temperature, setTemperature] = useState(28);
  const [humidity, setHumidity] = useState(62);

  const checkStatus = () => {
    if (temperature <= 35 && humidity <= 75) {
      return "NORMAL";
    }

    return "WARNING";
  };

  const status = checkStatus();

  return (
    <div>
      <div className="card">

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "15px",
            marginBottom: "20px"
          }}
        >
          <div
            style={{
              width: "55px",
              height: "55px",
              borderRadius: "14px",
              background:
                "linear-gradient(135deg, #06b6d4, #2563eb)",
              color: "white",
              display: "flex",
              alignItems: "center",
              justifyContent: "center"
            }}
          >
            <Activity size={30} />
          </div>

          <div>
            <h2>Virtual Environment Monitor</h2>

            <p
              style={{
                color: "#6b7280",
                marginTop: "5px"
              }}
            >
              PCB environmental condition monitoring
            </p>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: "20px",
            flexWrap: "wrap",
            marginTop: "25px"
          }}
        >

          {/* Temperature */}
          <div
            style={{
              flex: "1",
              minWidth: "220px",
              padding: "20px",
              borderRadius: "14px",
              background: "#eff6ff",
              border: "1px solid #dbeafe"
            }}
          >
            <Thermometer size={28} />

            <h3 style={{ marginTop: "12px" }}>
              Temperature
            </h3>

            <p
              style={{
                fontSize: "30px",
                fontWeight: "bold",
                marginTop: "8px"
              }}
            >
              {temperature}°C
            </p>

            <button
              onClick={() =>
                setTemperature((value) => value + 1)
              }
              style={{ marginTop: "12px" }}
            >
              Increase
            </button>

            <button
              onClick={() =>
                setTemperature((value) =>
                  Math.max(0, value - 1)
                )
              }
              style={{
                marginTop: "12px",
                marginLeft: "8px"
              }}
            >
              Decrease
            </button>
          </div>

          {/* Humidity */}
          <div
            style={{
              flex: "1",
              minWidth: "220px",
              padding: "20px",
              borderRadius: "14px",
              background: "#f0fdf4",
              border: "1px solid #dcfce7"
            }}
          >
            <Droplets size={28} />

            <h3 style={{ marginTop: "12px" }}>
              Humidity
            </h3>

            <p
              style={{
                fontSize: "30px",
                fontWeight: "bold",
                marginTop: "8px"
              }}
            >
              {humidity}%
            </p>

            <button
              onClick={() =>
                setHumidity((value) =>
                  Math.min(100, value + 1)
                )
              }
              style={{ marginTop: "12px" }}
            >
              Increase
            </button>

            <button
              onClick={() =>
                setHumidity((value) =>
                  Math.max(0, value - 1)
                )
              }
              style={{
                marginTop: "12px",
                marginLeft: "8px"
              }}
            >
              Decrease
            </button>
          </div>

        </div>

        {/* Status */}
        <div
          style={{
            marginTop: "25px",
            padding: "18px",
            borderRadius: "12px",
            background:
              status === "NORMAL"
                ? "#dcfce7"
                : "#fee2e2",
            color:
              status === "NORMAL"
                ? "#15803d"
                : "#dc2626",
            display: "flex",
            alignItems: "center",
            gap: "10px",
            fontWeight: "bold"
          }}
        >
          <Activity size={22} />

          Environment Status: {status}
        </div>

      </div>
    </div>
  );
}

export default EnvironmentMonitor;