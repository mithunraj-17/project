// src/api/authApi.js
import axios from "axios";
import { AUTH_URLS } from "../utils/constants";

// Login API
export const login = async (email, password) => {
  const response = await axios.post(AUTH_URLS.LOGIN, { email, password });
  return response.data;
};

// Register API
export const register = async (username, email, password) => {
  const response = await axios.post(AUTH_URLS.REGISTER, { username, email, password });
  return response.data;
};
