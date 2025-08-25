import React, { useEffect, useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import FeedbackCard from "../components/FeedbackCard";
import {
  getAllFeedback,
  updateFeedbackStatus,
  deleteFeedback,
  getUserById,
  getTotalFeedback
} from "../api/feedbackApi";
import "./AdminDashboard.css"; // ✅ import CSS

const AdminDashboard = () => {
  const { user } = useContext(AuthContext);
  const [feedbacks, setFeedbacks] = useState([]);
  const [total, setTotal] = useState(0);
  const [search, setSearch] = useState("");

  // Fetch total feedback and all feedbacks
  useEffect(() => {
    if (!user?.token) return;

    const fetchData = async () => {
      try {
        const totalCount = await getTotalFeedback(user.token);
        setTotal(totalCount);

        const allFeedback = await getAllFeedback(0, 100, "id", "asc", user.token);
        setFeedbacks(allFeedback.content || allFeedback);
      } catch (err) {
        console.error("Failed to fetch data:", err);
      }
    };

    fetchData();
  }, [user]);

  // Update feedback status
  const handleStatusChange = async (id, status) => {
    try {
      await updateFeedbackStatus(id, status, user.token);
      setFeedbacks(prev =>
        prev.map(f => (f.id === id ? { ...f, status } : f))
      );
    } catch (err) {
      console.error("Failed to update status:", err);
    }
  };

  // Delete feedback
  const handleDelete = async (id) => {
  try {
    await deleteFeedback(id, user.token, user.username); // pass username
    setFeedbacks(prev => prev.filter(f => f.id !== id));
  } catch (err) {
    console.error("Failed to delete feedback:", err);
  }
};


  // Fetch user details for a feedback
  const handleUserClick = async (userId) => {
    try {
      const userData = await getUserById(userId, user.token);
      alert(`User Info:\nName: ${userData.name}\nEmail: ${userData.email}`);
    } catch (err) {
      console.error("Failed to fetch user:", err);
    }
  };

  // Search filter
  const filteredFeedbacks = feedbacks.filter(
    f =>
      f.userId?.toLowerCase().includes(search.toLowerCase()) ||
      f.comment?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="admin-dashboard">
      <h2>Admin Dashboard</h2>
      <p>
        <strong>Total Feedback:</strong> {total}
      </p>

      <div className="search-box">
        <input
          type="text"
          placeholder="Search feedback..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {filteredFeedbacks.length === 0 ? (
        <p className="no-feedback">No feedback found.</p>
      ) : (
        <div className="feedback-list">
          {filteredFeedbacks.map(f => (
            <FeedbackCard
              key={f.id}
              feedback={f}
              onStatusChange={handleStatusChange}
              onDelete={handleDelete}
              onUserClick={handleUserClick}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
