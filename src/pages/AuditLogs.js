import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import axios from "axios";

const AuditLogs = () => {
  const { user } = useContext(AuthContext);
  const [logs, setLogs] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!user?.token) return;

    const fetchLogs = async () => {
      try {
        const res = await axios.get("http://localhost:8080/api/audit/logs", {
          headers: { Authorization: `Bearer ${user.token}` }, // use JWT
        });
        setLogs(res.data);
      } catch (err) {
        console.error("Failed to fetch audit logs:", err);
        setError("You are not authorized to view audit logs.");
      }
    };

    fetchLogs();
  }, [user]);

  return (
    <div>
      <h2>Audit Logs</h2>
      {error && <p style={{ color: "red" }}>{error}</p>}
      {logs.length === 0 ? (
        <p>No logs found.</p>
      ) : (
        logs.map((log) => (
          <div key={log.id}>
            <p>User: {log.admin.username}</p>
            <p>Action: {log.action}</p>
            <p>Date: {new Date(log.timestamp).toLocaleString()}</p>
            <hr />
          </div>
        ))
      )}
    </div>
  );
};

export default AuditLogs;
