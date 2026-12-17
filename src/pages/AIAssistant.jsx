import { useState } from "react";

const suggestions = [
    "How should I respond to a phishing attack?",
    "What should I do during a ransomware incident?",
    "How can I prevent server downtime?",
    "Explain incident severity levels.",
];

function getResponse(message) {
    const text = message.toLowerCase();

    if (text.includes("phishing")) {
        return "PHISHING RESPONSE PLAN\n\n1. Do not click suspicious links or attachments.\n2. Report the suspicious email to the security team.\n3. Block the sender and investigate affected accounts.\n4. Reset compromised passwords.\n5. Enable multi-factor authentication.\n\nPriority: High";
    }

    if (text.includes("ransomware")) {
        return "RANSOMWARE RESPONSE PLAN\n\n1. Isolate affected devices from the network.\n2. Notify the IT security team.\n3. Preserve evidence for investigation.\n4. Check backup availability.\n5. Restore systems using verified backups.\n\nPriority: Critical";
    }

    if (text.includes("server")) {
        return "SERVER INCIDENT RESPONSE\n\n1. Check server availability and system logs.\n2. Identify affected applications.\n3. Investigate recent configuration changes.\n4. Contact the infrastructure team.\n5. Restore services and monitor performance.\n\nPriority: High";
    }

    if (text.includes("severity") || text.includes("levels")) {
        return "INCIDENT SEVERITY LEVELS\n\n🔴 Critical: Major business disruption or serious security impact.\n\n🟠 High: Significant service or security impact.\n\n🟡 Medium: Limited impact requiring investigation.\n\n🟢 Low: Minor issue with limited operational impact.\n\nAlways assess the actual business impact before assigning severity.";
    }

    if (text.includes("data breach") || text.includes("data leak")) {
        return "DATA BREACH RESPONSE PLAN\n\n1. Restrict unauthorized access.\n2. Identify affected systems and information.\n3. Preserve investigation evidence.\n4. Notify the appropriate security and privacy teams.\n5. Follow organizational notification procedures.\n6. Review access controls and prevent recurrence.\n\nPriority: Critical";
    }

    if (text.includes("incident")) {
        return "GENERAL INCIDENT RESPONSE\n\n1. Identify and report the incident.\n2. Assign an appropriate severity level.\n3. Contain the affected systems or process.\n4. Investigate the root cause.\n5. Apply corrective actions.\n6. Verify recovery and document the incident.\n\nRemember to follow your organization's incident response policy.";
    }

    return "I can help with incident response guidance, cybersecurity threats, phishing attacks, ransomware, server outages, data breaches and incident severity.\n\nTry asking me about one of these topics for a more specific response.";
}

function AIAssistant() {
    const [messages, setMessages] = useState([
        {
            role: "assistant",
            text: "Hello! I'm the IncidentIQ Response Assistant. 👋\n\nI can provide guidance on cybersecurity incidents, IT failures and organizational incident response.\n\nHow can I help you today?",
        },
    ]);

    const [input, setInput] = useState("");

    const sendMessage = (message) => {
        const question = message.trim();

        if (!question) return;

        const userMessage = {
            role: "user",
            text: question,
        };

        const assistantMessage = {
            role: "assistant",
            text: getResponse(question),
        };

        setMessages((previous) => [
            ...previous,
            userMessage,
            assistantMessage,
        ]);

        setInput("");
    };

    const handleSubmit = (event) => {
        event.preventDefault();
        sendMessage(input);
    };

    return (
        <div className="page-container">
            <div className="page-heading">
                <div>
                    <h1>AI Response Assistant</h1>
                    <p>
                        Get instant educational guidance for organizational
                        incidents and security situations.
                    </p>
                </div>

                <span className="badge badge-success">Assistant Online</span>
            </div>

            <div className="assistant-layout">
                <div className="assistant-chat panel">
                    <div className="assistant-heading">
                        <div className="assistant-avatar">🤖</div>

                        <div>
                            <h2>IncidentIQ Assistant</h2>
                            <p>Incident response guidance</p>
                        </div>
                    </div>

                    <div className="chat-messages">
                        {messages.map((message, index) => (
                            <div
                                key={index}
                                className={`chat-message ${message.role}`}
                            >
                                <strong>
                                    {message.role === "user" ? "You" : "IncidentIQ"}
                                </strong>

                                <p>{message.text}</p>
                            </div>
                        ))}
                    </div>

                    <form className="chat-input" onSubmit={handleSubmit}>
                        <input
                            type="text"
                            value={input}
                            onChange={(event) => setInput(event.target.value)}
                            placeholder="Ask about an incident..."
                        />

                        <button type="submit" className="primary-btn">
                            Send
                        </button>
                    </form>
                </div>

                <div className="assistant-sidebar panel">
                    <h2>Suggested Questions</h2>

                    <p>Choose a topic to start a conversation.</p>

                    <div className="suggestions">
                        {suggestions.map((suggestion, index) => (
                            <button
                                key={index}
                                onClick={() => sendMessage(suggestion)}
                            >
                                {suggestion}
                            </button>
                        ))}
                    </div>

                    <div className="assistant-tip">
                        <h3>💡 Response Tip</h3>
                        <p>
                            Always verify recommendations with your organization's
                            security team and incident response procedures.
                        </p>
                    </div>
                </div>
            </div>

            <div className="notice-box">
                <strong>Prototype limitation:</strong> This assistant uses
                predefined, rule-based responses. It is not connected to a
                real AI model, external services or organizational systems.
            </div>
        </div>
    );
}

export default AIAssistant;