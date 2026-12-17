import { useState } from "react";

function ThreatMonitoring() {
    const [filter, setFilter] = useState("All");

    const threats = [
        {
            id: "THR-001",
            name: "Suspicious Login Attempts",
            type: "Unauthorized Access",
            severity: "Critical",
            source: "Authentication System",
            status: "Active",
            time: "2 minutes ago",
            description:
                "Multiple unsuccessful login attempts detected from an unfamiliar source."
        },
        {
            id: "THR-002",
            name: "Unusual Network Traffic",
            type: "Network Threat",
            severity: "High",
            source: "Network Monitoring",
            status: "Active",
            time: "15 minutes ago",
            description:
                "Unusual network traffic patterns require further investigation."
        },
        {
            id: "THR-003",
            name: "Suspicious Email Attachment",
            type: "Phishing",
            severity: "Critical",
            source: "Email Security",
            status: "Investigating",
            time: "30 minutes ago",
            description:
                "A suspicious email attachment was flagged for security review."
        },
        {
            id: "THR-004",
            name: "Repeated Access Denials",
            type: "Access Control",
            severity: "Medium",
            source: "Access Logs",
            status: "Monitoring",
            time: "1 hour ago",
            description:
                "Repeated access denials were recorded for a restricted resource."
        },
        {
            id: "THR-005",
            name: "Unusual Application Activity",
            type: "Application Security",
            severity: "Low",
            source: "Application Logs",
            status: "Resolved",
            time: "3 hours ago",
            description:
                "An unusual application event was reviewed and marked as resolved."
        }
    ];

    const [selectedThreat, setSelectedThreat] = useState(null);

    const filteredThreats = threats.filter((threat) => {
        return filter === "All" || threat.severity === filter;
    });

    const activeCount = threats.filter(
        (threat) => threat.status === "Active"
    ).length;

    const criticalCount = threats.filter(
        (threat) => threat.severity === "Critical"
    ).length;

    const investigatingCount = threats.filter(
        (threat) => threat.status === "Investigating"
    ).length;

    return (
        <div>

            <div className="welcome">
                <div>
                    <h2>Threat Monitoring</h2>
                    <p>
                        Monitor suspicious activity and review potential organizational threats.
                    </p>
                </div>

                <span className="badge low">
                    ● MONITORING ACTIVE
                </span>
            </div>

            {/* STATISTICS */}

            <div className="stats-grid">

                <div className="stat-card">
                    <div className="stat-top">
                        Total Threats
                        <span className="stat-icon blue">◈</span>
                    </div>
                    <h2>{threats.length}</h2>
                    <small>Recorded threat events</small>
                </div>

                <div className="stat-card">
                    <div className="stat-top">
                        Active Threats
                        <span className="stat-icon red">⚠</span>
                    </div>
                    <h2>{activeCount}</h2>
                    <small>Require attention</small>
                </div>

                <div className="stat-card">
                    <div className="stat-top">
                        Critical Threats
                        <span className="stat-icon orange">!</span>
                    </div>
                    <h2>{criticalCount}</h2>
                    <small>Highest priority</small>
                </div>

                <div className="stat-card">
                    <div className="stat-top">
                        Investigating
                        <span className="stat-icon green">⌕</span>
                    </div>
                    <h2>{investigatingCount}</h2>
                    <small>Under security review</small>
                </div>

            </div>

            {/* THREAT OVERVIEW */}

            <div className="threat-banner">

                <span className="ai-label">
                    ✧ THREAT INTELLIGENCE CENTER
                </span>

                <h2>Organizational Security Overview</h2>

                <p>
                    Review potential threats, monitor their severity and
                    coordinate appropriate response actions.
                </p>

            </div>

            {/* THREAT FILTER */}

            <div className="panel">

                <div className="panel-heading">
                    <div>
                        <h3>Detected Threats</h3>
                        <p>Threat events from the demonstration dataset.</p>
                    </div>

                    <span className="badge investigating">
                        {filteredThreats.length} Results
                    </span>
                </div>

                <div className="filters">

                    <select
                        value={filter}
                        onChange={(e) => setFilter(e.target.value)}
                    >
                        <option value="All">All Severities</option>
                        <option value="Critical">Critical</option>
                        <option value="High">High</option>
                        <option value="Medium">Medium</option>
                        <option value="Low">Low</option>
                    </select>

                </div>

                {filteredThreats.map((threat) => (

                    <div className="threat-row" key={threat.id}>

                        <div className="threat-symbol">
                            ⚠
                        </div>

                        <div>
                            <strong>{threat.name}</strong>
                            <small>
                                {threat.id} · {threat.type} · {threat.source}
                            </small>
                            <small>{threat.time}</small>
                        </div>

                        <span className={`badge ${threat.severity.toLowerCase()}`}>
                            {threat.severity}
                        </span>

                        <button
                            className="text-btn"
                            onClick={() => setSelectedThreat(threat)}
                        >
                            Details →
                        </button>

                    </div>

                ))}

                {filteredThreats.length === 0 && (
                    <div className="empty">
                        No threats found for this severity.
                    </div>
                )}

            </div>

            {/* THREAT DETAILS */}

            {selectedThreat && (

                <div className="panel">

                    <div className="panel-heading">

                        <div>
                            <h3>Threat Investigation Details</h3>
                            <p>{selectedThreat.id}</p>
                        </div>

                        <button
                            className="text-btn"
                            onClick={() => setSelectedThreat(null)}
                        >
                            ✕ Close
                        </button>

                    </div>

                    <h3>{selectedThreat.name}</h3>

                    <p style={{ marginTop: "12px", color: "#91a2bb", fontSize: "11px" }}>
                        {selectedThreat.description}
                    </p>

                    <div className="incident-meta">
                        <span>Type: {selectedThreat.type}</span>
                        <span>Source: {selectedThreat.source}</span>
                        <span>Status: {selectedThreat.status}</span>
                        <span>Severity: {selectedThreat.severity}</span>
                    </div>

                </div>

            )}

            {/* SECURITY RECOMMENDATIONS */}

            <div className="panel">

                <div className="panel-heading">
                    <div>
                        <h3>Security Recommendations</h3>
                        <p>Suggested actions for the security team.</p>
                    </div>
                </div>

                <div className="action-item">
                    <span>1</span>
                    Review unusual login activity and authentication logs.
                </div>

                <div className="action-item">
                    <span>2</span>
                    Verify suspicious email attachments before opening.
                </div>

                <div className="action-item">
                    <span>3</span>
                    Review network events and investigate unexpected activity.
                </div>

                <div className="action-item">
                    <span>4</span>
                    Document findings and escalate confirmed security incidents.
                </div>

            </div>

            <p className="demo-note">
                Demo environment: Threat records are simulated examples.
                No real network traffic or security events are monitored.
            </p>

        </div>
    );
}

export default ThreatMonitoring;