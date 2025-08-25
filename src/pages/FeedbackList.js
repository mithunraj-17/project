// src/pages/FeedbackList.jsx
import React, { useEffect, useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import FeedbackCard from "../components/FeedbackCard";
import { getAllFeedback, updateFeedbackStatus, deleteFeedback } from "../api/feedbackApi";

const FeedbackList = () => {
  const { user } = useContext(AuthContext);
  const [feedbacks, setFeedbacks] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    if (!user?.token) return;

    const fetchFeedbacks = async () => {
      try {
        const data = await getAllFeedback(0, 100, "id", "asc", user.token);
        setFeedbacks(data.content || data);
      } catch (err) {
        console.error("Failed to fetch feedbacks:", err);
      }
    };

    fetchFeedbacks();
  }, [user]);

  const handleStatusChange = async (id, status) => {
    try {
      await updateFeedbackStatus(id, status, user.token);
      setFeedbacks(prev => prev.map(f => f.id === id ? { ...f, status } : f));
    } catch (err) {
      console.error("Failed to update status:", err);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteFeedback(id, user.token);
      setFeedbacks(prev => prev.filter(f => f.id !== id));
    } catch (err) {
      console.error("Failed to delete feedback:", err);
    }
  };

  const filteredFeedbacks = feedbacks.filter(
    f => f.user?.toLowerCase().includes(search.toLowerCase()) ||
         f.comment?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <h2>All Feedback</h2>
      <input
        type="text"
        placeholder="Search feedback..."
        value={search}
        onChange={e => setSearch(e.target.value)}
        style={{ marginBottom: "15px", padding: "5px", width: "300px" }}
      />
      {filteredFeedbacks.length === 0 ? (
        <p>No feedbacks found.</p>
      ) : (
        filteredFeedbacks.map(f => (
          <FeedbackCard
            key={f.id}
            feedback={f}
            onStatusChange={handleStatusChange}
            onDelete={handleDelete}
          />
        ))
      )}
    </div>
  );
};

export default FeedbackList;
