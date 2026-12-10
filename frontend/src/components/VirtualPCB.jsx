
import React, { useState } from "react";

function VirtualPCB({ onDefectChange, onCorrectionApplied }) {
  const [selectedComponent, setSelectedComponent] = useState(null);
  const [defectMode, setDefectMode] = useState(false);
  const [defectType, setDefectType] = useState(null);
  const [multipleDefects, setMultipleDefects] = useState(false);
  const [corrected, setCorrected] = useState(false);
  const [correctedComponents, setCorrectedComponents] = useState("");

  const components = [
    {
      id: "R5",
      type: "Resistor",
      x: 25,
      y: 20,
      width: 12,
      height: 6,
      angle_deg: 0,
      criticality: "LOW"
    },
    {
      id: "C7",
      type: "Capacitor",
      x: 55,
      y: 20,
      width: 12,
      height: 6,
      angle_deg: 0,
      criticality: "LOW"
    },
    {
      id: "C3",
      type: "Capacitor",
      x: 35,
      y: 45,
      width: 12,
      height: 6,
      angle_deg: 0,
      criticality: "LOW"
    },
    {
      id: "U1",
      type: "IC",
      x: 65,
      y: 45,
      width: 18,
      height: 12,
      angle_deg: 0,
      criticality: "HIGH"
    }
  ];

  const createSingleDefect = () => {
    setDefectMode(true);
    setMultipleDefects(false);
    setDefectType("Misplaced Component");
    setCorrected(false);
    setCorrectedComponents("");

    if (onDefectChange) {
      onDefectChange("single");
    }
  };

  const createMultipleDefects = () => {
    setDefectMode(true);
    setMultipleDefects(true);
    setDefectType("Multiple Component Defects");
    setCorrected(false);
    setCorrectedComponents("");

    if (onDefectChange) {
      onDefectChange("multiple");
    }
  };

  const resetDefects = () => {
    setDefectMode(false);
    setMultipleDefects(false);
    setDefectType(null);
    setSelectedComponent(null);
    setCorrected(false);
    setCorrectedComponents("");

    if (onDefectChange) {
      onDefectChange("none");
    }
  };

  const applyCorrection = () => {
    const componentsCorrected = multipleDefects
      ? "R5, C7, C3 and U1"
      : "R5";

    setCorrectedComponents(componentsCorrected);

    setDefectMode(false);
    setMultipleDefects(false);
    setDefectType(null);
    setCorrected(true);
    setSelectedComponent(null);

    if (onDefectChange) {
      onDefectChange("none");
    }

    if (onCorrectionApplied) {
      onCorrectionApplied();
    }
  };

  return (
    <div>
      <h2>Virtual PCB</h2>

      <button onClick={createSingleDefect}>
        Create Defect
      </button>

      <button
        onClick={createMultipleDefects}
        style={{ marginLeft: "10px" }}
      >
        Create Multiple Defects
      </button>

      <button
        onClick={resetDefects}
        style={{ marginLeft: "10px" }}
      >
        Reset Defect
      </button>

      {defectMode && (
        <button
          onClick={applyCorrection}
          style={{
            marginLeft: "10px",
            background: "#15803d",
            color: "white",
            padding: "10px 15px",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer"
          }}
        >
          Apply Correction
        </button>
      )}

      {defectMode && (
        <p style={{ color: "red", fontWeight: "bold" }}>
          ⚠️ Defect injected into the virtual PCB
        </p>
      )}

      {corrected && (
        <div
          style={{
            marginTop: "10px",
            padding: "12px",
            background: "#dcfce7",
            color: "#15803d",
            borderRadius: "8px",
            fontWeight: "bold"
          }}
        >
          ✓ Correction Applied Successfully!
          <p>
            {correctedComponents} restored to their reference positions.
          </p>
        </div>
      )}

      {defectType && (
        <div
          style={{
            border: "1px solid red",
            padding: "10px",
            marginTop: "10px",
            width: "300px"
          }}
        >
          <h3>Defect Information</h3>

          {multipleDefects ? (
            <>
              <p>R5: <strong>Misplaced – 3.2 mm</strong></p>
              <p>C7: <strong>Misplaced – 2.5 mm</strong></p>
              <p>C3: <strong>Misplaced – 1.8 mm</strong></p>
              <p>U1: <strong>Incorrect Orientation – 15°</strong></p>
              <p>Status: <strong>FAIL</strong></p>
            </>
          ) : (
            <>
              <p>Component: <strong>R5</strong></p>
              <p>Defect Type: <strong>{defectType}</strong></p>
              <p>Status: <strong>REVIEW</strong></p>
              <p>Position Deviation: <strong>3.2 mm</strong></p>
            </>
          )}
        </div>
      )}

      <svg
        width="800"
        height="560"
        viewBox="0 0 100 70"
        style={{
          border: "2px solid black",
          background: "#164f35"
        }}
      >
        {/* Coordinate grid */}
        {Array.from({ length: 11 }, (_, i) => (
          <line
            key={`v-${i}`}
            x1={i * 10}
            y1="0"
            x2={i * 10}
            y2="70"
            stroke="#ffffff"
            strokeOpacity="0.15"
          />
        ))}

        {Array.from({ length: 8 }, (_, i) => (
          <line
            key={`h-${i}`}
            x1="0"
            y1={i * 10}
            x2="100"
            y2={i * 10}
            stroke="#ffffff"
            strokeOpacity="0.15"
          />
        ))}

        {/* Copper traces */}
        <line
          x1="10"
          y1="20"
          x2="80"
          y2="20"
          stroke="#d18b35"
          strokeWidth="1"
        />

        <line
          x1="25"
          y1="20"
          x2="35"
          y2="45"
          stroke="#d18b35"
          strokeWidth="1"
        />

        <line
          x1="35"
          y1="45"
          x2="75"
          y2="50"
          stroke="#d18b35"
          strokeWidth="1"
        />

        {/* PCB components */}
        {components.map((component) => {
          const isDefective =
            defectMode &&
            (multipleDefects || component.id === "R5");

          const offsets = {
            R5: { x: 3.2, y: 2 },
            C7: { x: 2.5, y: 2 },
            C3: { x: 1.8, y: 1 },
            U1: { x: 0, y: 0 }
          };

          const offset = isDefective
            ? offsets[component.id]
            : { x: 0, y: 0 };

          const x = component.x + offset.x;
          const y = component.y + offset.y;

          const centerX = x + component.width / 2;
          const centerY = y + component.height / 2;

          const rotation =
            isDefective && component.id === "U1" ? 15 : 0;

          return (
            <g
              key={component.id}
              onClick={() => setSelectedComponent(component)}
              style={{ cursor: "pointer" }}
            >
              <rect
                x={x}
                y={y}
                width={component.width}
                height={component.height}
                fill={isDefective ? "#dc2626" : "#555"}
                stroke={isDefective ? "#ffcccc" : "#fff"}
                strokeWidth="0.5"
                transform={`rotate(${rotation} ${centerX} ${centerY})`}
              />

              <text
                x={centerX}
                y={centerY + 1}
                textAnchor="middle"
                fontSize="3"
                fill="white"
                transform={`rotate(${rotation} ${centerX} ${centerY})`}
              >
                {component.id}
              </text>
            </g>
          );
        })}

        {/* Corner pads */}
        <circle cx="5" cy="5" r="2" fill="#d18b35" />
        <circle cx="95" cy="5" r="2" fill="#d18b35" />
        <circle cx="5" cy="65" r="2" fill="#d18b35" />
        <circle cx="95" cy="65" r="2" fill="#d18b35" />
      </svg>

      {/* Selected component information */}
      {selectedComponent && (
        <div>
          <h3>Selected Component</h3>
          <p>ID: {selectedComponent.id}</p>
          <p>Type: {selectedComponent.type}</p>
          <p>X: {selectedComponent.x} mm</p>
          <p>Y: {selectedComponent.y} mm</p>
          <p>Angle: {selectedComponent.angle_deg}°</p>
          <p>Criticality: {selectedComponent.criticality}</p>
        </div>
      )}
    </div>
  );
}

export default VirtualPCB;
