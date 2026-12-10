
import React from "react";

function Reference() {
  const components = [
    { id: "R5", type: "Resistor", x: "25%", y: "20%", color: "#f59e0b" },
    { id: "C7", type: "Capacitor", x: "55%", y: "20%", color: "#38bdf8" },
    { id: "C3", type: "Capacitor", x: "35%", y: "45%", color: "#38bdf8" },
    { id: "U1", type: "Integrated Circuit", x: "65%", y: "45%", color: "#a78bfa" },
  ];

  const cardStyle = {
    background: "#111c2c",
    border: "1px solid #26364b",
    borderRadius: "14px",
    padding: "18px",
    color: "#e5edf7",
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "#081321",
      color: "#e5edf7",
      padding: "28px",
      fontFamily: "Arial, sans-serif",
      boxSizing: "border-box"
    }}>

      {/* HEADER */}
      <div style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "wrap",
        gap: "15px",
        marginBottom: "28px"
      }}>
        <div>
          <h1 style={{
            fontSize: "30px",
            margin: "0 0 8px",
            color: "#ffffff"
          }}>
            Reference PCB Layout
          </h1>

          <p style={{ color: "#94a3b8", margin: 0 }}>
            Standard component arrangement for PCB inspection and comparison
          </p>
        </div>

        <div style={{
          background: "#123b30",
          color: "#4ade80",
          padding: "10px 18px",
          borderRadius: "30px",
          fontWeight: "bold",
          fontSize: "13px"
        }}>
          ● REFERENCE READY
        </div>
      </div>

      {/* INFORMATION CARDS */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
        gap: "14px",
        marginBottom: "24px"
      }}>
        {[
          ["PCB NAME", "Demo PCB"],
          ["TOTAL COMPONENTS", "04"],
          ["REFERENCE TYPE", "Standard Layout"],
          ["STATUS", "Ready"],
        ].map(([label, value]) => (
          <div key={label} style={cardStyle}>
            <p style={{
              color: "#94a3b8",
              fontSize: "11px",
              letterSpacing: "1px",
              margin: "0 0 10px"
            }}>
              {label}
            </p>
            <h3 style={{ margin: 0, color: "#ffffff" }}>
              {value}
            </h3>
          </div>
        ))}
      </div>

      {/* PCB PREVIEW */}
      <div style={cardStyle}>
        <div style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "10px",
          marginBottom: "18px"
        }}>
          <div>
            <h2 style={{ margin: "0 0 6px", fontSize: "19px" }}>
              Reference Board Preview
            </h2>
            <p style={{
              margin: 0,
              color: "#94a3b8",
              fontSize: "13px"
            }}>
              Top view • Expected component positions
            </p>
          </div>

          <span style={{
            color: "#4ade80",
            fontSize: "12px",
            border: "1px solid #28634c",
            padding: "7px 12px",
            borderRadius: "7px"
          }}>
            STANDARD PCB
          </span>
        </div>

        <div style={{
          width: "100%",
          overflowX: "auto",
          borderRadius: "12px",
          background: "#080f19"
        }}>
          <svg
            viewBox="0 0 800 510"
            role="img"
            aria-label="Reference PCB board showing R5, C7, C3 and U1"
            style={{
              display: "block",
              width: "100%",
              minWidth: "340px",
              maxHeight: "550px"
            }}
          >
            <defs>
              <pattern
                id="pcbGrid"
                width="20"
                height="20"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M 20 0 L 0 0 0 20"
                  fill="none"
                  stroke="#ffffff"
                  strokeOpacity="0.07"
                  strokeWidth="1"
                />
              </pattern>

              <linearGradient id="boardColor" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#176044"/>
                <stop offset="100%" stopColor="#0b382b"/>
              </linearGradient>
            </defs>

            {/* BOARD */}
            <rect
              x="35" y="25" width="730" height="460"
              rx="18"
              fill="url(#boardColor)"
              stroke="#4ade80"
              strokeWidth="3"
            />

            <rect
              x="35" y="25" width="730" height="460"
              rx="18"
              fill="url(#pcbGrid)"
            />

            {/* MOUNTING HOLES */}
            {[
              [65, 55], [735, 55],
              [65, 455], [735, 455]
            ].map(([x, y], i) => (
              <g key={i}>
                <circle cx={x} cy={y} r="13" fill="#09131d" stroke="#a7f3d0" strokeWidth="2"/>
                <circle cx={x} cy={y} r="6" fill="#182536"/>
              </g>
            ))}

            {/* COPPER TRACKS */}
            <g
              fill="none"
              stroke="#eabf63"
              strokeWidth="5"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity="0.8"
            >
              <path d="M 220 145 H 430 V 145"/>
              <path d="M 220 145 V 275 H 290 V 340"/>
              <path d="M 430 145 V 275 H 520 V 340"/>
              <path d="M 290 340 H 520"/>
              <path d="M 220 145 H 140 V 230"/>
              <path d="M 520 340 H 650 V 260"/>
            </g>

            {/* TRACK PADS */}
            {[
              [220,145],[430,145],[290,340],[520,340],
              [140,230],[650,260]
            ].map(([x,y],i)=>(
              <circle key={i} cx={x} cy={y} r="7" fill="#facc75" stroke="#fff0bd" strokeWidth="2"/>
            ))}

            {/* R5 RESISTOR - REFERENCE POSITION 25%,20% */}
            <g transform="translate(220 145)">
              <rect x="-55" y="-32" width="110" height="64" rx="8"
                fill="#152437" stroke="#f59e0b" strokeWidth="3"/>
              <rect x="-25" y="-13" width="50" height="26" rx="3"
                fill="#d6a65c" stroke="#fff0c2" strokeWidth="2"/>
              <path d="M-17 0 l8 -8 8 16 8 -16 8 8"
                fill="none" stroke="#6b4321" strokeWidth="3"/>
              <text x="0" y="-42" textAnchor="middle" fill="#ffffff"
                fontSize="19" fontWeight="bold">R5</text>
              <text x="0" y="52" textAnchor="middle" fill="#fcd34d"
                fontSize="12">RESISTOR</text>
            </g>

            {/* C7 CAPACITOR - REFERENCE POSITION 55%,20% */}
            <g transform="translate(430 145)">
              <rect x="-48" y="-32" width="96" height="64" rx="9"
                fill="#152437" stroke="#38bdf8" strokeWidth="3"/>
              <rect x="-20" y="-20" width="40" height="40" rx="5"
                fill="#cbd5e1" stroke="#f8fafc" strokeWidth="2"/>
              <path d="M-13 0 H13" stroke="#475569" strokeWidth="3"/>
              <text x="0" y="-42" textAnchor="middle" fill="#ffffff"
                fontSize="19" fontWeight="bold">C7</text>
              <text x="0" y="52" textAnchor="middle" fill="#7dd3fc"
                fontSize="12">CAPACITOR</text>
            </g>

            {/* C3 CAPACITOR - REFERENCE POSITION 35%,45% */}
            <g transform="translate(290 340)">
              <rect x="-48" y="-32" width="96" height="64" rx="9"
                fill="#152437" stroke="#38bdf8" strokeWidth="3"/>
              <rect x="-20" y="-20" width="40" height="40" rx="5"
                fill="#cbd5e1" stroke="#f8fafc" strokeWidth="2"/>
              <path d="M-13 0 H13" stroke="#475569" strokeWidth="3"/>
              <text x="0" y="-42" textAnchor="middle" fill="#ffffff"
                fontSize="19" fontWeight="bold">C3</text>
              <text x="0" y="52" textAnchor="middle" fill="#7dd3fc"
                fontSize="12">CAPACITOR</text>
            </g>

            {/* U1 IC - REFERENCE POSITION 65%,45% */}
            <g transform="translate(520 340)">
              <rect x="-55" y="-42" width="110" height="84" rx="7"
                fill="#111827" stroke="#c4b5fd" strokeWidth="3"/>
              {Array.from({length:6},(_,i)=>(
                <g key={i}>
                  <rect x="-65" y={-28+i*11} width="10" height="5" fill="#d1d5db"/>
                  <rect x="55" y={-28+i*11} width="10" height="5" fill="#d1d5db"/>
                </g>
              ))}
              <circle cx="-40" cy="-28" r="5" fill="#c4b5fd"/>
              <text x="0" y="5" textAnchor="middle" fill="#ffffff"
                fontSize="23" fontWeight="bold">U1</text>
              <text x="0" y="-52" textAnchor="middle" fill="#ffffff"
                fontSize="19" fontWeight="bold">U1</text>
              <text x="0" y="60" textAnchor="middle" fill="#c4b5fd"
                fontSize="12">INTEGRATED CIRCUIT</text>
            </g>

            {/* BOARD TITLE */}
            <text x="400" y="440" textAnchor="middle"
              fill="#bbf7d0" fontSize="15" letterSpacing="3">
              PCB-X REFERENCE BOARD
            </text>
          </svg>
        </div>

        <p style={{
          color: "#94a3b8",
          fontSize: "12px",
          margin: "12px 0 0"
        }}>
          *Illustrative top-view representation of the configured reference
          component arrangement.
        </p>
      </div>

      {/* COMPONENT DETAILS */}
      <div style={{ marginTop: "25px" }}>
        <h2 style={{ fontSize: "20px", marginBottom: "15px" }}>
          Reference Component Details
        </h2>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))",
          gap: "14px"
        }}>
          {components.map((component) => (
            <div key={component.id} style={{
              ...cardStyle,
              borderLeft: `4px solid ${component.color}`
            }}>
              <h3 style={{
                color: component.color,
                margin: "0 0 8px"
              }}>
                {component.id}
              </h3>

              <p style={{ margin: "0 0 12px", fontSize: "14px" }}>
                {component.type}
              </p>

              <p style={{
                color: "#94a3b8",
                fontSize: "12px",
                margin: 0
              }}>
                Reference position: {component.x}, {component.y}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* PURPOSE */}
      <div style={{
        ...cardStyle,
        marginTop: "24px",
        borderColor: "#28704e"
      }}>
        <h3 style={{ color: "#4ade80", marginTop: 0 }}>
          Reference Layout Purpose
        </h3>

        <p style={{
          color: "#cbd5e1",
          lineHeight: "1.7",
          marginBottom: 0
        }}>
          This reference layout represents the expected arrangement of
          components on the PCB. It serves as the standard layout for
          evaluating component placement and orientation during PCB
          inspection. The inspection results can be used to identify
          deviations from the configured reference arrangement.
        </p>
      </div>

    </div>
  );
}

export default Reference;
