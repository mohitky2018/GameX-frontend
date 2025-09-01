import axios from "axios";
import { environment } from "../config/environment";

export const api = axios.create({
  baseURL: environment.apiUrl,
  headers: {
    "Content-Type": "application/json",
    "accept": "*/*",
  },
  timeout: 10000,
  // CORS configuration
  withCredentials: false,
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token && token !== "mock-jwt-token-123") {
      config.headers.Authorization = `Bearer ${token}`;
    }
    
    // Ensure headers are set correctly for CORS
    config.headers["Content-Type"] = "application/json";
    config.headers["accept"] = "*/*";
    
    console.log('🚀 API Request:', config.method?.toUpperCase(), `${config.baseURL}${config.url}`);
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => {
    console.log('✅ API Response:', response.status, response.config.url);
    return response;
  },
  (error) => {
    console.error("❌ API Error:", {
      status: error.response?.status,
      url: error.config?.url,
      message: error.message,
      data: error.response?.data
    });
    
    if (error.response?.status === 401) {
      localStorage.removeItem("token");
      window.dispatchEvent(new CustomEvent("auth:logout"));
    }
    
    return Promise.reject(error);
  }
);
