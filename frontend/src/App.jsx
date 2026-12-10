
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  Outlet,
  useLocation
} from "react-router-dom";

import { useEffect, useState } from "react";

import Layout from "./components/Layout";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Reference from "./pages/Reference";
import Inspection from "./pages/Inspection";
import Defects from "./pages/Defects";
import AIAnalysis from "./pages/AIAnalysis";
import Correction from "./pages/Correction";
import Analytics from "./pages/Analytics";
import DigitalLock from "./pages/DigitalLock";
import EnvironmentMonitor from "./pages/EnvironmentMonitor";
import FunctionalMode from "./pages/FunctionalMode";

import "./App.css";

function ProtectedLayout() {
  const [authenticated, setAuthenticated] = useState(null);

  const [systemUnlocked, setSystemUnlocked] = useState(
    () => sessionStorage.getItem("pcbx_unlocked") === "true"
  );

  const location = useLocation();

  useEffect(() => {
    fetch("http://localhost:8000/auth/me", {
      method: "GET",
      credentials: "include"
    })
      .then((response) => {
        setAuthenticated(response.ok);
      })
      .catch(() => {
        setAuthenticated(false);
      });
  }, []);

  const unlockSystem = () => {
    sessionStorage.setItem("pcbx_unlocked", "true");
    setSystemUnlocked(true);
  };

  const lockSystem = () => {
    sessionStorage.removeItem("pcbx_unlocked");
    setSystemUnlocked(false);
  };

  if (authenticated === null) {
    return <p style={{ padding: "30px" }}>Checking login...</p>;
  }

  if (!authenticated) {
    return <Navigate to="/login" replace />;
  }

  // Show Digital Lock when the system is locked
  if (!systemUnlocked || location.pathname === "/digital-lock") {
    return (
      <Layout onLock={lockSystem}>
        <DigitalLock
          isUnlocked={systemUnlocked}
          onUnlock={unlockSystem}
          onLock={lockSystem}
        />
      </Layout>
    );
  }

  // Allow access to all other pages after unlocking
  return (
    <Layout onLock={lockSystem}>
      <Outlet />
    </Layout>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />

        <Route element={<ProtectedLayout />}>
          <Route path="/digital-lock" element={<div />} />
          <Route path="/" element={<Dashboard />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/reference" element={<Reference />} />
          <Route path="/inspection" element={<Inspection />} />
          <Route path="/defects" element={<Defects />} />
          <Route path="/ai-analysis" element={<AIAnalysis />} />
          <Route path="/correction" element={<Correction />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="/environment-monitor" element={<EnvironmentMonitor />} />
          <Route path="/functional-mode" element={<FunctionalMode />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
