
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  LockKeyhole,
  CheckCircle,
  XCircle,
  Lock,
  Unlock
} from "lucide-react";

function DigitalLock({ isUnlocked, onUnlock, onLock }) {
  const [pin, setPin] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const correctPin = "1234";

  const checkPin = () => {
    if (pin === correctPin) {
      onUnlock();
      setPin("");
      setMessage("");
      navigate("/dashboard");
    } else {
      setMessage("Access Denied! Incorrect PIN.");
      setPin("");
    }
  };

  const handleLock = () => {
    onLock();
    setMessage("PCB-X system locked successfully.");
  };

  return (
    <div style={{ maxWidth: "600px" }}>
      <div className="card">

        <div style={{
          display: "flex",
          alignItems: "center",
          gap: "15px",
          marginBottom: "15px"
        }}>
          <div style={{
            width: "55px",
            height: "55px",
            borderRadius: "14px",
            background: "linear-gradient(135deg, #2563eb, #7c3aed)",
            color: "white",
            display: "flex",
            alignItems: "center",
            justifyContent: "center"
          }}>
            <LockKeyhole size={30} />
          </div>

          <div>
            <h2>Virtual Digital Lock</h2>
            <p style={{ color: "#6b7280", marginTop: "5px" }}>
              PCB-X Security System
            </p>
          </div>
        </div>

        {isUnlocked ? (
          <>
            <div style={{
              marginTop: "25px",
              padding: "18px",
              borderRadius: "12px",
              background: "#dcfce7",
              color: "#15803d",
              display: "flex",
              alignItems: "center",
              gap: "10px",
              fontWeight: "bold"
            }}>
              <Unlock size={22} />
              PCB-X System Unlocked
            </div>

            <p style={{ marginTop: "20px", color: "#6b7280" }}>
              The system is currently accessible. You can visit all PCB-X pages.
            </p>

            <button
              onClick={handleLock}
              style={{ marginTop: "15px" }}
            >
              <Lock size={16} /> Lock PCB-X System
            </button>
          </>
        ) : (
          <>
            <p style={{ marginTop: "20px", color: "#6b7280" }}>
              Enter the 4-digit PIN to access the PCB-X system.
            </p>

            <div style={{ marginTop: "25px" }}>
              <label>
                <strong>Enter PIN</strong>
              </label>

              <br />

              <input
                type="password"
                inputMode="numeric"
                value={pin}
                onChange={(e) => {
                  const value = e.target.value.replace(/\D/g, "");
                  setPin(value.slice(0, 4));
                  setMessage("");
                }}
                placeholder="Enter 4-digit PIN"
                maxLength={4}
                style={{
                  width: "250px",
                  marginTop: "10px",
                  fontSize: "18px",
                  letterSpacing: "5px"
                }}
              />

              <br />

              <button
                onClick={checkPin}
                disabled={pin.length !== 4}
                style={{ marginTop: "15px" }}
              >
                🔓 Unlock
              </button>
            </div>

            {message && (
              <div style={{
                marginTop: "20px",
                padding: "15px",
                borderRadius: "12px",
                background: "#fee2e2",
                color: "#dc2626",
                display: "flex",
                alignItems: "center",
                gap: "10px",
                fontWeight: "bold"
              }}>
                <XCircle size={22} />
                {message}
              </div>
            )}
          </>
        )}

      </div>
    </div>
  );
}

export default DigitalLock;
