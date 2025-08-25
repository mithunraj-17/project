import React from "react";
import "./FeedbackCard.css"; // ✅ Import CSS

const FeedbackCard = ({ feedback, onStatusChange, onDelete, onUserClick }) => (
  <div className="feedback-card">
    <p>
      <strong>User ID:</strong>{" "}
      <span className="user-link" onClick={() => onUserClick(feedback.userId)}>
        {feedback.userId}
      </span>
    </p>

    <p><strong>Comment:</strong> {feedback.comment}</p>

    <p>
      <strong>Status:</strong>{" "}
      <select
        className="status-select"
        value={feedback.status}
        onChange={(e) => onStatusChange(feedback.id, e.target.value)}
      >
        <option value="PENDING">PENDING</option>
        <option value="APPROVED">APPROVED</option>
        <option value="REJECTED">REJECTED</option>
      </select>
    </p>

    <button className="delete-btn" onClick={() => onDelete(feedback.id)}>
      Delete
    </button>
  </div>
);

export default FeedbackCard;
