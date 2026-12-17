import { useEffect, useState } from "react";
import "./App.css";

const scenarios = [
  {
    title: "Phishing Campaign",
    description: "Multiple employees received suspicious emails requesting their company login credentials.",
    category: "Cybersecurity",
    severity: "High",
    risk: 85
  },
  {
    title: "Ransomware Attack",
    description: "Company computers are showing ransomware messages and employees cannot access important files.",
    category: "Cybersecurity",
    severity: "Critical",
    risk: 98
  },
  {
    title: "Server Outage",
    description: "The company server crashed and several business applications are unavailable.",
    category: "IT Infrastructure",
    severity: "High",
    risk: 82
  },
  {
    title: "Unauthorized Access",
    description: "An unknown user attempted to access a restricted company account.",
    category: "Cybersecurity",
    severity: "High",
    risk: 88
  },
  {
    title: "Network Failure",
    description: "The internal network is unavailable across multiple departments.",
    category: "IT Infrastructure",
    severity: "Medium",
    risk: 65
  },
  {
    title: "Equipment Failure",
    description: "Critical production equipment stopped working and operations are delayed.",
    category: "Operational",
    severity: "Medium",
    risk: 58
  }
];

const initialIncidents = [
  {
    id: 1001,
    title: "Suspicious Login Activity",
    category: "Cybersecurity",
    severity: "High",
    status: "Investigating",
    description: "Multiple failed login attempts detected on an employee account.",
    department: "IT Department",
    date: new Date().toISOString(),
    risk: 82,
    timeline: ["Incident reported", "Investigation started"],
    recommendations: ["Reset affected account password", "Enable multi-factor authentication"]
  },
  {
    id: 1002,
    title: "Application Server Downtime",
    category: "IT Infrastructure",
    severity: "Medium",
    status: "Open",
    description: "Internal application server is responding slowly.",
    department: "Infrastructure",
    date: new Date(Date.now() - 86400000).toISOString(),
    risk: 55,
    timeline: ["Incident reported"],
    recommendations: ["Check server resources", "Review application logs"]
  },
  {
    id: 1003,
    title: "Production Equipment Failure",
    category: "Operational",
    severity: "Critical",
    status: "Resolved",
    description: "Production equipment stopped during normal operations.",
    department: "Operations",
    date: new Date(Date.now() - 172800000).toISOString(),
    risk: 92,
    timeline: ["Incident reported", "Maintenance team notified", "Equipment restored"],
    recommendations: ["Inspect equipment", "Schedule preventive maintenance"]
  }
];

function analyzeIncident(title, description, category) {
  const text = `${title} ${description}`.toLowerCase();
  let severity = "Low";
  let risk = 25;
  let recommendations = [];

  if (/ransomware|data breach|stolen|critical|multiple systems/.test(text)) {
    severity = "Critical";
    risk = 95;
  } else if (/phishing|unauthorized|attack|malware|server down|outage/.test(text)) {
    severity = "High";
    risk = 82;
  } else if (/failure|error|slow|suspicious|network/.test(text)) {
    severity = "Medium";
    risk = 58;
  }

  if (category === "Cybersecurity") {
    recommendations = [
      "Isolate affected devices if compromise is suspected.",
      "Review access logs and suspicious account activity.",
      "Reset affected credentials and enable MFA.",
      "Notify the cybersecurity response team."
    ];
  } else if (category === "IT Infrastructure") {
    recommendations = [
      "Check server and network availability.",
      "Review system logs for the root cause.",
      "Notify the infrastructure support team.",
      "Verify service recovery after corrective action."
    ];
  } else {
    recommendations = [
      "Inform the responsible operations team.",
      "Secure the affected area or equipment.",
      "Identify the root cause of the incident.",
      "Document corrective and preventive actions."
    ];
  }

  return { severity, risk, recommendations };
}

function App() {
  const [page, setPage] = useState("Dashboard");
  const [incidents, setIncidents] = useState(() => {
    try {
      const saved = localStorage.getItem("incidentiq-data");
      return saved ? JSON.parse(saved) : initialIncidents;
    } catch {
      return initialIncidents;
    }
  });

  const [selected, setSelected] = useState(null);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [notification, setNotification] = useState("");

  useEffect(() => {
    localStorage.setItem("incidentiq-data", JSON.stringify(incidents));
  }, [incidents]);

  function notify(message) {
    setNotification(message);
    setTimeout(() => setNotification(""), 3000);
  }

  function addIncident(data) {
    const analysis = analyzeIncident(data.title, data.description, data.category);

    const newIncident = {
      id: Date.now(),
      ...data,
      ...analysis,
      status: "Open",
      date: new Date().toISOString(),
      timeline: ["Incident reported", "Initial analysis completed"],
    };

    setIncidents(previous => [newIncident, ...previous]);
    setPage("Incidents");
    notify("Incident successfully reported!");
  }

  function updateStatus(id, status) {
    setIncidents(previous =>
      previous.map(item =>
        item.id === id
          ? {
            ...item,
            status,
            timeline: [...item.timeline, `Status changed to ${status}`]
          }
          : item
      )
    );

    if (selected?.id === id) {
      setSelected(previous => ({
        ...previous,
        status,
        timeline: [...previous.timeline, `Status changed to ${status}`]
      }));
    }

    notify("Incident status updated.");
  }

  function deleteIncident(id) {
    if (!window.confirm("Are you sure you want to delete this incident?")) return;
    setIncidents(previous => previous.filter(item => item.id !== id));
    setSelected(null);
    notify("Incident deleted.");
  }

  function openIncident(item) {
    setSelected(item);
    setPage("Incident Details");
  }

  function printReport(item) {
    const reportWindow = window.open("", "_blank");
    if (!reportWindow) {
      notify("Please allow pop-ups to generate the report.");
      return;
    }

    reportWindow.document.write(`
      <html>
      <head>
        <title>IncidentIQ Report - ${item.id}</title>
        <style>
          body{font-family:Arial;padding:35px;color:#172033}
          h1{color:#4338ca}
          .box{border:1px solid #ddd;padding:18px;margin:15px 0;border-radius:8px}
          li{margin:8px 0}
        </style>
      </head>
      <body>
        <h1>IncidentIQ</h1>
        <h2>Incident Response Report</h2>
        <div class="box">
          <h3>${escapeHTML(item.title)}</h3>
          <p><b>Incident ID:</b> ${item.id}</p>
          <p><b>Category:</b> ${escapeHTML(item.category)}</p>
          <p><b>Severity:</b> ${item.severity}</p>
          <p><b>Status:</b> ${item.status}</p>
          <p><b>Department:</b> ${escapeHTML(item.department)}</p>
          <p><b>Risk Score:</b> ${item.risk}/100</p>
          <p><b>Date:</b> ${new Date(item.date).toLocaleString()}</p>
          <p><b>Description:</b> ${escapeHTML(item.description)}</p>
        </div>
        <div class="box">
          <h3>Recommended Actions</h3>
          <ul>${item.recommendations.map(r => `<li>${escapeHTML(r)}</li>`).join("")}</ul>
        </div>
        <div class="box">
          <h3>Incident Timeline</h3>
          <ul>${item.timeline.map(t => `<li>${escapeHTML(t)}</li>`).join("")}</ul>
        </div>
        <p>Generated by IncidentIQ Incident Response Platform</p>
        <script>window.onload=()=>window.print();</script>
      </body>
      </html>
    `);
    reportWindow.document.close();
  }

  const navItems = [
    ["Dashboard", "▦"],
    ["Incidents", "◉"],
    ["Report Incident", "＋"],
    ["Simulation Lab", "⚡"],
    ["Threat Monitoring", "◈"],
    ["Risk Intelligence", "◉"],
    ["Analytics", "▥"],
    ["AI Assistant", "✦"]
  ];

  const activeIncidents = incidents.filter(i => i.status !== "Resolved").length;
  const criticalIncidents = incidents.filter(i => i.severity === "Critical" && i.status !== "Resolved").length;
  const resolvedIncidents = incidents.filter(i => i.status === "Resolved").length;

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">I</div>
          <div>
            <h2>IncidentIQ</h2>
            <span>RESPONSE CENTER</span>
          </div>
        </div>

        <div className="workspace-label">WORKSPACE</div>

        <nav>
          {navItems.map(([name, icon]) => (
            <button
              key={name}
              className={`nav-item ${page === name ? "active" : ""}`}
              onClick={() => {
                setPage(name);
                setSelected(null);
              }}
            >
              <span className="nav-icon">{icon}</span>
              {name}
              {name === "Incidents" && activeIncidents > 0 && (
                <span className="nav-count">{activeIncidents}</span>
              )}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="system-status">
            <span className="online-dot"></span>
            All systems operational
          </div>
          <div className="profile">
            <div className="avatar">AD</div>
            <div>
              <strong>Admin User</strong>
              <small>Security Administrator</small>
            </div>
          </div>
        </div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <div>
            <span className="breadcrumb">Workspace / </span>
            <strong>{page}</strong>
          </div>
          <div className="topbar-right">
            <span className="live-label"><span className="online-dot"></span> DEMO ENVIRONMENT</span>
            <div className="top-avatar">AD</div>
          </div>
        </header>

        <div className="content">
          {page === "Dashboard" && (
            <Dashboard
              incidents={incidents}
              active={activeIncidents}
              critical={criticalIncidents}
              resolved={resolvedIncidents}
              onOpen={openIncident}
              onNavigate={setPage}
            />
          )}

          {page === "Incidents" && (
            <Incidents
              incidents={incidents}
              search={search}
              setSearch={setSearch}
              filter={filter}
              setFilter={setFilter}
              onOpen={openIncident}
              onDelete={deleteIncident}
              onNavigate={setPage}
            />
          )}

          {page === "Report Incident" && (
            <ReportIncident onSubmit={addIncident} />
          )}

          {page === "Simulation Lab" && (
            <SimulationLab onSubmit={addIncident} notify={notify} />
          )}

          {page === "Threat Monitoring" && (
            <ThreatMonitoring incidents={incidents} />
          )}

          {page === "Risk Intelligence" && (
            <RiskIntelligence incidents={incidents} />
          )}

          {page === "Analytics" && (
            <Analytics incidents={incidents} />
          )}

          {page === "AI Assistant" && (
            <Assistant incidents={incidents} />
          )}

          {page === "Incident Details" && selected && (
            <IncidentDetails
              incident={incidents.find(i => i.id === selected.id) || selected}
              onBack={() => setPage("Incidents")}
              onUpdate={updateStatus}
              onDelete={deleteIncident}
              onPrint={printReport}
            />
          )}
        </div>

        <footer className="footer">
          IncidentIQ © 2026 <span>•</span> Organizational Incident Response Platform
          <span className="footer-right">Prototype / Demo Version</span>
        </footer>
      </main>

      {notification && <div className="toast">✓ {notification}</div>}
    </div>
  );
}

function PageHeading({ eyebrow, title, description, action }) {
  return (
    <div className="page-heading">
      <div>
        <div className="eyebrow">{eyebrow}</div>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
      {action}
    </div>
  );
}

function Dashboard({ incidents, active, critical, resolved, onOpen, onNavigate }) {
  const recent = incidents.slice(0, 5);

  return (
    <>
      <PageHeading
        eyebrow="OVERVIEW"
        title="Incident Command Center"
        description="Monitor, manage and respond to organizational incidents from one place."
        action={<button className="primary-btn" onClick={() => onNavigate("Report Incident")}>＋ Report Incident</button>}
      />

      <div className="welcome-banner">
        <div>
          <span className="banner-tag">INCIDENTIQ INTELLIGENCE</span>
          <h2>Stay prepared. Respond smarter.</h2>
          <p>Get visibility into incidents, assess risks and coordinate response actions.</p>
          <button className="banner-btn" onClick={() => onNavigate("Simulation Lab")}>Explore Simulation Lab →</button>
        </div>
        <div className="banner-symbol">✦</div>
      </div>

      <div className="stats-grid">
        <StatCard title="Total Incidents" value={incidents.length} icon="◉" color="blue" subtitle="All recorded incidents" />
        <StatCard title="Active Incidents" value={active} icon="◷" color="orange" subtitle="Awaiting resolution" />
        <StatCard title="Critical Incidents" value={critical} icon="⚠" color="red" subtitle="Require urgent attention" />
        <StatCard title="Resolved Incidents" value={resolved} icon="✓" color="green" subtitle="Successfully closed" />
      </div>

      <div className="dashboard-grid">
        <section className="panel recent-panel">
          <div className="panel-heading">
            <div><h3>Recent Incidents</h3><p>Latest activity across your organization</p></div>
            <button className="text-btn" onClick={() => onNavigate("Incidents")}>View all →</button>
          </div>
          {recent.length === 0 ? <EmptyState text="No incidents reported yet." /> : (
            <div className="recent-list">
              {recent.map(item => (
                <button className="recent-item" key={item.id} onClick={() => onOpen(item)}>
                  <span className="incident-symbol">◈</span>
                  <span className="recent-info">
                    <strong>{item.title}</strong>
                    <small>{item.category} · {new Date(item.date).toLocaleDateString()}</small>
                  </span>
                  <SeverityBadge value={item.severity} />
                  <span className="arrow">›</span>
                </button>
              ))}
            </div>
          )}
        </section>

        <section className="panel">
          <div className="panel-heading"><div><h3>Response Overview</h3><p>Current incident distribution</p></div></div>
          <div className="overview-number">{incidents.length}<span> incidents</span></div>
          {["Open", "Investigating", "Resolved"].map(status => {
            const count = incidents.filter(i => i.status === status).length;
            const percent = incidents.length ? (count / incidents.length) * 100 : 0;
            return (
              <div className="progress-row" key={status}>
                <div className="progress-label"><span>{status}</span><strong>{count}</strong></div>
                <div className="progress-track"><div className={`progress-fill ${status.toLowerCase()}`} style={{ width: `${percent}%` }} /></div>
              </div>
            );
          })}
          <button className="secondary-btn full-btn" onClick={() => onNavigate("Analytics")}>View analytics →</button>
        </section>
      </div>

      <div className="quick-grid">
        <QuickCard icon="⚡" title="Simulation Lab" text="Practice incident response scenarios." onClick={() => onNavigate("Simulation Lab")} />
        <QuickCard icon="◈" title="Threat Monitoring" text="Review the incident activity feed." onClick={() => onNavigate("Threat Monitoring")} />
        <QuickCard icon="✦" title="AI Assistant" text="Get rule-based incident guidance." onClick={() => onNavigate("AI Assistant")} />
      </div>
    </>
  );
}

function StatCard({ title, value, icon, color, subtitle }) {
  return (
    <div className="stat-card">
      <div className={`stat-icon ${color}`}>{icon}</div>
      <div className="stat-title">{title}</div>
      <div className="stat-value">{value}</div>
      <div className="stat-subtitle">{subtitle}</div>
    </div>
  );
}

function QuickCard({ icon, title, text, onClick }) {
  return (
    <button className="quick-card" onClick={onClick}>
      <span className="quick-icon">{icon}</span>
      <span><strong>{title}</strong><small>{text}</small></span>
      <span className="arrow">→</span>
    </button>
  );
}

function SeverityBadge({ value }) {
  return <span className={`badge ${value.toLowerCase()}`}>{value}</span>;
}

function StatusBadge({ value }) {
  return <span className={`status-badge ${value.toLowerCase()}`}>{value}</span>;
}

function EmptyState({ text }) {
  return <div className="empty-state">{text}</div>;
}

function Incidents({ incidents, search, setSearch, filter, setFilter, onOpen, onDelete, onNavigate }) {
  const filtered = incidents.filter(item => {
    const matchesSearch = `${item.title} ${item.category} ${item.department}`.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === "All" || item.status === filter;
    return matchesSearch && matchesFilter;
  });

  return (
    <>
      <PageHeading
        eyebrow="INCIDENT MANAGEMENT"
        title="Incident Registry"
        description="Track, investigate and manage all reported incidents."
        action={<button className="primary-btn" onClick={() => onNavigate("Report Incident")}>＋ New Incident</button>}
      />
      <section className="panel">
        <div className="toolbar">
          <input className="search-input" placeholder="⌕  Search incidents..." value={search} onChange={e => setSearch(e.target.value)} />
          <select className="select-input" value={filter} onChange={e => setFilter(e.target.value)}>
            <option>All</option><option>Open</option><option>Investigating</option><option>Resolved</option>
          </select>
        </div>
        {filtered.length === 0 ? <EmptyState text="No matching incidents found." /> : (
          <div className="table-wrap">
            <table>
              <thead><tr><th>INCIDENT</th><th>CATEGORY</th><th>SEVERITY</th><th>STATUS</th><th>RISK</th><th>DATE</th><th>ACTION</th></tr></thead>
              <tbody>
                {filtered.map(item => (
                  <tr key={item.id}>
                    <td><strong>{item.title}</strong><small className="table-sub">ID: {item.id}</small></td>
                    <td>{item.category}</td>
                    <td><SeverityBadge value={item.severity} /></td>
                    <td><StatusBadge value={item.status} /></td>
                    <td><strong>{item.risk}/100</strong></td>
                    <td>{new Date(item.date).toLocaleDateString()}</td>
                    <td><button className="table-action" onClick={() => onOpen(item)}>View</button><button className="delete-action" onClick={() => onDelete(item.id)}>×</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </>
  );
}

function ReportIncident({ onSubmit }) {
  const [form, setForm] = useState({
    title: "", category: "Cybersecurity", description: "", department: ""
  });

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.title.trim() || !form.description.trim() || !form.department.trim()) return;
    onSubmit(form);
    setForm({ title: "", category: "Cybersecurity", description: "", department: "" });
  }

  return (
    <>
      <PageHeading eyebrow="INCIDENT INTAKE" title="Report an Incident" description="Submit an incident for initial assessment and response." />
      <div className="form-layout">
        <form className="panel report-form" onSubmit={handleSubmit}>
          <h3>Incident Information</h3>
          <p className="form-help">Provide accurate details to help the response team investigate.</p>
          <label>Incident Title *</label>
          <input required placeholder="e.g. Suspicious login activity" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} />
          <label>Incident Category *</label>
          <select value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}>
            <option>Cybersecurity</option><option>IT Infrastructure</option><option>Operational</option>
          </select>
          <label>Department *</label>
          <input required placeholder="e.g. IT Department" value={form.department} onChange={e => setForm({ ...form, department: e.target.value })} />
          <label>Incident Description *</label>
          <textarea required rows="6" placeholder="Describe what happened, affected systems and observed impact..." value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} />
          <button className="primary-btn submit-btn" type="submit">Submit & Analyze Incident →</button>
        </form>
        <div className="side-info">
          <div className="info-card"><span className="info-icon">✦</span><h3>Automated Assessment</h3><p>IncidentIQ evaluates the submitted description using built-in rules to estimate severity and risk.</p></div>
          <div className="info-card"><span className="info-icon">✓</span><h3>Response Recommendations</h3><p>Receive suggested actions based on the incident category.</p></div>
          <div className="info-card warning-card"><span>⚠</span><h3>Important</h3><p>This is a demonstration tool. Always follow your organization's official incident response procedures.</p></div>
        </div>
      </div>
    </>
  );
}

function SimulationLab({ onSubmit, notify }) {
  const [selected, setSelected] = useState(null);
  const [result, setResult] = useState(null);

  function runSimulation() {
    if (!selected) {
      notify("Select a scenario first.");
      return;
    }
    const analysis = analyzeIncident(selected.title, selected.description, selected.category);
    setResult({ ...selected, ...analysis });
  }

  function createIncident() {
    onSubmit({
      title: `[SIMULATION] ${selected.title}`,
      category: selected.category,
      description: selected.description,
      department: "Simulation Lab"
    });
  }

  return (
    <>
      <PageHeading eyebrow="PRACTICE & PREPARE" title="Simulation Lab" description="Explore realistic incident scenarios and practice response decisions." />
      <div className="simulation-banner"><span>⚡</span><div><strong>Interactive Response Training</strong><p>Choose a scenario, run the assessment and review recommended actions.</p></div></div>
      <div className="scenario-grid">
        {scenarios.map((scenario, index) => (
          <button key={scenario.title} className={`scenario-card ${selected?.title === scenario.title ? "scenario-selected" : ""}`} onClick={() => { setSelected(scenario); setResult(null); }}>
            <div className="scenario-top"><span className="scenario-icon">{["✉", "▣", "▤", "◈", "⌁", "⚙"][index]}</span><span className="scenario-number">SCENARIO 0{index + 1}</span></div>
            <h3>{scenario.title}</h3><p>{scenario.description}</p>
            <div className="scenario-bottom"><span>{scenario.category}</span><span>→</span></div>
          </button>
        ))}
      </div>
      {selected && (
        <section className="panel simulation-result">
          <h3>Selected Scenario: {selected.title}</h3>
          <p>{selected.description}</p>
          <button className="primary-btn" onClick={runSimulation}>⚡ Run Simulation</button>
          {result && (
            <div className="analysis-result">
              <div className="analysis-top"><div><span className="eyebrow">SIMULATION ASSESSMENT</span><h2>Response Analysis</h2></div><SeverityBadge value={result.severity} /></div>
              <div className="risk-score"><strong>{result.risk}</strong><span>/100 Risk Score</span></div>
              <h4>Recommended Response Actions</h4>
              <ul>{result.recommendations.map((r, i) => <li key={i}>{r}</li>)}</ul>
              <button className="secondary-btn" onClick={createIncident}>Create Demo Incident</button>
            </div>
          )}
        </section>
      )}
    </>
  );
}

function ThreatMonitoring({ incidents }) {
  const activities = incidents.flatMap(item =>
    item.timeline.map((event, index) => ({
      id: `${item.id}-${index}`,
      title: event,
      incident: item.title,
      date: item.date,
      severity: item.severity
    }))
  ).slice(0, 12);

  return (
    <>
      <PageHeading eyebrow="ACTIVITY CENTER" title="Threat Monitoring" description="Review incident-related activities recorded in this demo environment." />
      <div className="monitor-banner"><span className="online-dot"></span><div><strong>Monitoring Feed Active</strong><small>Displaying locally recorded incident activity</small></div><span className="demo-pill">DEMO FEED</span></div>
      <section className="panel">
        <div className="panel-heading"><div><h3>Activity Feed</h3><p>Latest incident events and response updates</p></div><span className="feed-count">{activities.length} EVENTS</span></div>
        {activities.length === 0 ? <EmptyState text="No activity recorded." /> : (
          <div className="activity-list">
            {activities.map(item => (
              <div className="activity-item" key={item.id}>
                <span className="activity-dot"></span>
                <div className="activity-content"><strong>{item.title}</strong><p>{item.incident}</p><small>{new Date(item.date).toLocaleString()}</small></div>
                <SeverityBadge value={item.severity} />
              </div>
            ))}
          </div>
        )}
      </section>
    </>
  );
}

function RiskIntelligence({ incidents }) {
  const active = incidents.filter(i => i.status !== "Resolved");
  const average = active.length ? Math.round(active.reduce((sum, i) => sum + i.risk, 0) / active.length) : 0;
  const categories = ["Cybersecurity", "IT Infrastructure", "Operational"];

  return (
    <>
      <PageHeading eyebrow="RISK ASSESSMENT" title="Risk Intelligence" description="Understand the risk profile of incidents currently recorded in the platform." />
      <div className="risk-highlight"><div><span>AVERAGE ACTIVE RISK SCORE</span><h2>{average}<small>/100</small></h2><p>{average >= 80 ? "Elevated risk — prioritize response." : average >= 50 ? "Moderate risk — monitor and investigate." : "Lower current risk level."}</p></div><div className="risk-circle">{average}</div></div>
      <div className="stats-grid">
        <StatCard title="Critical Severity" value={active.filter(i => i.severity === "Critical").length} icon="⚠" color="red" subtitle="Active critical incidents" />
        <StatCard title="High Severity" value={active.filter(i => i.severity === "High").length} icon="!" color="orange" subtitle="Active high incidents" />
        <StatCard title="Medium Severity" value={active.filter(i => i.severity === "Medium").length} icon="◷" color="blue" subtitle="Active medium incidents" />
        <StatCard title="Low Severity" value={active.filter(i => i.severity === "Low").length} icon="✓" color="green" subtitle="Active low incidents" />
      </div>
      <section className="panel">
        <h3>Risk by Incident Category</h3>
        {categories.map(category => {
          const list = active.filter(i => i.category === category);
          const score = list.length ? Math.round(list.reduce((sum, i) => sum + i.risk, 0) / list.length) : 0;
          return <div className="risk-row" key={category}><div className="progress-label"><span>{category}</span><strong>{score}/100 · {list.length} incidents</strong></div><div className="progress-track"><div className="progress-fill risk-fill" style={{ width: `${score}%` }} /></div></div>;
        })}
      </section>
      <p className="disclaimer">Risk scores are generated using local rule-based demo logic. They are not live threat intelligence or predictive security scores.</p>
    </>
  );
}

function Analytics({ incidents }) {
  const categories = ["Cybersecurity", "IT Infrastructure", "Operational"];
  const max = Math.max(1, ...categories.map(c => incidents.filter(i => i.category === c).length));

  return (
    <>
      <PageHeading eyebrow="PERFORMANCE INSIGHTS" title="Incident Analytics" description="Visualize incident volume, categories and resolution status." />
      <div className="stats-grid">
        <StatCard title="Total Reports" value={incidents.length} icon="▤" color="blue" subtitle="All recorded incidents" />
        <StatCard title="Open" value={incidents.filter(i => i.status === "Open").length} icon="◷" color="orange" subtitle="Awaiting investigation" />
        <StatCard title="Investigating" value={incidents.filter(i => i.status === "Investigating").length} icon="⌕" color="blue" subtitle="Under review" />
        <StatCard title="Resolved" value={incidents.filter(i => i.status === "Resolved").length} icon="✓" color="green" subtitle="Closed incidents" />
      </div>
      <div className="dashboard-grid">
        <section className="panel">
          <h3>Incidents by Category</h3><p className="form-help">Number of recorded incidents in each category</p>
          <div className="bar-chart">
            {categories.map(category => {
              const count = incidents.filter(i => i.category === category).length;
              return <div className="bar-row" key={category}><span>{category}</span><div className="bar-track"><div className="bar-fill" style={{ width: `${count / max * 100}%` }} /></div><strong>{count}</strong></div>;
            })}
          </div>
        </section>
        <section className="panel">
          <h3>Severity Distribution</h3>
          {["Critical", "High", "Medium", "Low"].map(level => {
            const count = incidents.filter(i => i.severity === level).length;
            return <div className="progress-row" key={level}><div className="progress-label"><span>{level}</span><strong>{count}</strong></div><div className="progress-track"><div className={`progress-fill ${level.toLowerCase()}`} style={{ width: `${incidents.length ? count / incidents.length * 100 : 0}%` }} /></div></div>;
          })}
        </section>
      </div>
    </>
  );
}

function Assistant({ incidents }) {
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState([
    { from: "bot", text: "Hello! I'm the IncidentIQ assistant. Ask me about incident response, risk, phishing, ransomware or your incident summary." }
  ]);

  function ask(e) {
    e.preventDefault();
    if (!question.trim()) return;

    const q = question.toLowerCase();
    let answer = "Start by identifying the affected systems, documenting the incident, assessing its severity and notifying the responsible response team. Follow your organization's approved procedures.";

    if (q.includes("phishing")) answer = "Phishing response: do not click suspicious links, report the email, block the sender where appropriate, review affected accounts and reset credentials if compromise is suspected.";
    else if (q.includes("ransomware")) answer = "Ransomware response: activate your incident response plan, isolate affected devices where safe, notify security and IT teams, preserve evidence and follow approved recovery procedures. Do not attempt unapproved recovery actions.";
    else if (q.includes("risk")) answer = `There are ${incidents.filter(i => i.status !== "Resolved").length} active incidents. ${incidents.filter(i => i.severity === "Critical" && i.status !== "Resolved").length} are critical. Prioritize critical incidents first.`;
    else if (q.includes("server") || q.includes("outage")) answer = "For a server outage, check service availability, infrastructure health, recent changes and system logs. Notify the infrastructure team and verify recovery after corrective actions.";
    else if (q.includes("summary") || q.includes("total")) answer = `Current platform summary: ${incidents.length} total incidents, ${incidents.filter(i => i.status !== "Resolved").length} active incidents and ${incidents.filter(i => i.status === "Resolved").length} resolved incidents.`;
    else if (q.includes("status")) answer = "Incident statuses: Open means newly reported; Investigating means the response team is working on it; Resolved means the issue has been addressed and closed.";

    setMessages(previous => [...previous, { from: "user", text: question }, { from: "bot", text: answer }]);
    setQuestion("");
  }

  return (
    <>
      <PageHeading eyebrow="ASSISTED RESPONSE" title="IncidentIQ Assistant" description="Get quick, rule-based guidance for common incident response questions." />
      <div className="assistant-layout">
        <section className="panel chat-panel">
          <div className="chat-heading"><span className="assistant-avatar">✦</span><div><strong>IncidentIQ Assistant</strong><small><span className="online-dot"></span> Ready to help</small></div></div>
          <div className="chat-messages">
            {messages.map((message, index) => <div className={`chat-message ${message.from}`} key={index}><span>{message.from === "bot" ? "✦" : "You"}</span><p>{message.text}</p></div>)}
          </div>
          <form className="chat-input" onSubmit={ask}><input value={question} onChange={e => setQuestion(e.target.value)} placeholder="Ask about an incident..." /><button className="primary-btn">Send ↑</button></form>
        </section>
        <section className="panel suggested-panel"><h3>Suggested Questions</h3>{["How do I respond to phishing?", "What should I do during ransomware?", "Show my incident summary", "How is risk assessed?", "What are incident statuses?"].map(q => <button key={q} onClick={() => setQuestion(q)}>{q} <span>→</span></button>)}</section>
      </div>
      <p className="disclaimer">This assistant uses predefined rules and keyword matching. It is not a live AI service or a substitute for professional incident response.</p>
    </>
  );
}

function IncidentDetails({ incident, onBack, onUpdate, onDelete, onPrint }) {
  return (
    <>
      <PageHeading eyebrow="INCIDENT MANAGEMENT" title="Incident Details" description={`Incident ID: ${incident.id}`} action={<button className="secondary-btn" onClick={onBack}>← Back to Incidents</button>} />
      <div className="details-grid">
        <section className="panel">
          <div className="detail-title"><div><span className="eyebrow">INCIDENT REPORT</span><h2>{incident.title}</h2></div><SeverityBadge value={incident.severity} /></div>
          <p className="detail-description">{incident.description}</p>
          <div className="detail-fields">
            <div><small>Category</small><strong>{incident.category}</strong></div>
            <div><small>Department</small><strong>{incident.department}</strong></div>
            <div><small>Reported Date</small><strong>{new Date(incident.date).toLocaleString()}</strong></div>
            <div><small>Risk Score</small><strong>{incident.risk}/100</strong></div>
          </div>
          <h3>Update Incident Status</h3>
          <div className="status-controls">
            {["Open", "Investigating", "Resolved"].map(status => <button key={status} className={`status-option ${incident.status === status ? "chosen" : ""}`} onClick={() => onUpdate(incident.id, status)}>{status}</button>)}
          </div>
          <div className="detail-actions"><button className="primary-btn" onClick={() => onPrint(incident)}>⇩ Generate Report</button><button className="danger-btn" onClick={() => onDelete(incident.id)}>Delete Incident</button></div>
        </section>
        <div className="detail-side">
          <section className="panel"><h3>Recommended Actions</h3><ul className="recommendation-list">{incident.recommendations.map((r, i) => <li key={i}><span>✓</span>{r}</li>)}</ul></section>
          <section className="panel"><h3>Incident Timeline</h3><div className="timeline">{incident.timeline.map((event, i) => <div className="timeline-item" key={i}><span></span><div><strong>{event}</strong><small>Activity recorded</small></div></div>)}</div></section>
        </div>
      </div>
    </>
  );
}

function escapeHTML(value = "") {
  return String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[character]);
}

export default App;