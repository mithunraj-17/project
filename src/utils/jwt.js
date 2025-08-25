// src/utils/jwt.js

// Save token to localStorage
export const setToken = (token) => {
  localStorage.setItem("fmsToken", token);
};

// Get token from localStorage
export const getToken = () => {
  return localStorage.getItem("fmsToken");
};

// Remove token (logout)
export const removeToken = () => {
  localStorage.removeItem("fmsToken");
};

// Decode basic JWT payload (optional)
export const parseJwt = (token) => {
  if (!token) return null;
  try {
    const base64Payload = token.split(".")[1];
    const payload = atob(base64Payload);
    return JSON.parse(payload);
  } catch (e) {
    console.error("Invalid token", e);
    return null;
  }
};
