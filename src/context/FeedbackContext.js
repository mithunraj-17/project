import React, { createContext, useState } from "react";

export const FeedbackContext = createContext();

export const FeedbackProvider = ({ children }) => {
  const [feedbacks, setFeedbacks] = useState([]);
  const [selectedFeedback, setSelectedFeedback] = useState(null);

  const addFeedback = (feedback) => {
    setFeedbacks(prev => [...prev, feedback]);
  };

  const updateFeedback = (updatedFeedback) => {
    setFeedbacks(prev =>
      prev.map(fb => (fb.id === updatedFeedback.id ? updatedFeedback : fb))
    );
  };

  const removeFeedback = (id) => {
    setFeedbacks(prev => prev.filter(fb => fb.id !== id));
  };

  return (
    <FeedbackContext.Provider
      value={{
        feedbacks,
        selectedFeedback,
        setSelectedFeedback,
        addFeedback,
        updateFeedback,
        removeFeedback,
      }}
    >
      {children}
    </FeedbackContext.Provider>
  );
};
