import React, { useState } from "react";
import { submitFeedback } from "../api/feedbackApi";
import "./FeedbackSubmit.css";


const FeedbackSubmit = () => {
  const [form, setForm] = useState({ userId: "", productId: "", rating: 0, comment: "", category: "" });
  const [message, setMessage] = useState("");

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    try {
       await submitFeedback(form);
      setMessage("Feedback submitted successfully!");
      setForm({ userId: "", productId: "", rating: 0, comment: "", category: "" });
    } catch (err) {
      setMessage(err.response?.data?.message || "Submission failed");
    }
  };

  return (
    <div className="feedback-submit">
      <h2>Submit Feedback</h2>
      <form onSubmit={handleSubmit}>
        <input name="userId" placeholder="User ID" value={form.userId} onChange={handleChange} required />
        <input name="productId" placeholder="Product ID" value={form.productId} onChange={handleChange} required />
        <input name="rating" type="number" placeholder="Rating" value={form.rating} onChange={handleChange} min="0" max="5" required />
        <textarea name="comment" placeholder="Comment" value={form.comment} onChange={handleChange} />
        <input name="category" placeholder="Category" value={form.category} onChange={handleChange} />
        <button type="submit">Submit</button>
      </form>
      {message && <p>{message}</p>}
    </div>
  );
};

export default FeedbackSubmit;
