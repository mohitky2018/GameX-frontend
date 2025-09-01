# API Integration Guide

This document outlines the API integration implemented for the EsportsHub application.

## Environment Setup

1. Copy `.env.example` to `.env`
2. Update the `REACT_APP_API_URL` to point to your backend server
3. The current configuration points to: `https://23kxbg0w-7217.inc1.devtunnels.ms/api`

## Implemented Services

### Authentication Service (`src/services/authService.ts`)
- ✅ Login (`POST /Account/Login`)
- ✅ Signup (`POST /Account/Signup`)
- ✅ Get Profile (`GET /Account/GetProfile`)
- ✅ Verify Token (using GetProfile)
- ✅ Forgot Password (`POST /Account/ForgotPassword`)
- ✅ Reset Password (`POST /Account/ResetPassword`)
- ✅ Verify Code (`POST /Account/VerifyCode`)
- ✅ Refresh Token (`GET /Account/RefreshToken`)

### Games Service (`src/services/gameService.ts`)
- ✅ Get Games (`GET /Games/GetGames`)
- ✅ Get Game by ID (`GET /Games/GetGame/{id}`)
- ✅ Get Trending Games (`GET /Games/GetTrendingGames/trending`)
- ✅ Get Games by Platform (`GET /Games/GetGamesByPlatform/platform/{platform}`)
- ✅ Get Game Stats (`GET /Games/GetGameStats/{id}/stats`)
- ✅ Get Game News (`GET /Games/GetGameNews/{id}/news`)
- ✅ Get Game Updates (`GET /Games/GetGameUpdates/{id}/updates`)

### Events Service (`src/services/eventService.ts`)
- ✅ Get Events (`GET /Events/GetEvents`)
- ✅ Get Event by ID (`GET /Events/GetEvent/{id}`)
- ✅ Get Featured Events (`GET /Events/GetFeaturedEvents/featured`)
- ✅ Get Upcoming Events (`GET /Events/GetUpcomingEvents/upcoming`)
- ✅ Get Live Events (`GET /Events/GetLiveEvents/live`)
- ✅ Register for Event (`POST /Events/RegisterForEvent/{id}/register`)
- ✅ Unregister from Event (`DELETE /Events/UnregisterFromEvent/{id}/register`)
- ✅ Get User Events (`GET /Events/GetUserEvents/user/{userId}`)
- ✅ Create Event (`POST /Events/CreateEvent`)
- ✅ Update Event (`PUT /Events/UpdateEvent/{id}`)
- ✅ Delete Event (`DELETE /Events/DeleteEvent/{id}`)
- ✅ Check Registration Status (`GET /Events/IsUserRegistered/{id}/registration-status`)

### Teams Service (`src/services/teamService.ts`)
- ✅ Get Teams (`GET /Teams/GetTeams`)
- ✅ Get Team by ID (`GET /Teams/GetTeam/{id}`)
- ✅ Create Team (`POST /Teams/CreateTeam`)
- ✅ Update Team (`PUT /Teams/UpdateTeam/{id}`)
- ✅ Delete Team (`DELETE /Teams/DeleteTeam/{id}`)
- ✅ Join Team (`POST /Teams/JoinTeam/{id}/join`)
- ✅ Leave Team (`DELETE /Teams/LeaveTeam/{id}/leave`)
- ✅ Get User Teams (`GET /Teams/GetUserTeams/user/{userId}`)

### Search Service (`src/services/searchService.ts`)
- ✅ Global Search (`GET /Search/GlobalSearch`)
- ✅ Get Search Suggestions (`GET /Search/GetSearchSuggestions/suggestions`)

### Notifications Service (`src/services/notificationService.ts`)
- ✅ Get Notifications (`GET /Notifications/GetNotifications`)
- ✅ Mark as Read (`POST /Notifications/MarkAsRead/{id}/mark-read`)
- ✅ Mark All as Read (`POST /Notifications/MarkAllAsRead/mark-all-read`)
- ✅ Delete Notification (`DELETE /Notifications/DeleteNotification/{id}`)
- ✅ Create Notification (`POST /Notifications/CreateNotification`)
- ✅ Update Preferences (`PUT /Notifications/UpdateNotificationPreferences/preferences`)
- ✅ Get Unread Count (`GET /Notifications/GetUnreadCount/unread-count`)

## Key Changes Made

### 1. Removed Default Auto-Login
- The application no longer automatically logs in with dummy data
- Users must authenticate with real credentials
- Loading state is shown while checking for existing tokens

### 2. Real API Integration
- All services now use actual API endpoints from your Postman collection
- Proper error handling and response transformation
- JWT token management with automatic header injection

### 3. Authentication Flow
- Login and registration now use real API calls
- Token is stored in localStorage and automatically added to requests
- Automatic logout on 401 responses
- Profile data is fetched from the API

### 4. Environment Configuration
- Centralized configuration in `src/config/environment.ts`
- All API endpoints defined in one place
- Easy to switch between development and production

## Testing the Integration

You can test the API integration using the utility functions:

```typescript
import { testApiConnection, testAuthEndpoints } from './src/utils/apiTest';

// Test public endpoints
testApiConnection();

// Test authentication
testAuthEndpoints({ email: 'your-email', password: 'your-password' });
```

## Error Handling

- Network errors are caught and displayed to users
- 401 responses trigger automatic logout
- API response data is transformed to match frontend interfaces
- Fallback values are provided for missing data

## Next Steps

1. Test all endpoints with your backend
2. Adjust data transformations based on actual API responses
3. Implement any missing endpoints as needed
4. Add proper error boundaries for better UX
5. Consider implementing refresh token logic for better security

## Notes

- The application maintains backward compatibility with existing components
- Mock services are replaced with real API calls
- All authentication state is managed through React Context
- Loading states are handled throughout the application