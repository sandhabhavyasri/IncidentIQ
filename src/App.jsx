import { useState } from "react";
import "./App.css";

import Dashboard from "./pages/Dashboard";
import Incidents from "./pages/Incidents";
import ReportIncident from "./pages/ReportIncident";
import Investigation from "./pages/Investigation";
import ThreatMonitoring from "./pages/ThreatMonitoring";
import SimulationLab from "./pages/SimulationLab";
import RiskIntelligence from "./pages/RiskIntelligence";
import Analytics from "./pages/Analytics";
import AIAssistant from "./pages/AIAssistant";
import { getAllIncidents } from "./incidentStore";

function App() {
  const [activePage, setActivePage] = useState("Dashboard");
  const [incidents, setIncidents] = useState(() => getAllIncidents());

  function refreshIncidents() {
    setIncidents(getAllIncidents());
  }

  const navigation = [
    { name: "Dashboard", icon: "▦" },
    { name: "All Incidents", icon: "◉" },
    { name: "Report Incident", icon: "＋" },
    { name: "AI Investigation", icon: "✧" },
    { name: "Threat Monitoring", icon: "◈" },
    { name: "Simulation Lab", icon: "⚡" },
    { name: "Risk Intelligence", icon: "◎" },
    { name: "Analytics", icon: "▥" },
    { name: "AI Assistant", icon: "✧" }
  ];

  const pages = {
    Dashboard: <Dashboard incidents={incidents} />,
    "All Incidents": <Incidents incidents={incidents} onRefresh={refreshIncidents} />,
    "Report Incident": <ReportIncident onIncidentAdded={refreshIncidents} />,
    "AI Investigation": <Investigation />,
    "Threat Monitoring": <ThreatMonitoring />,
    "Simulation Lab": <SimulationLab />,
    "Risk Intelligence": <RiskIntelligence />,
    Analytics: <Analytics />,
    "AI Assistant": <AIAssistant />
  };

  return (
    <div className="app-container">

      <aside className="sidebar">

        <div className="brand">
          <div className="brand-logo">IQ</div>

          <div>
            <h2>IncidentIQ</h2>
            <span>INTELLIGENT RESPONSE</span>
          </div>
        </div>

        <p className="menu-label">WORKSPACE</p>

        <nav className="navigation">

          {navigation.map((item) => (
            <button
              key={item.name}
              className={`nav-item ${activePage === item.name ? "active" : ""
                }`}
              onClick={() => setActivePage(item.name)}
            >
              <span className="nav-icon">{item.icon}</span>
              {item.name}
            </button>
          ))}

        </nav>

        <div className="sidebar-bottom">

          <div className="ai-card">
            <span>✧ AI INTELLIGENCE</span>
            <h4>IncidentIQ Engine</h4>
            <p>Intelligent incident investigation and response.</p>
          </div>

          <div className="system-indicator">
            <span className="online-dot"></span>
            Prototype Environment
          </div>

        </div>

      </aside>

      <main className="main-content">

        <header className="topbar">

          <div>
            <span className="breadcrumb">
              Workspace / {activePage}
            </span>

            <h2>{activePage}</h2>
          </div>

          <div className="topbar-right">

            <div className="system-status">
              <span className="online-dot"></span>
              All Systems Operational
            </div>

            <button className="notification-btn">♢</button>

            <div className="user-profile">
              <div className="user-avatar">IQ</div>

              <div>
                <strong>Administrator</strong>
                <small>Security Team</small>
              </div>
            </div>

          </div>

        </header>

        <section className="page-content">
          {pages[activePage]}
        </section>

        <footer className="app-footer">
          IncidentIQ © 2026 | Intelligent Incident Response Platform
        </footer>

      </main>

    </div>
  );
}

export default App;