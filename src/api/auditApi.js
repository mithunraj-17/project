import axios from "axios";
const API_URL = "http://localhost:8080/api/audit";

export const getAllLogs = (token) =>
  axios.get(`${API_URL}/logs`, {
    headers: { Authorization: `Bearer ${token}` },
  });

export const getLogsByAdmin = (username, token) =>
  axios.get(`${API_URL}/logs/admin/${username}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
