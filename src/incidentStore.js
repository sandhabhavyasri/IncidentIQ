export const SAMPLE_INCIDENTS = [
  { id: "INC-1024", title: "Suspicious Login Activity", category: "Cybersecurity", severity: "Critical", status: "Investigating", date: "17 Dec 2026", time: "10 minutes ago", description: "Unusual login activity detected." },
  { id: "INC-1023", title: "Production Server Outage", category: "IT Infrastructure", severity: "High", status: "Open", date: "17 Dec 2026", time: "25 minutes ago", description: "Production server is unavailable." },
  { id: "INC-1022", title: "Unauthorized File Access", category: "Data Security", severity: "Medium", status: "Investigating", date: "16 Dec 2026", time: "1 hour ago", description: "Unexpected access to a restricted file." },
  { id: "INC-1021", title: "Network Connectivity Issue", category: "IT Infrastructure", severity: "Low", status: "Resolved", date: "16 Dec 2026", time: "3 hours ago", description: "Temporary network connectivity issue." },
  { id: "INC-1020", title: "Phishing Email Campaign", category: "Cybersecurity", severity: "Critical", status: "Open", date: "15 Dec 2026", time: "Yesterday", description: "Employees received suspicious emails." },
  { id: "INC-1019", title: "Employee Access Issue", category: "Operational", severity: "Medium", status: "Resolved", date: "14 Dec 2026", time: "2 days ago", description: "An employee could not access a work resource." }
];

const STORAGE_KEY = "incidentIQ_reports";

export function getAllIncidents() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    return [...saved, ...SAMPLE_INCIDENTS];
  } catch {
    return SAMPLE_INCIDENTS;
  }
}

export function saveReportedIncident(incident) {
  const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
  localStorage.setItem(STORAGE_KEY, JSON.stringify([incident, ...saved]));
}
