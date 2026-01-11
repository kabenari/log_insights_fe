import { useState } from "react";
import "./App.css";

type Log = {
  level: string;
  message: string;
  aiRootCause: string;
};

function App() {
  const [search, setSearch] = useState("");
  const [levelFilter, setLevelFilter] = useState("ALL");

  const logs: Log[] = [
    {
      level: "ERROR",
      message: "Database connection timeout",
      aiRootCause: "Database was under heavy load",
    },
    {
      level: "CRITICAL",
      message: "Payment service crashed",
      aiRootCause: "Null pointer exception in payment handler",
    },
    {
      level: "ERROR",
      message: "User authentication failed",
      aiRootCause: "Invalid JWT token format",
    },
  ];

  const filteredLogs = logs.filter((log) => {
    const matchesSearch = log.message
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesLevel =
      levelFilter === "ALL" || log.level === levelFilter;

    return matchesSearch && matchesLevel;
  });

  return (
    <div className="container">
      <header className="header">
        <h1>Log Insights Dashboard</h1>
        <p>AI-powered error analysis</p>
      </header>

      <div className="controls">
        <input
          type="text"
          placeholder="Search logs..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={levelFilter}
          onChange={(e) => setLevelFilter(e.target.value)}
        >
          <option value="ALL">All</option>
          <option value="ERROR">Error</option>
          <option value="CRITICAL">Critical</option>
        </select>
      </div>

      <div className="logs">
        {filteredLogs.length === 0 && (
          <p className="empty">No logs found</p>
        )}

        {filteredLogs.map((log, index) => (
          <div key={index} className="log-card">
            <span className={`level ${log.level.toLowerCase()}`}>
              {log.level}
            </span>

            <p className="message">{log.message}</p>

            <p className="ai">
              <strong>AI Root Cause:</strong> {log.aiRootCause}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
