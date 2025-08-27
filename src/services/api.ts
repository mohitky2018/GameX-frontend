import axios from 'axios';

// COMMENTED OUT FOR DEMO - Using dummy data instead
// const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// export const api = axios.create({
//   baseURL: API_BASE_URL,
//   headers: {
//     'Content-Type': 'application/json',
//   },
// });

// // Request interceptor to add auth token
// api.interceptors.request.use(
//   (config) => {
//     const token = localStorage.getItem('token');
//     if (token) {
//       config.headers.Authorization = `Bearer ${token}`;
//     }
//     return config;
//   },
//   (error) => {
//     return Promise.reject(error);
//   }
// );

// // Response interceptor for error handling
// api.interceptors.response.use(
//   (response) => response,
//   (error) => {
//     if (error.response?.status === 401) {
//       localStorage.removeItem('token');
//       window.location.href = '/';
//     }
//     return Promise.reject(error);
//   }
// );

// Mock API for demo purposes
export const api = {
  get: async (url: string, config?: any) => {
    console.log('Mock API GET:', url, config);
    return Promise.resolve({ data: { data: null } });
  },
  post: async (url: string, data?: any, config?: any) => {
    console.log('Mock API POST:', url, data, config);
    return Promise.resolve({ data: { data: null } });
  },
  put: async (url: string, data?: any, config?: any) => {
    console.log('Mock API PUT:', url, data, config);
    return Promise.resolve({ data: { data: null } });
  },
  delete: async (url: string, config?: any) => {
    console.log('Mock API DELETE:', url, config);
    return Promise.resolve({ data: { data: null } });
  },
};