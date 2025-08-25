// src/utils/constants.js

export const API_BASE_URL = "http://localhost:8080/api";

// Auth endpoints
export const AUTH_URLS = {
  LOGIN: `${API_BASE_URL}/auth/login`,
  REGISTER: `${API_BASE_URL}/auth/register`,
};

// Feedback endpoints
export const FEEDBACK_URLS = {
  SUBMIT: `${API_BASE_URL}/feedback/submit`,
  ADMIN: `${API_BASE_URL}/feedback/admin`,
};

// Audit endpoints
export const AUDIT_URLS = {
  LOGS: `${API_BASE_URL}/audit/logs`,
  BY_ADMIN: (username) => `${API_BASE_URL}/audit/logs/admin/${username}`,
  BY_ACTION: (action) => `${API_BASE_URL}/audit/logs/action/${action}`,
};

// Feedback statuses
export const FEEDBACK_STATUS = {
  PENDING: "PENDING",
  APPROVED: "APPROVED",
  REJECTED: "REJECTED",
};
