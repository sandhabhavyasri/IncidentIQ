import { useState } from "react";
import { saveReportedIncident } from "../incidentStore";

function ReportIncident({ onIncidentAdded }) {
  const [form, setForm] = useState({
    title: "", category: "Cybersecurity", severity: "Medium",
    department: "", description: "", reportedBy: ""
  });
  const [submitted, setSubmitted] = useState(false);
  const [incidentId, setIncidentId] = useState("");

  function handleChange(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  function handleSubmit(event) {
    event.preventDefault();
    const newIncident = {
      ...form,
      id: "INC-" + Date.now().toString().slice(-6),
      status: "Open",
      date: new Date().toLocaleDateString("en-GB", {
        day: "2-digit", month: "short", year: "numeric"
      }),
      time: "Just now"
    };

    saveReportedIncident(newIncident);
    setIncidentId(newIncident.id);
    setSubmitted(true);
    onIncidentAdded?.();
    setForm({
      title: "", category: "Cybersecurity", severity: "Medium",
      department: "", description: "", reportedBy: ""
    });
  }

  return (
    <div>
      <div className="welcome">
        <div><h2>Report New Incident</h2><p>Submit a new cybersecurity, IT or operational incident.</p></div>
        <span className="badge investigating">INCIDENT REPORTING</span>
      </div>

      {submitted && (
        <div className="panel">
          <span className="badge low">✓ SUCCESS</span>
          <h3 style={{ marginTop: 15 }}>Incident Reported Successfully!</h3>
          <p style={{ marginTop: 10, color: "#8fa4c1" }}>Your incident reference number is:</p>
          <h2 style={{ color: "#62a5ff", marginTop: 10 }}>{incidentId}</h2>
          <p className="demo-note">Your report is saved and is now available in Dashboard and All Incidents.</p>
          <button className="primary-btn" style={{ marginTop: 15 }} onClick={() => setSubmitted(false)}>Report Another Incident</button>
        </div>
      )}

      <div className="panel form-panel">
        <h3>Incident Information</h3>
        <p>Provide accurate details to support incident investigation.</p>
        <form onSubmit={handleSubmit}>
          <label>Incident Title *</label>
          <input name="title" value={form.title} onChange={handleChange} placeholder="Example: Suspicious login activity" required />
          <label>Incident Category *</label>
          <select name="category" value={form.category} onChange={handleChange}>
            <option>Cybersecurity</option><option>IT Infrastructure</option><option>Data Security</option><option>Operational</option><option>Workplace Safety</option><option>Network Security</option><option>Other</option>
          </select>
          <label>Severity Level *</label>
          <select name="severity" value={form.severity} onChange={handleChange}>
            <option>Critical</option><option>High</option><option>Medium</option><option>Low</option>
          </select>
          <label>Department *</label>
          <input name="department" value={form.department} onChange={handleChange} placeholder="Example: IT Department" required />
          <label>Reported By *</label>
          <input name="reportedBy" value={form.reportedBy} onChange={handleChange} placeholder="Enter your name" required />
          <label>Incident Description *</label>
          <textarea name="description" rows="6" value={form.description} onChange={handleChange} placeholder="Describe what happened, when it happened and its possible impact..." required />
          <button className="primary-btn" type="submit">Submit Incident →</button>
        </form>
      </div>
      <p className="demo-note">Prototype: Incident reports are stored in this browser using local storage.</p>
    </div>
  );
}

export default ReportIncident;
