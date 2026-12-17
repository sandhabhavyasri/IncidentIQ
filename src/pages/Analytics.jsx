import { useState } from "react";

const monthlyData = [
    { month: "July", incidents: 12 },
    { month: "August", incidents: 18 },
    { month: "September", incidents: 10 },
    { month: "October", incidents: 25 },
    { month: "November", incidents: 16 },
    { month: "December", incidents: 30 },
];

const categories = [
    { name: "Cybersecurity", count: 42, percentage: 70 },
    { name: "IT Infrastructure", count: 28, percentage: 47 },
    { name: "Operations", count: 18, percentage: 30 },
    { name: "Workplace", count: 12, percentage: 20 },
];

function Analytics() {
    const [period, setPeriod] = useState("6 Months");

    const totalIncidents = monthlyData.reduce(
        (total, item) => total + item.incidents,
        0
    );

    const highestMonth = monthlyData.reduce((highest, item) =>
        item.incidents > highest.incidents ? item : highest
    );

    return (
        <div className="page-container">
            <div className="page-heading">
                <div>
                    <h1>Incident Analytics</h1>
                    <p>
                        Understand incident trends, severity distribution and
                        organizational response performance.
                    </p>
                </div>

                <select
                    value={period}
                    onChange={(event) => setPeriod(event.target.value)}
                >
                    <option>6 Months</option>
                    <option>3 Months</option>
                    <option>1 Month</option>
                </select>
            </div>

            <div className="stats-grid">
                <div className="stat-card">
                    <p>Total Sample Incidents</p>
                    <h2>{totalIncidents}</h2>
                    <span>Across six sample months</span>
                </div>

                <div className="stat-card">
                    <p>Average Per Month</p>
                    <h2>{Math.round(totalIncidents / 6)}</h2>
                    <span>Sample monthly average</span>
                </div>

                <div className="stat-card">
                    <p>Highest Activity</p>
                    <h2>{highestMonth.month}</h2>
                    <span>{highestMonth.incidents} sample incidents</span>
                </div>

                <div className="stat-card">
                    <p>Incident Categories</p>
                    <h2>{categories.length}</h2>
                    <span>Organizational risk areas</span>
                </div>
            </div>

            <div className="panel">
                <div className="panel-header">
                    <div>
                        <h2>Incident Trend Analysis</h2>
                        <p>Sample incidents reported each month.</p>
                    </div>
                    <span className="badge badge-info">{period}</span>
                </div>

                <div className="analytics-chart">
                    {monthlyData.map((item) => (
                        <div className="chart-column" key={item.month}>
                            <span className="chart-value">{item.incidents}</span>

                            <div className="chart-bar-area">
                                <div
                                    className="chart-bar"
                                    style={{
                                        height: `${(item.incidents / 30) * 100}%`,
                                    }}
                                ></div>
                            </div>

                            <span className="chart-label">{item.month}</span>
                        </div>
                    ))}
                </div>
            </div>

            <div className="panel">
                <div className="panel-header">
                    <div>
                        <h2>Incident Category Distribution</h2>
                        <p>Sample incidents grouped by category.</p>
                    </div>
                </div>

                <div className="category-analytics">
                    {categories.map((category) => (
                        <div className="category-row" key={category.name}>
                            <div className="category-info">
                                <strong>{category.name}</strong>
                                <span>{category.count} incidents</span>
                            </div>

                            <div className="progress-track">
                                <div
                                    className="progress-fill"
                                    style={{ width: `${category.percentage}%` }}
                                ></div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="analytics-bottom">
                <div className="panel">
                    <h2>Severity Distribution</h2>

                    <div className="severity-analytics">
                        <div>
                            <span className="severity-dot critical-dot"></span>
                            Critical
                            <strong>15%</strong>
                        </div>

                        <div>
                            <span className="severity-dot high-dot"></span>
                            High
                            <strong>30%</strong>
                        </div>

                        <div>
                            <span className="severity-dot medium-dot"></span>
                            Medium
                            <strong>35%</strong>
                        </div>

                        <div>
                            <span className="severity-dot low-dot"></span>
                            Low
                            <strong>20%</strong>
                        </div>
                    </div>
                </div>

                <div className="panel">
                    <h2>Performance Insights</h2>

                    <div className="insight-item">
                        <span>📊</span>
                        <p>December has the highest sample incident activity.</p>
                    </div>

                    <div className="insight-item">
                        <span>🛡️</span>
                        <p>Cybersecurity is the largest sample incident category.</p>
                    </div>

                    <div className="insight-item">
                        <span>⚡</span>
                        <p>Regular monitoring can help identify recurring risks.</p>
                    </div>
                </div>
            </div>

            <div className="notice-box">
                <strong>Demo data:</strong> These analytics use predefined
                sample values. The period selector is illustrative and does
                not currently retrieve or recalculate real incident records.
            </div>
        </div>
    );
}

export default Analytics;