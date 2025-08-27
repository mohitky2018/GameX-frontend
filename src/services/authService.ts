// COMMENTED OUT FOR DEMO - Using mock services instead
// import { api } from './api';
import { User, LoginCredentials, RegisterData, ApiResponse } from '../types';

// Real API service - commented out for demo
// export const authService = {
//   async login(credentials: LoginCredentials): Promise<{ user: User; token: string }> {
//     const response = await api.post<ApiResponse<{ user: User; token: string }>>(
//       '/auth/login',
//       credentials
//     );
//     return response.data.data;
//   },

//   async register(data: RegisterData): Promise<{ user: User; token: string }> {
//     const response = await api.post<ApiResponse<{ user: User; token: string }>>(
//       '/auth/register',
//       data
//     );
//     return response.data.data;
//   },

//   async verifyToken(token: string): Promise<User> {
//     const response = await api.get<ApiResponse<User>>('/auth/verify', {
//       headers: { Authorization: `Bearer ${token}` },
//     });
//     return response.data.data;
//   },

//   async forgotPassword(email: string): Promise<void> {
//     await api.post('/auth/forgot-password', { email });
//   },

//   async resetPassword(token: string, password: string): Promise<void> {
//     await api.post('/auth/reset-password', { token, password });
//   },

//   async updateProfile(userData: Partial<User>): Promise<User> {
//     const response = await api.put<ApiResponse<User>>('/auth/profile', userData);
//     return response.data.data;
//   },
// };

// Using mock service for demo - import from mockServices.ts
export { mockAuthService as authService } from './mockServices';