// utils/api.js
import axios from "axios";

// Create an Axios instance
const API = axios.create({
  baseURL: "http://localhost:5000/api", // adjust to your backend
  headers: {
    "Content-Type": "application/json",
  },
});

// Request interceptor to attach token automatically
API.interceptors.request.use(
  (config) => {
    // Get token from localStorage or sessionStorage
    const token = localStorage.getItem("token") || sessionStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor to handle errors globally
API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      // If Unauthorized, remove token and optionally redirect
      if (error.response.status === 401) {
        localStorage.removeItem("token");
        sessionStorage.removeItem("token");
        console.error("Unauthorized! Token removed, user needs to login again.");
        // Optionally: window.location.href = "/login";
      }
      return Promise.reject(error);
    }
    return Promise.reject(error);
  }
);

export default API;
