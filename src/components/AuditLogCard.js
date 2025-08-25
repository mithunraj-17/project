export default function AuditLogCard({ log }) {
  return (
    <div style={{
      border: "1px solid #999",
      padding: "10px",
      marginBottom: "8px",
      borderRadius: "5px",
      backgroundColor: "#f9f9f9"
    }}>
      <p><strong>Admin:</strong> {log.admin.username}</p>
      <p><strong>Action:</strong> {log.action}</p>
      <p><strong>Feedback ID:</strong> {log.feedback.id}</p>
      <p><strong>Old Value:</strong> {log.oldValue}</p>
      <p><strong>New Value:</strong> {log.newValue}</p>
      <p><strong>Timestamp:</strong> {new Date(log.timestamp).toLocaleString()}</p>
    </div>
  );
}
