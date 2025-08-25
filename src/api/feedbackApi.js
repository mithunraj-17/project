// src/api/feedbackApi.js
import axios from "axios";
import { FEEDBACK_URLS } from "../utils/constants";

// Submit feedback (public)
export const submitFeedback = async (feedback) => {
  const response = await axios.post(FEEDBACK_URLS.SUBMIT, feedback);
  return response.data;
};

// Get all feedback (admin, with pagination/sorting)
export const getAllFeedback = async (page = 0, size = 10, sortBy = "id", sortDir = "asc", token) => {
  const response = await axios.get(`${FEEDBACK_URLS.ADMIN}?page=${page}&size=${size}&sortBy=${sortBy}&sortDir=${sortDir}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.data;
};

// Get user details by ID (admin)
export const getUserById = async (userId, token) => {
  const response = await axios.get(`${FEEDBACK_URLS.ADMIN}/user/${userId}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.data;
};


// Update feedback status
export const updateFeedbackStatus = async (id, status, token) => {
  const response = await axios.put(`${FEEDBACK_URLS.ADMIN}/${id}/status`, { status }, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.data;
};

// Delete feedback
export const deleteFeedback = async (id, token, username) => {
  try {
    const response = await axios.delete(`${FEEDBACK_URLS.ADMIN}/${id}`, {
      headers: { 
        Authorization: `Bearer ${token}`,
        username: username   // 👈 required by backend
      },
    });
    return response.data;
  } catch (error) {
    console.error("Error deleting feedback:", error);
    throw error.response?.data || error;
  }
};




// Dashboard endpoints
export const getTotalFeedback = async (token) => {
  const response = await axios.get(`${FEEDBACK_URLS.ADMIN}/dashboard/total`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.data;
};

export const getStatusDistribution = async (token) => {
  const response = await axios.get(`${FEEDBACK_URLS.ADMIN}/dashboard/status`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.data;
};

export const getAverageRating = async (token) => {
  const response = await axios.get(`${FEEDBACK_URLS.ADMIN}/dashboard/average-rating`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.data;
};

export const getCategoryDistribution = async (token) => {
  const response = await axios.get(`${FEEDBACK_URLS.ADMIN}/dashboard/category`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.data;
};
