
import {
  LayoutDashboard,
  FileImage,
  ScanSearch,
  AlertTriangle,
  Bot,
  Wrench,
  BarChart3,
  LockKeyhole,
  Thermometer,
  Zap,
  Cpu,
  Circle,
  LogOut
} from "lucide-react";

import { NavLink, useNavigate } from "react-router-dom";
import { useState } from "react";

function playClickSound() {
  const AudioContext =
    window.AudioContext || window.webkitAudioContext;

  const audioContext = new AudioContext();
  const oscillator = audioContext.createOscillator();
  const gainNode = audioContext.createGain();

  oscillator.connect(gainNode);
  gainNode.connect(audioContext.destination);

  oscillator.type = "sine";
  oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
  gainNode.gain.setValueAtTime(0.15, audioContext.currentTime);
  gainNode.gain.exponentialRampToValueAtTime(
    0.001,
    audioContext.currentTime + 0.12
  );

  oscillator.start();
  oscillator.stop(audioContext.currentTime + 0.12);
}

function Layout({ children }) {
  const navigate = useNavigate();
  const [loggingOut, setLoggingOut] = useState(false);

  const menuItems = [
    { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
    { name: "Reference", path: "/reference", icon: FileImage },
    { name: "Inspection", path: "/inspection", icon: ScanSearch },
    { name: "Defects", path: "/defects", icon: AlertTriangle },
    { name: "AI Analysis", path: "/ai-analysis", icon: Bot },
    { name: "Correction", path: "/correction", icon: Wrench },
    { name: "Analytics", path: "/analytics", icon: BarChart3 },
    { name: "Digital Lock", path: "/digital-lock", icon: LockKeyhole },
    { name: "Environment Monitor", path: "/environment-monitor", icon: Thermometer },
    { name: "Functional Mode", path: "/functional-mode", icon: Zap }
  ];

  async function handleLogout() {
    if (loggingOut) return;

    setLoggingOut(true);

    try {
      const response = await fetch("http://localhost:8000/logout", {
        method: "POST",
        credentials: "include"
      });

      if (response.ok) {
        navigate("/login", { replace: true });
      } else {
        alert("Logout failed. Please try again.");
      }
    } catch (error) {
      alert("Cannot connect to the backend. Please try again.");
    } finally {
      setLoggingOut(false);
    }
  }

  return (
    <div className="app-container">
      <aside className="sidebar">

        <div className="logo-section">
          <div className="logo-icon">
            <Cpu size={28} />
          </div>

          <div>
            <h2>PCB-X</h2>
            <span>AI Inspection</span>
          </div>
        </div>

        <nav className="navigation">
          <p className="menu-title">MAIN MENU</p>

          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={playClickSound}
                className={({ isActive }) =>
                  isActive ? "nav-item active" : "nav-item"
                }
              >
                <Icon size={20} />
                <span>{item.name}</span>
              </NavLink>
            );
          })}

          <button
            type="button"
            className="nav-item"
            onClick={() => {
              playClickSound();
              handleLogout();
            }}
            disabled={loggingOut}
            style={{
              width: "100%",
              border: "none",
              cursor: loggingOut ? "wait" : "pointer",
              background: "transparent",
              color: "inherit",
              font: "inherit",
              textAlign: "left"
            }}
          >
            <LogOut size={20} />
            <span>{loggingOut ? "Logging out..." : "Logout"}</span>
          </button>
        </nav>

        <div className="system-status">
          <Circle size={10} fill="currentColor" />

          <div>
            <strong>System Online</strong>
            <small>PCB-X is ready</small>
          </div>
        </div>

      </aside>

      <main className="main-area">
        <header className="top-header">
          <div>
            <h1>AI-Powered PCB Inspection</h1>
            <p>Engineering • Inspection • Analysis</p>
          </div>

          <div className="header-status">
            <Circle size={10} fill="currentColor" />
            System Ready
          </div>
        </header>

        <section className="page-content">
          {children}
        </section>
      </main>
    </div>
  );
}

export default Layout;
