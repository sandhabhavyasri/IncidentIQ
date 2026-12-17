import { useState } from "react";

function SimulationLab() {
    const [selectedScenario, setSelectedScenario] = useState(null);
    const [simulationStarted, setSimulationStarted] = useState(false);

    const scenarios = [
        {
            id: 1,
            title: "Phishing Attack",
            icon: "📧",
            level: "Critical",
            description:
                "Employees receive fraudulent emails requesting confidential login credentials.",
            impact: "Possible credential theft and unauthorized account access.",
            actions: [
                "Identify suspicious emails.",
                "Report the emails to the security team.",
                "Block malicious email sources.",
                "Reset potentially compromised credentials."
            ]
        },
        {
            id: 2,
            title: "Ransomware Incident",
            icon: "🔒",
            level: "Critical",
            description:
                "Several organizational computers become inaccessible due to suspected ransomware.",
            impact: "Possible data encryption and business disruption.",
            actions: [
                "Isolate affected computers.",
                "Notify the incident response team.",
                "Preserve investigation evidence.",
                "Verify backups before recovery."
            ]
        },
        {
            id: 3,
            title: "Server Failure",
            icon: "🖥️",
            level: "High",
            description:
                "An important business server becomes unavailable.",
            impact: "Possible disruption of organizational applications.",
            actions: [
                "Check server availability.",
                "Review system logs.",
                "Identify the affected service.",
                "Restore services through the recovery procedure."
            ]
        },
        {
            id: 4,
            title: "Data Breach",
            icon: "🛡️",
            level: "Critical",
            description:
                "Sensitive organizational information may have been accessed without authorization.",
            impact: "Possible confidentiality and privacy risks.",
            actions: [
                "Identify potentially affected information.",
                "Restrict unauthorized access.",
                "Preserve relevant audit records.",
                "Follow the organization's breach response procedure."
            ]
        }
    ];

    function startSimulation(scenario) {
        setSelectedScenario(scenario);
        setSimulationStarted(true);
    }

    function resetSimulation() {
        setSelectedScenario(null);
        setSimulationStarted(false);
    }

    return (
        <div>

            <div className="welcome">
                <div>
                    <h2>Incident Simulation Lab ⚡</h2>
                    <p>
                        Practice organizational incident response through interactive scenarios.
                    </p>
                </div>

                <span className="badge investigating">
                    TRAINING ENVIRONMENT
                </span>
            </div>

            <div className="threat-banner">

                <span className="ai-label">
                    ✧ INCIDENT RESPONSE TRAINING
                </span>

                <h2>Prepare Before an Incident Happens</h2>

                <p>
                    Explore realistic cybersecurity and IT incident scenarios.
                    Review possible impacts and practice response decisions safely.
                </p>

            </div>

            {!simulationStarted && (

                <div className="panel">

                    <div className="panel-heading">
                        <div>
                            <h3>Available Scenarios</h3>
                            <p>Select a scenario to begin a simulation.</p>
                        </div>

                        <span className="badge low">
                            {scenarios.length} Scenarios
                        </span>
                    </div>

                    <div className="scenario-grid">

                        {scenarios.map((scenario) => (

                            <div className="scenario-card" key={scenario.id}>

                                <span className="scenario-icon">
                                    {scenario.icon}
                                </span>

                                <h3>{scenario.title}</h3>

                                <p>{scenario.description}</p>

                                <div className="scenario-bottom">

                                    <span className={`badge ${scenario.level.toLowerCase()}`}>
                                        {scenario.level}
                                    </span>

                                    <button
                                        className="primary-btn"
                                        onClick={() => startSimulation(scenario)}
                                    >
                                        Start →
                                    </button>

                                </div>

                            </div>

                        ))}

                    </div>

                </div>

            )}

            {simulationStarted && selectedScenario && (

                <div className="panel">

                    <span className="ai-label">
                        ✧ SIMULATION IN PROGRESS
                    </span>

                    <h2 style={{ marginTop: "15px" }}>
                        {selectedScenario.icon} {selectedScenario.title}
                    </h2>

                    <span className={`badge ${selectedScenario.level.toLowerCase()}`}>
                        {selectedScenario.level} RISK
                    </span>

                    <div className="simulation-result">

                        <h3>Scenario Description</h3>

                        <p style={{ color: "#a3b3ca", lineHeight: "1.8", fontSize: "11px" }}>
                            {selectedScenario.description}
                        </p>

                        <h3 style={{ marginTop: "25px" }}>
                            Potential Impact
                        </h3>

                        <p style={{ color: "#a3b3ca", lineHeight: "1.8", fontSize: "11px" }}>
                            {selectedScenario.impact}
                        </p>

                        <h3 style={{ marginTop: "25px" }}>
                            Recommended Response Actions
                        </h3>

                        {selectedScenario.actions.map((action, index) => (

                            <div className="action-item" key={index}>
                                <span>{index + 1}</span>
                                {action}
                            </div>

                        ))}

                        <div style={{ marginTop: "25px" }}>

                            <span className="badge low">
                                SIMULATION REVIEW COMPLETE
                            </span>

                            <p className="demo-note">
                                This scenario demonstrates recommended response steps.
                                No actual systems or networks are affected.
                            </p>

                            <button
                                className="primary-btn"
                                style={{ marginTop: "15px" }}
                                onClick={resetSimulation}
                            >
                                ← Back to Scenarios
                            </button>

                        </div>

                    </div>

                </div>

            )}

            <div className="panel">

                <h3>Why Use Simulation Training?</h3>

                <div className="scenario-grid" style={{ marginTop: "20px" }}>

                    <div className="action-item">
                        <span>✓</span>
                        Improve incident response awareness.
                    </div>

                    <div className="action-item">
                        <span>✓</span>
                        Understand potential organizational risks.
                    </div>

                    <div className="action-item">
                        <span>✓</span>
                        Practice response procedures safely.
                    </div>

                    <div className="action-item">
                        <span>✓</span>
                        Improve team preparedness.
                    </div>

                </div>

            </div>

            <p className="demo-note">
                Demo environment: These are educational simulations, not live attack simulations.
            </p>

        </div>
    );
}

export default SimulationLab;