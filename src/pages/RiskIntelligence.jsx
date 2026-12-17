import { useState } from "react";

const risks = [
    {
        id: 1,
        title: "Phishing Attack Risk",
        category: "Cybersecurity",
        score: 88,
        level: "Critical",
        description:
            "High risk of phishing attempts targeting employee accounts.",
        recommendation:
            "Enable multi-factor authentication and conduct employee awareness training.",
    },
    {
        id: 2,
        title: "Server Downtime Risk",
        category: "IT Infrastructure",
        score: 72,
        level: "High",
        description:
            "Potential service disruption due to server performance issues.",
        recommendation:
            "Monitor server health and maintain backup infrastructure.",
    },
    {
        id: 3,
        title: "Unauthorized Access",
        category: "Cybersecurity",
        score: 65,
        level: "High",
        description:
            "Possible unauthorized access to sensitive organizational resources.",
        recommendation:
            "Review user permissions and monitor unusual login activity.",
    },
    {
        id: 4,
        title: "Workplace Safety Risk",
        category: "Workplace",
        score: 38,
        level: "Medium",
        description:
            "Potential workplace safety concerns requiring attention.",
        recommendation:
            "Conduct regular safety inspections and employee training.",
    },
    {
        id: 5,
        title: "Operational Delay",
        category: "Operations",
        score: 22,
        level: "Low",
        description:
            "Minor operational delays may affect daily business activities.",
        recommendation:
            "Review operational processes and improve task coordination.",
    },
];

function RiskIntelligence() {
    const [selectedRisk, setSelectedRisk] = useState(null);
    const [filter, setFilter] = useState("All");

    const filteredRisks =
        filter === "All"
            ? risks
            : risks.filter((risk) => risk.level === filter);

    const criticalCount = risks.filter(
        (risk) => risk.level === "Critical"
    ).length;

    const highCount = risks.filter(
        (risk) => risk.level === "High"
    ).length;

    const averageScore = Math.round(
        risks.reduce((total, risk) => total + risk.score, 0) /
        risks.length
    );

    return (
        <div className="page-container">
            <div className="page-heading">
                <div>
                    <h1>Risk Intelligence</h1>
                    <p>
                        Identify potential organizational risks and explore
                        recommended preventive actions.
                    </p>
                </div>

                <span className="badge badge-warning">
                    Demo Risk Assessment
                </span>
            </div>

            <div className="stats-grid">
                <div className="stat-card">
                    <p>Total Risk Areas</p>
                    <h2>{risks.length}</h2>
                    <span>Monitored categories</span>
                </div>

                <div className="stat-card">
                    <p>Critical Risks</p>
                    <h2>{criticalCount}</h2>
                    <span>Immediate attention required</span>
                </div>

                <div className="stat-card">
                    <p>High Risks</p>
                    <h2>{highCount}</h2>
                    <span>Needs investigation</span>
                </div>

                <div className="stat-card">
                    <p>Average Risk Score</p>
                    <h2>{averageScore}%</h2>
                    <span>Based on sample risk data</span>
                </div>
            </div>

            <div className="panel">
                <div className="panel-header">
                    <div>
                        <h2>Organizational Risk Overview</h2>
                        <p>Sample risk scores across different areas.</p>
                    </div>
                </div>

                <div className="risk-list">
                    {risks.map((risk) => (
                        <div className="risk-item" key={risk.id}>
                            <div className="risk-info">
                                <div>
                                    <h3>{risk.title}</h3>
                                    <p>{risk.category}</p>
                                </div>

                                <div className="risk-score">
                                    <strong>{risk.score}%</strong>
                                    <span className={`badge badge-${risk.level.toLowerCase()}`}>
                                        {risk.level}
                                    </span>
                                </div>
                            </div>

                            <div className="progress-track">
                                <div
                                    className="progress-fill"
                                    style={{ width: `${risk.score}%` }}
                                ></div>
                            </div>

                            <button
                                className="secondary-btn"
                                onClick={() => setSelectedRisk(risk)}
                            >
                                View Risk Details
                            </button>
                        </div>
                    ))}
                </div>
            </div>

            <div className="panel">
                <div className="panel-header">
                    <div>
                        <h2>Risk Assessment</h2>
                        <p>Filter risks based on their severity level.</p>
                    </div>

                    <select
                        value={filter}
                        onChange={(event) => setFilter(event.target.value)}
                    >
                        <option value="All">All Risks</option>
                        <option value="Critical">Critical</option>
                        <option value="High">High</option>
                        <option value="Medium">Medium</option>
                        <option value="Low">Low</option>
                    </select>
                </div>

                <div className="table-container">
                    <table>
                        <thead>
                            <tr>
                                <th>Risk Name</th>
                                <th>Category</th>
                                <th>Score</th>
                                <th>Severity</th>
                                <th>Action</th>
                            </tr>
                        </thead>

                        <tbody>
                            {filteredRisks.map((risk) => (
                                <tr key={risk.id}>
                                    <td>{risk.title}</td>
                                    <td>{risk.category}</td>
                                    <td>{risk.score}%</td>
                                    <td>
                                        <span
                                            className={`badge badge-${risk.level.toLowerCase()}`}
                                        >
                                            {risk.level}
                                        </span>
                                    </td>
                                    <td>
                                        <button
                                            className="text-btn"
                                            onClick={() => setSelectedRisk(risk)}
                                        >
                                            Analyze
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {selectedRisk && (
                <div className="modal-overlay">
                    <div className="modal-content">
                        <button
                            className="modal-close"
                            onClick={() => setSelectedRisk(null)}
                        >
                            ×
                        </button>

                        <span className="badge badge-warning">
                            Risk Analysis
                        </span>

                        <h2>{selectedRisk.title}</h2>

                        <p>
                            <strong>Category:</strong> {selectedRisk.category}
                        </p>

                        <p>
                            <strong>Risk Score:</strong> {selectedRisk.score}%
                        </p>

                        <p>
                            <strong>Severity:</strong> {selectedRisk.level}
                        </p>

                        <div className="detail-section">
                            <h3>Risk Description</h3>
                            <p>{selectedRisk.description}</p>
                        </div>

                        <div className="detail-section">
                            <h3>Recommended Preventive Action</h3>
                            <p>{selectedRisk.recommendation}</p>
                        </div>

                        <button
                            className="primary-btn"
                            onClick={() => setSelectedRisk(null)}
                        >
                            Close Analysis
                        </button>
                    </div>
                </div>
            )}

            <div className="notice-box">
                <strong>Note:</strong> Risk scores and recommendations are
                predefined demonstration data. They are not generated from
                real organizational systems or actual predictive models.
            </div>
        </div>
    );
}

export default RiskIntelligence;