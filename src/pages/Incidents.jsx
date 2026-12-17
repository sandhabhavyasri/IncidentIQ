import { useState } from "react";

function buildTimeline(incident) {
  const stages = [
    { title: "Incident Reported", detail: "Incident record created in IncidentIQ.", done: true },
    { title: "Initial Assessment", detail: "Incident details and severity reviewed.", done: true },
    { title: "Investigation", detail: "Investigation and evidence review.", done: ["Investigating", "Resolved"].includes(incident.status) },
    { title: "Resolution", detail: "Corrective actions and recovery completed.", done: incident.status === "Resolved" },
  ];
  return stages;
}

function escapeHtml(value = "") {
  return String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[char]));
}

function downloadIncidentReport(incident) {
  const fields = [
    ["Incident ID", incident.id],
    ["Title", incident.title],
    ["Category", incident.category],
    ["Severity", incident.severity],
    ["Status", incident.status],
    ["Date", incident.date],
    ["Department", incident.department || "Not provided"],
    ["Reported By", incident.reportedBy || "Not provided"],
    ["Description", incident.description || "No description available."],
  ];
  const rows = fields.map(([label, value]) => `<tr><th>${escapeHtml(label)}</th><td>${escapeHtml(value)}</td></tr>`).join("");
  const reportWindow = window.open("", "_blank", "width=850,height=700");
  if (!reportWindow) {
    alert("Please allow pop-ups for this page to print the report.");
    return;
  }
  reportWindow.document.write(`<!doctype html><html><head><title>Incident Report ${escapeHtml(incident.id)}</title><style>
    body{font-family:Arial,sans-serif;color:#172033;padding:36px;line-height:1.5}h1{color:#173c70;margin-bottom:4px}.sub{color:#667085;margin-bottom:28px}.tag{display:inline-block;padding:5px 10px;background:#eef3fa;border-radius:5px;margin:0 6px 18px 0}table{width:100%;border-collapse:collapse}th,td{text-align:left;padding:12px;border:1px solid #d8e0ea;vertical-align:top}th{width:180px;background:#f3f6fa}.foot{margin-top:28px;color:#667085;font-size:12px}@media print{body{padding:0}}
    </style></head><body><h1>IncidentIQ</h1><div class="sub">Incident Report • Generated ${new Date().toLocaleString()}</div><span class="tag">${escapeHtml(incident.id)}</span><span class="tag">${escapeHtml(incident.severity)}</span><span class="tag">${escapeHtml(incident.status)}</span><table>${rows}</table><p class="foot">Demonstration report generated from IncidentIQ prototype data.</p><script>window.onload=()=>window.print();</script></body></html>`);
  reportWindow.document.close();
}

function Incidents({ incidents = [] }) {
  const [search, setSearch] = useState("");
  const [severity, setSeverity] = useState("All");
  const [selectedIncident, setSelectedIncident] = useState(null);

  const filtered = incidents.filter(incident => {
    const term = search.toLowerCase();
    const matchesSearch = [incident.id, incident.title, incident.category, incident.department, incident.reportedBy]
      .some(value => (value || "").toLowerCase().includes(term));
    return matchesSearch && (severity === "All" || incident.severity === severity);
  });

  return (
    <div>
      <div className="welcome">
        <div><h2>Incident Management</h2><p>View, search and monitor all reported incidents.</p></div>
        <span className="badge investigating">{incidents.length} Total Records</span>
      </div>

      <div className="stats-grid">
        <div className="stat-card"><div className="stat-top">Total Incidents <span className="stat-icon blue">◉</span></div><h2>{incidents.length}</h2><small>All recorded incidents</small></div>
        <div className="stat-card"><div className="stat-top">Critical <span className="stat-icon red">⚠</span></div><h2>{incidents.filter(i => i.severity === "Critical").length}</h2><small>Highest priority</small></div>
        <div className="stat-card"><div className="stat-top">Open <span className="stat-icon orange">◷</span></div><h2>{incidents.filter(i => i.status === "Open").length}</h2><small>Awaiting response</small></div>
        <div className="stat-card"><div className="stat-top">Resolved <span className="stat-icon green">✓</span></div><h2>{incidents.filter(i => i.status === "Resolved").length}</h2><small>Completed incidents</small></div>
      </div>

      <div className="panel">
        <div className="panel-heading"><div><h3>Incident Records</h3><p>Search by ID, title, category, department or reporter.</p></div></div>
        <div className="filters">
          <input placeholder="Search incident records..." value={search} onChange={e => setSearch(e.target.value)} />
          <select value={severity} onChange={e => setSeverity(e.target.value)}>
            <option value="All">All Severities</option><option>Critical</option><option>High</option><option>Medium</option><option>Low</option>
          </select>
        </div>
        <div className="table-wrap"><table>
          <thead><tr><th>INCIDENT ID</th><th>TITLE</th><th>CATEGORY</th><th>SEVERITY</th><th>STATUS</th><th>DATE</th><th>ACTION</th></tr></thead>
          <tbody>{filtered.map(incident => (
            <tr key={incident.id}>
              <td>{incident.id}</td><td><strong>{incident.title}</strong></td><td>{incident.category}</td>
              <td><span className={`badge ${incident.severity.toLowerCase()}`}>{incident.severity}</span></td>
              <td><span className={`badge ${incident.status.toLowerCase()}`}>{incident.status}</span></td>
              <td>{incident.date}</td>
              <td><button className="text-btn" onClick={() => setSelectedIncident(incident)}>View Details →</button></td>
            </tr>
          ))}</tbody>
        </table>
        {filtered.length === 0 && <div className="empty">No matching incidents found.</div>}
        </div>
      </div>

      {selectedIncident && <div className="panel incident-detail-panel">
        <div className="panel-heading"><h3>Incident Details</h3><button className="text-btn" onClick={() => setSelectedIncident(null)}>✕ Close</button></div>
        <h2>{selectedIncident.title}</h2>
        <div className="incident-meta">
          <span>ID: {selectedIncident.id}</span><span>Category: {selectedIncident.category}</span><span>Severity: {selectedIncident.severity}</span><span>Status: {selectedIncident.status}</span><span>Date: {selectedIncident.date}</span>
        </div>
        <p style={{ marginTop: 18, color: "#9aa9bf" }}>{selectedIncident.description || "No description available."}</p>
        {selectedIncident.department && <p className="demo-note">Department: {selectedIncident.department} | Reported by: {selectedIncident.reportedBy}</p>}

        <div className="timeline-section">
          <h3>Incident Timeline</h3>
          <p className="demo-note">Illustrative workflow based on the incident's current status.</p>
          <div className="incident-timeline">
            {buildTimeline(selectedIncident).map((stage, index) => (
              <div className={`timeline-event ${stage.done ? "completed" : "pending"}`} key={stage.title}>
                <div className="timeline-marker">{stage.done ? "✓" : index + 1}</div>
                <div><strong>{stage.title}</strong><p>{stage.detail}</p></div>
              </div>
            ))}
          </div>
        </div>

        <button className="primary-btn" onClick={() => downloadIncidentReport(selectedIncident)}>
          Download / Print PDF Report ↓
        </button>
        <p className="demo-note">Choose “Save as PDF” in your browser's print destination to download a PDF copy.</p>
      </div>}
      <p className="demo-note">Includes predefined sample records and reports saved in this browser.</p>
    </div>
  );
}

export default Incidents;
