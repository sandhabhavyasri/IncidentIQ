import { useState } from "react";

function Dashboard({ incidents = [] }) {
  const [selectedIncident, setSelectedIncident] = useState(null);
  const critical = incidents.filter(i => i.severity === "Critical").length;
  const investigating = incidents.filter(i => i.status === "Investigating").length;
  const resolved = incidents.filter(i => i.status === "Resolved").length;
  const open = incidents.filter(i => i.status === "Open").length;
  const severities = ["Critical", "High", "Medium", "Low"];

  return (
    <div>
      <div className="welcome">
        <div><h2>Incident Overview 👋</h2><p>Monitor incidents, investigate threats and manage organizational risks.</p></div>
        <span className="badge low">● PROTOTYPE DATA</span>
      </div>

      <div className="stats-grid">
        <div className="stat-card"><div className="stat-top">Total Incidents <span className="stat-icon blue">◉</span></div><h2>{incidents.length}</h2><small>Sample and submitted records</small></div>
        <div className="stat-card"><div className="stat-top">Critical Incidents <span className="stat-icon red">⚠</span></div><h2>{critical}</h2><small>Require immediate attention</small></div>
        <div className="stat-card"><div className="stat-top">Under Investigation <span className="stat-icon orange">⌕</span></div><h2>{investigating}</h2><small>Currently being investigated</small></div>
        <div className="stat-card"><div className="stat-top">Resolved Incidents <span className="stat-icon green">✓</span></div><h2>{resolved}</h2><small>Successfully resolved</small></div>
      </div>

      <div className="panel intelligence-panel">
        <div><span className="ai-label">✧ INCIDENTIQ INTELLIGENCE</span><h3>Your Incident Intelligence Center</h3><p>Review reported incidents, identify potential threats and explore recommended response actions using the prototype tools.</p></div>
        <div><span className="badge low">LOCAL PROTOTYPE</span></div>
      </div>

      <div className="dashboard-grid">
        <div className="panel">
          <div className="panel-heading"><div><h3>Recent Incidents</h3><p>Latest submitted and sample incidents</p></div><span className="badge investigating">{incidents.length} Records</span></div>
          <div className="table-wrap"><table>
            <thead><tr><th>INCIDENT</th><th>SEVERITY</th><th>STATUS</th><th>DATE</th></tr></thead>
            <tbody>{incidents.slice(0, 8).map(incident => (
              <tr key={incident.id} onClick={() => setSelectedIncident(incident)} style={{ cursor: "pointer" }}>
                <td><strong>{incident.title}</strong><small>{incident.id}</small></td>
                <td><span className={`badge ${incident.severity.toLowerCase()}`}>{incident.severity}</span></td>
                <td><span className={`badge ${incident.status.toLowerCase()}`}>{incident.status}</span></td>
                <td>{incident.date}</td>
              </tr>
            ))}</tbody>
          </table></div>
          {selectedIncident && <div className="simulation-result">
            <h3>Incident Details</h3><p><strong>ID:</strong> {selectedIncident.id}</p><p><strong>Title:</strong> {selectedIncident.title}</p><p><strong>Category:</strong> {selectedIncident.category}</p><p><strong>Severity:</strong> {selectedIncident.severity}</p><p><strong>Status:</strong> {selectedIncident.status}</p><p><strong>Description:</strong> {selectedIncident.description || "No description available."}</p>
            <button className="primary-btn" style={{ marginTop: 15 }} onClick={() => setSelectedIncident(null)}>Close Details</button>
          </div>}
        </div>

        <div className="panel">
          <div className="panel-heading"><div><h3>Incident Distribution</h3><p>Breakdown by severity</p></div></div>
          {severities.map(level => {
            const count = incidents.filter(i => i.severity === level).length;
            return <div className="distribution" key={level}>
              <div className="distribution-label"><span>{level}</span><strong>{count}</strong></div>
              <div className="progress-track"><div className={`progress-fill ${level.toLowerCase()}`} style={{ width: `${incidents.length ? count / incidents.length * 100 : 0}%` }} /></div>
            </div>;
          })}
          <hr style={{ borderColor: "#29364d", margin: "25px 0" }} />
          <h3 style={{ marginBottom: 18 }}>Response Status</h3>
          {[["Open", open], ["Investigating", investigating], ["Resolved", resolved]].map(([label, count]) => <div className="distribution-label" key={label}><span>{label}</span><strong>{count}</strong></div>)}
        </div>
      </div>

      <div className="panel">
        <div className="panel-heading"><div><h3>Incident Response Workflow</h3><p>Key stages of organizational incident management</p></div></div>
        <div className="scenario-grid">
          <div className="scenario-card"><span className="scenario-icon">＋</span><h3>1. Report Incident</h3><p>Record cybersecurity, infrastructure and workplace incidents.</p></div>
          <div className="scenario-card"><span className="scenario-icon">✧</span><h3>2. Investigate</h3><p>Analyze incident details and identify possible root causes.</p></div>
          <div className="scenario-card"><span className="scenario-icon">⚡</span><h3>3. Respond</h3><p>Review recommended containment and recovery actions.</p></div>
          <div className="scenario-card"><span className="scenario-icon">✓</span><h3>4. Resolve</h3><p>Track resolution and review incident response performance.</p></div>
        </div>
      </div>
      <p className="demo-note">Dashboard combines predefined sample records with incidents submitted in this browser.</p>
    </div>
  );
}

export default Dashboard;
