import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getFeedbackById } from "../api/feedbackApi";

const FeedbackDetails = () => {
  const { id } = useParams();
  const [feedback, setFeedback] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      const data = await getFeedbackById(id);
      setFeedback(data);
    };
    fetchData();
  }, [id]);

  if (!feedback) return <p>Loading...</p>;

  return (
    <div className="feedback-details">
      <h2>Feedback Details</h2>
      <p>User ID: {feedback.userId}</p>
      <p>Product ID: {feedback.productId}</p>
      <p>Rating: {feedback.rating}</p>
      <p>Comment: {feedback.comment}</p>
      <p>Category: {feedback.category}</p>
      <p>Status: {feedback.status}</p>
      <p>Created At: {new Date(feedback.createdAt).toLocaleString()}</p>
    </div>
  );
};

export default FeedbackDetails;
