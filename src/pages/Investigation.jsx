import { useState } from "react";

function Investigation() {
    const [selected, setSelected] = useState("Phishing Campaign");
    const [analyzed, setAnalyzed] = useState(false);

    const scenarios = [
        {
            title: "Phishing Campaign",
            category: "Cybersecurity",
            severity: "Critical",
            description:
                "Multiple employees received suspicious emails requesting their company login credentials.",
            cause:
                "Possible credential harvesting through a fraudulent email campaign.",
            actions: [
                "Block the suspicious sender and associated domains.",
                "Notify employees not to open suspicious links.",
                "Reset potentially compromised passwords.",
                "Review email security logs and authentication activity."
            ]
        },
        {
            title: "Ransomware Attack",
            category: "Cybersecurity",
            severity: "Critical",
            description:
                "Company computers are showing ransomware messages and employees cannot access important files.",
            cause:
                "Possible malware infection resulting in unauthorized file encryption.",
            actions: [
                "Isolate affected devices from the network.",
                "Notify the organization's security team.",
                "Preserve relevant system logs for investigation.",
                "Verify backups before beginning recovery."
            ]
        },
        {
            title: "Server Outage",
            category: "IT Infrastructure",
            severity: "High",
            description:
                "The company server crashed and several business applications are unavailable.",
            cause:
                "Possible infrastructure failure, resource exhaustion or service disruption.",
            actions: [
                "Check server health and service availability.",
                "Review system and application logs.",
                "Identify the affected infrastructure components.",
                "Restore services using the approved recovery process."
            ]
        },
        {
            title: "Unauthorized Data Access",
            category: "Data Security",
            severity: "High",
            description:
                "An employee account accessed sensitive files without an identified business requirement.",
            cause:
                "Possible excessive account permissions or compromised credentials.",
            actions: [
                "Review access logs and account activity.",
                "Restrict suspicious account permissions.",
                "Verify the user's identity and authorization.",
                "Document the investigation findings."
            ]
        }
    ];

    const currentScenario = scenarios.find(
        (scenario) => scenario.title === selected
    );

    function analyzeIncident() {
        setAnalyzed(true);
    }

    return (
        <div>

            <div className="welcome">
                <div>
                    <h2>AI Incident Investigation ✧</h2>
                    <p>
                        Analyze incidents, identify possible causes and explore response recommendations.
                    </p>
                </div>

                <span className="badge investigating">
                    ANALYSIS ENGINE
                </span>
            </div>

            <div className="panel">

                <div className="panel-heading">
                    <div>
                        <h3>Select an Incident Scenario</h3>
                        <p>Choose a scenario to begin the investigation.</p>
                    </div>
                </div>

                <label>Incident Scenario</label>

                <select
                    value={selected}
                    onChange={(e) => {
                        setSelected(e.target.value);
                        setAnalyzed(false);
                    }}
                >
                    {scenarios.map((scenario) => (
                        <option key={scenario.title} value={scenario.title}>
                            {scenario.title}
                        </option>
                    ))}
                </select>

            </div>

            <div className="investigation-card">

                <span className="ai-label">
                    ✧ INCIDENT UNDER INVESTIGATION
                </span>

                <h2>{currentScenario.title}</h2>

                <p>{currentScenario.description}</p>

                <div className="incident-meta">
                    <span>Category: {currentScenario.category}</span>

                    <span>
                        Severity:
                        <span className={`badge ${currentScenario.severity.toLowerCase()}`}>
                            {currentScenario.severity}
                        </span>
                    </span>
                </div>

                <button
                    className="primary-btn"
                    style={{ marginTop: "25px" }}
                    onClick={analyzeIncident}
                >
                    ✧ Analyze Incident
                </button>

            </div>

            {analyzed && (

                <div className="panel analysis-results">

                    <span className="ai-label">
                        ✧ SIMULATED AI ANALYSIS COMPLETE
                    </span>

                    <h3 style={{ marginTop: "12px" }}>
                        Investigation Results
                    </h3>

                    <div className="risk-score">
                        <div>
                            <small>Potential Risk Level</small>
                            <h1>{currentScenario.severity.toUpperCase()}</h1>
                        </div>

                        <span className={`badge ${currentScenario.severity.toLowerCase()}`}>
                            Risk Assessment
                        </span>
                    </div>

                    <h4>1. Possible Root Cause</h4>

                    <p>{currentScenario.cause}</p>

                    <h4>2. Recommended Response Actions</h4>

                    {currentScenario.actions.map((action, index) => (

                        <div className="action-item" key={index}>
                            <span>{index + 1}</span>
                            {action}
                        </div>

                    ))}

                    <h4>3. Investigation Summary</h4>

                    <p>
                        The selected scenario has been reviewed using predefined
                        investigation rules. The recommendations above are
                        suggestions for a human response team to verify.
                    </p>

                </div>

            )}

            <p className="demo-note">
                Demo environment: This is a rule-based simulated analysis, not a live AI security investigation.
            </p>

        </div>
    );
}

export default Investigation;