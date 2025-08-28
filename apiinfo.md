# EsportsHub Backend API Documentation

This document outlines all the required APIs for the EsportsHub gaming platform backend.

## Base Configuration

**Base URL:** `http://localhost:5000/api` (development)  
**Authentication:** Bearer Token (JWT)  
**Content-Type:** `application/json`

## Standard Response Format

All API responses follow this standard format:

```json
{
  "data": <response_data>,
  "message": "Success message",
  "success": true,
  "errors": [] // Optional, only present on errors
}
```

## Authentication APIs

### 1. User Login
**Endpoint:** `POST /auth/login`

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "data": {
    "user": {
      "id": "user_id",
      "username": "ProGamer123",
      "email": "user@example.com",
      "avatar": "https://example.com/avatar.jpg",
      "level": 25,
      "xp": 15750,
      "gamesPlayed": [],
      "achievements": [],
      "team": null,
      "stats": {
        "totalGames": 150,
        "wins": 95,
        "losses": 55,
        "winRate": 63.3,
        "averageScore": 1250,
        "hoursPlayed": 320,
        "rank": "Diamond",
        "rankPoints": 2850
      },
      "createdAt": "2023-01-15T00:00:00.000Z",
      "updatedAt": "2024-01-15T00:00:00.000Z"
    },
    "token": "jwt_token_here"
  },
  "message": "Login successful",
  "success": true
}
```

### 2. User Registration
**Endpoint:** `POST /auth/register`

**Request Body:**
```json
{
  "username": "NewGamer",
  "email": "newgamer@example.com",
  "password": "password123",
  "confirmPassword": "password123",
  "terms": true
}
```

**Response:**
```json
{
  "data": {
    "user": {
      "id": "new_user_id",
      "username": "NewGamer",
      "email": "newgamer@example.com",
      "avatar": "default_avatar_url",
      "level": 1,
      "xp": 0,
      "gamesPlayed": [],
      "achievements": [],
      "team": null,
      "stats": {
        "totalGames": 0,
        "wins": 0,
        "losses": 0,
        "winRate": 0,
        "averageScore": 0,
        "hoursPlayed": 0,
        "rank": "Unranked",
        "rankPoints": 0
      },
      "createdAt": "2024-01-20T00:00:00.000Z",
      "updatedAt": "2024-01-20T00:00:00.000Z"
    },
    "token": "jwt_token_here"
  },
  "message": "Registration successful",
  "success": true
}
```

### 3. Verify Token
**Endpoint:** `GET /auth/verify`  
**Headers:** `Authorization: Bearer <token>`

**Response:**
```json
{
  "data": {
    "id": "user_id",
    "username": "ProGamer123",
    "email": "user@example.com",
    // ... full user object
  },
  "message": "Token valid",
  "success": true
}
```

### 4. Forgot Password
**Endpoint:** `POST /auth/forgot-password`

**Request Body:**
```json
{
  "email": "user@example.com"
}
```

**Response:**
```json
{
  "data": null,
  "message": "Password reset email sent",
  "success": true
}
```

### 5. Reset Password
**Endpoint:** `POST /auth/reset-password`

**Request Body:**
```json
{
  "token": "reset_token_from_email",
  "password": "new_password123"
}
```

**Response:**
```json
{
  "data": null,
  "message": "Password reset successful",
  "success": true
}
```

### 6. Update Profile
**Endpoint:** `PUT /auth/profile`  
**Headers:** `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "username": "UpdatedUsername",
  "email": "newemail@example.com",
  "avatar": "new_avatar_url"
}
```

**Response:**
```json
{
  "data": {
    "id": "user_id",
    "username": "UpdatedUsername",
    "email": "newemail@example.com",
    "avatar": "new_avatar_url",
    "level": 25,
    "xp": 15750,
    "gamesPlayed": [
      {
        "id": "game_id",
        "name": "Counter-Strike 2",
        "thumbnail": "game_thumbnail_url",
        "genre": "FPS"
      }
    ],
    "achievements": [
      {
        "id": "achievement_id",
        "title": "First Victory",
        "description": "Win your first tournament match",
        "icon": "🏆",
        "rarity": "common",
        "unlockedAt": "2023-06-15T00:00:00.000Z"
      }
    ],
    "team": null,
    "stats": {
      "totalGames": 150,
      "wins": 95,
      "losses": 55,
      "winRate": 63.3,
      "averageScore": 1250,
      "hoursPlayed": 320,
      "rank": "Diamond",
      "rankPoints": 2850
    },
    "createdAt": "2023-01-15T00:00:00.000Z",
    "updatedAt": "2024-01-20T10:30:00.000Z"
  },
  "message": "Profile updated successfully",
  "success": true
}
```

### 7. Change Password
**Endpoint:** `PUT /auth/change-password`  
**Headers:** `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "currentPassword": "current_password123",
  "newPassword": "new_password456",
  "confirmPassword": "new_password456"
}
```

**Response:**
```json
{
  "data": null,
  "message": "Password changed successfully",
  "success": true
}
```

### 8. Upload Avatar
**Endpoint:** `POST /auth/upload-avatar`  
**Headers:** `Authorization: Bearer <token>`, `Content-Type: multipart/form-data`

**Request Body:**
```
FormData with 'avatar' file field
```

**Response:**
```json
{
  "data": {
    "avatarUrl": "https://example.com/uploads/avatars/user_id_timestamp.jpg"
  },
  "message": "Avatar uploaded successfully",
  "success": true
}
```

### 9. Delete Account
**Endpoint:** `DELETE /auth/account`  
**Headers:** `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "password": "user_password123",
  "confirmation": "DELETE_MY_ACCOUNT"
}
```

**Response:**
```json
{
  "data": null,
  "message": "Account deleted successfully",
  "success": true
}
```

## Event APIs

### 1. Get Events (with filtering)
**Endpoint:** `GET /events`

**Query Parameters:**
- `page` (optional): Page number (default: 1)
- `limit` (optional): Items per page (default: 10)
- `game` (optional): Filter by game name
- `status` (optional): Filter by status (upcoming, live, completed)
- `search` (optional): Search in title and description

**Response:**
```json
{
  "data": {
    "events": [
      {
        "id": "event_id",
        "title": "CS2 Winter Championship 2024",
        "description": "The biggest Counter-Strike 2 tournament...",
        "game": "Counter-Strike 2",
        "startDate": "2024-02-15T18:00:00.000Z",
        "endDate": "2024-02-18T22:00:00.000Z",
        "prizePool": 250000,
        "maxParticipants": 16,
        "currentParticipants": 12,
        "rules": "Standard CS2 competitive rules...",
        "status": "upcoming",
        "organizer": "ESL Gaming",
        "thumbnail": "https://example.com/thumbnail.jpg",
        "participants": [],
        "brackets": null
      }
    ],
    "total": 25
  },
  "message": "Events retrieved successfully",
  "success": true
}
```

### 2. Get Event by ID
**Endpoint:** `GET /events/:id`

**Response:**
```json
{
  "data": {
    "id": "event_id",
    "title": "CS2 Winter Championship 2024",
    // ... full event object with participants array populated
    "participants": [
      {
        "id": "user_id",
        "username": "ProGamer123",
        "avatar": "avatar_url",
        "level": 25,
        "stats": {
          "rank": "Diamond",
          "rankPoints": 2850
        }
      }
    ]
  },
  "message": "Event retrieved successfully",
  "success": true
}
```

### 3. Register for Event
**Endpoint:** `POST /events/:id/register`  
**Headers:** `Authorization: Bearer <token>`

**Response:**
```json
{
  "data": null,
  "message": "Successfully registered for event",
  "success": true
}
```

### 4. Unregister from Event
**Endpoint:** `DELETE /events/:id/register`  
**Headers:** `Authorization: Bearer <token>`

**Response:**
```json
{
  "data": null,
  "message": "Successfully unregistered from event",
  "success": true
}
```

### 5. Get Featured Events
**Endpoint:** `GET /events/featured`

**Response:**
```json
{
  "data": [
    {
      // Event objects (typically high prize pool events)
    }
  ],
  "message": "Featured events retrieved successfully",
  "success": true
}
```

### 6. Get Upcoming Events
**Endpoint:** `GET /events/upcoming`

**Query Parameters:**
- `limit` (optional): Number of events to return (default: 5)

**Response:**
```json
{
  "data": [
    {
      // Event objects with status "upcoming"
    }
  ],
  "message": "Upcoming events retrieved successfully",
  "success": true
}
```

### 7. Get Live Events
**Endpoint:** `GET /events/live`

**Response:**
```json
{
  "data": [
    {
      // Event objects with status "live"
    }
  ],
  "message": "Live events retrieved successfully",
  "success": true
}
```

## Search APIs

### 1. Global Search
**Endpoint:** `GET /search`

**Query Parameters:**
- `query` (required): Search term
- `type` (optional): Filter by type (event, user, team, game)
- `game` (optional): Filter by specific game
- `limit` (optional): Number of results (default: 20)

**Response:**
```json
{
  "data": [
    {
      "id": "result_id",
      "type": "event",
      "title": "CS2 Winter Championship 2024",
      "description": "The biggest Counter-Strike 2 tournament...",
      "thumbnail": "https://example.com/thumbnail.jpg",
      "relevanceScore": 0.95
    },
    {
      "id": "user_id",
      "type": "user",
      "title": "ProGamer123",
      "description": "Level 25 - Diamond",
      "thumbnail": "https://example.com/avatar.jpg",
      "relevanceScore": 0.87
    }
  ],
  "message": "Search completed successfully",
  "success": true
}
```

### 2. Search Suggestions
**Endpoint:** `GET /search/suggestions`

**Query Parameters:**
- `query` (required): Partial search term

**Response:**
```json
{
  "data": [
    "CS2 Winter Championship",
    "Counter-Strike 2",
    "Championship Series",
    "Winter Tournament",
    "CS2 Masters"
  ],
  "message": "Suggestions retrieved successfully",
  "success": true
}
```

### 3. Get FAQ
**Endpoint:** `GET /search/faq`

**Query Parameters:**
- `query` (optional): Filter FAQ by search term

**Response:**
```json
{
  "data": [
    {
      "question": "How do I register for a tournament?",
      "answer": "Click on any tournament card and then click the 'Register Now' button..."
    },
    {
      "question": "What games are supported?",
      "answer": "We currently support Counter-Strike 2, Valorant, League of Legends, and Dota 2."
    }
  ],
  "message": "FAQ retrieved successfully",
  "success": true
}
```

## Game APIs

### 1. Get All Games
**Endpoint:** `GET /games`

**Query Parameters:**
- `active` (optional): Filter by active status (true/false)
- `genre` (optional): Filter by genre (FPS, MOBA, Battle Royale, Sports, Racing, Fighting)
- `platform` (optional): Filter by platform (Mobile, PC, PlayStation, Cross-Platform)
- `trending` (optional): Filter by trending status (true/false)

**Response:**
```json
{
  "data": [
    {
      "id": "game_id",
      "name": "BGMI (Battlegrounds Mobile India)",
      "description": "India's most popular battle royale mobile game with intense 100-player matches.",
      "thumbnail": "https://example.com/game-thumbnail.jpg",
      "genre": "Battle Royale",
      "publisher": "Krafton",
      "releaseDate": "2021-07-02T00:00:00.000Z",
      "playerCount": 2500000,
      "isActive": true,
      "platform": "Mobile",
      "trending": true
    },
    {
      "id": "game_id_2",
      "name": "Counter-Strike 2",
      "description": "The legendary tactical FPS returns with enhanced graphics and gameplay.",
      "thumbnail": "https://example.com/cs2-thumbnail.jpg",
      "genre": "FPS",
      "publisher": "Valve",
      "releaseDate": "2023-09-27T00:00:00.000Z",
      "playerCount": 850000,
      "isActive": true,
      "platform": "PC",
      "trending": false
    }
  ],
  "message": "Games retrieved successfully",
  "success": true
}
```

### 2. Get Game by ID
**Endpoint:** `GET /games/:id`

**Response:**
```json
{
  "data": {
    "id": "game_id",
    "name": "BGMI (Battlegrounds Mobile India)",
    "description": "India's most popular battle royale mobile game with intense 100-player matches.",
    "thumbnail": "https://example.com/game-thumbnail.jpg",
    "genre": "Battle Royale",
    "publisher": "Krafton",
    "releaseDate": "2021-07-02T00:00:00.000Z",
    "playerCount": 2500000,
    "isActive": true,
    "platform": "Mobile",
    "trending": true,
    "systemRequirements": {
      "mobile": {
        "os": "Android 5.1.1 / iOS 9.0",
        "ram": "3GB",
        "storage": "2.3GB"
      }
    },
    "tournaments": [
      {
        "id": "tournament_id",
        "name": "BGMI Masters Series",
        "prizePool": 50000
      }
    ]
  },
  "message": "Game retrieved successfully",
  "success": true
}
```

### 3. Get Trending Games
**Endpoint:** `GET /games/trending`

**Query Parameters:**
- `limit` (optional): Number of games to return (default: 10)
- `platform` (optional): Filter by platform

**Response:**
```json
{
  "data": [
    {
      "id": "game_id",
      "name": "BGMI (Battlegrounds Mobile India)",
      "description": "India's most popular battle royale mobile game...",
      "thumbnail": "https://example.com/bgmi-thumbnail.jpg",
      "genre": "Battle Royale",
      "publisher": "Krafton",
      "playerCount": 2500000,
      "isActive": true,
      "platform": "Mobile",
      "trending": true,
      "trendingRank": 1
    },
    {
      "id": "game_id_2",
      "name": "PUBG Mobile",
      "description": "The global phenomenon battle royale game...",
      "thumbnail": "https://example.com/pubg-mobile-thumbnail.jpg",
      "genre": "Battle Royale",
      "publisher": "Tencent Games",
      "playerCount": 3200000,
      "isActive": true,
      "platform": "Mobile",
      "trending": true,
      "trendingRank": 2
    }
  ],
  "message": "Trending games retrieved successfully",
  "success": true
}
```

### 4. Get Games by Platform
**Endpoint:** `GET /games/platform/:platform`

**Parameters:**
- `platform`: Platform name (mobile, pc, playstation, cross-platform)

**Response:**
```json
{
  "data": [
    {
      // Game objects filtered by platform
    }
  ],
  "message": "Platform games retrieved successfully",
  "success": true
}
```

## User APIs

### 1. Get User Profile
**Endpoint:** `GET /users/:id`

**Response:**
```json
{
  "data": {
    "id": "user_id",
    "username": "ProGamer123",
    "avatar": "avatar_url",
    "level": 25,
    "xp": 15750,
    "gamesPlayed": [
      {
        "id": "game_id",
        "name": "Counter-Strike 2",
        "thumbnail": "game_thumbnail_url"
      }
    ],
    "achievements": [
      {
        "id": "achievement_id",
        "title": "First Victory",
        "description": "Win your first tournament match",
        "icon": "🏆",
        "rarity": "common",
        "unlockedAt": "2023-06-15T00:00:00.000Z"
      }
    ],
    "team": null,
    "stats": {
      "totalGames": 150,
      "wins": 95,
      "losses": 55,
      "winRate": 63.3,
      "averageScore": 1250,
      "hoursPlayed": 320,
      "rank": "Diamond",
      "rankPoints": 2850
    },
    "createdAt": "2023-01-15T00:00:00.000Z",
    "updatedAt": "2024-01-15T00:00:00.000Z"
  },
  "message": "User profile retrieved successfully",
  "success": true
}
```

### 2. Get User's Events
**Endpoint:** `GET /users/:id/events`  
**Headers:** `Authorization: Bearer <token>` (if accessing own events)

**Query Parameters:**
- `status` (optional): Filter by event status
- `type` (optional): Filter by participation type (registered, completed)

**Response:**
```json
{
  "data": [
    {
      // Event objects where user is registered/participated
    }
  ],
  "message": "User events retrieved successfully",
  "success": true
}
```

### 3. Get User's Match History
**Endpoint:** `GET /users/:id/matches`  
**Headers:** `Authorization: Bearer <token>` (if accessing own matches)

**Query Parameters:**
- `page` (optional): Page number (default: 1)
- `limit` (optional): Items per page (default: 20, max: 100)
- `game` (optional): Filter by specific game
- `status` (optional): Filter by match status (completed, live, scheduled)
- `result` (optional): Filter by result (win, loss, draw)

**Response:**
```json
{
  "data": {
    "matches": [
      {
        "id": "match_id",
        "event": {
          "id": "event_id",
          "title": "CS2 Winter Championship 2024",
          "game": "Counter-Strike 2"
        },
        "opponent": {
          "id": "opponent_id",
          "username": "OpponentPlayer",
          "avatar": "opponent_avatar_url",
          "level": 22
        },
        "result": "win",
        "score": "16-12",
        "userScore": 1450,
        "opponentScore": 1200,
        "duration": 45,
        "playedAt": "2024-01-15T20:30:00.000Z",
        "gameMode": "Competitive",
        "map": "de_dust2"
      }
    ],
    "total": 150,
    "currentPage": 1,
    "totalPages": 8,
    "hasNextPage": true,
    "hasPreviousPage": false,
    "stats": {
      "totalMatches": 150,
      "wins": 95,
      "losses": 55,
      "winRate": 63.3,
      "averageScore": 1250,
      "bestScore": 2100,
      "recentForm": ["W", "W", "L", "W", "W"]
    }
  },
  "message": "User match history retrieved successfully",
  "success": true
}
```

### 4. Get User's Achievements
**Endpoint:** `GET /users/:id/achievements`  
**Headers:** `Authorization: Bearer <token>` (if accessing own achievements)

**Query Parameters:**
- `rarity` (optional): Filter by rarity (common, rare, epic, legendary)
- `unlocked` (optional): Filter by unlock status (true, false)
- `game` (optional): Filter by specific game

**Response:**
```json
{
  "data": {
    "achievements": [
      {
        "id": "achievement_id",
        "title": "First Victory",
        "description": "Win your first tournament match",
        "icon": "🏆",
        "rarity": "common",
        "unlockedAt": "2023-06-15T00:00:00.000Z",
        "progress": {
          "current": 1,
          "required": 1,
          "percentage": 100
        },
        "game": "Counter-Strike 2",
        "category": "tournament",
        "points": 100
      },
      {
        "id": "achievement_id_2",
        "title": "Headshot Master",
        "description": "Achieve 100 headshots in competitive matches",
        "icon": "🎯",
        "rarity": "rare",
        "unlockedAt": "2023-08-20T00:00:00.000Z",
        "progress": {
          "current": 100,
          "required": 100,
          "percentage": 100
        },
        "game": "Counter-Strike 2",
        "category": "skill",
        "points": 250
      }
    ],
    "totalAchievements": 45,
    "unlockedAchievements": 12,
    "totalPoints": 2850,
    "completionPercentage": 26.7,
    "recentUnlocks": [
      {
        "id": "recent_achievement_id",
        "title": "Tournament Champion",
        "unlockedAt": "2024-01-18T15:30:00.000Z"
      }
    ]
  },
  "message": "User achievements retrieved successfully",
  "success": true
}
```

### 5. Get User's Statistics Overview
**Endpoint:** `GET /users/:id/stats`  
**Headers:** `Authorization: Bearer <token>` (if accessing own stats)

**Query Parameters:**
- `period` (optional): Time period (7d, 30d, 90d, 1y, all) - default: all
- `game` (optional): Filter by specific game

**Response:**
```json
{
  "data": {
    "user": {
      "id": "user_id",
      "username": "ProGamer123",
      "level": 25,
      "xp": 15750
    },
    "period": "all",
    "overallStats": {
      "totalGames": 150,
      "wins": 95,
      "losses": 55,
      "winRate": 63.3,
      "averageScore": 1250,
      "hoursPlayed": 320,
      "rank": "Diamond",
      "rankPoints": 2850,
      "bestRank": "Master",
      "bestRankPoints": 3100,
      "currentStreak": 3,
      "bestStreak": 8
    },
    "gameStats": [
      {
        "game": "Counter-Strike 2",
        "matches": 85,
        "wins": 55,
        "losses": 30,
        "winRate": 64.7,
        "averageScore": 1320,
        "hoursPlayed": 180,
        "rank": "Diamond",
        "rankPoints": 2850
      },
      {
        "game": "Valorant",
        "matches": 65,
        "wins": 40,
        "losses": 25,
        "winRate": 61.5,
        "averageScore": 1150,
        "hoursPlayed": 140,
        "rank": "Platinum",
        "rankPoints": 2200
      }
    ],
    "recentPerformance": [
      {
        "date": "2024-01-18",
        "matches": 3,
        "wins": 2,
        "losses": 1,
        "averageScore": 1380
      },
      {
        "date": "2024-01-17",
        "matches": 2,
        "wins": 2,
        "losses": 0,
        "averageScore": 1520
      }
    ],
    "monthlyProgress": [
      {
        "month": "2024-01",
        "matches": 25,
        "wins": 16,
        "losses": 9,
        "winRate": 64.0,
        "rankPointsGained": 150
      },
      {
        "month": "2023-12",
        "matches": 30,
        "wins": 18,
        "losses": 12,
        "winRate": 60.0,
        "rankPointsGained": 80
      }
    ]
  },
  "message": "User statistics retrieved successfully",
  "success": true
}
```

### 6. Update User Preferences
**Endpoint:** `PUT /users/:id/preferences`  
**Headers:** `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "theme": "dark",
  "language": "en",
  "timezone": "UTC",
  "notifications": {
    "email": true,
    "push": true,
    "tournaments": true,
    "teamInvites": true,
    "achievements": false,
    "marketing": false
  },
  "privacy": {
    "profileVisibility": "public",
    "showStats": true,
    "showAchievements": true,
    "showMatchHistory": false
  },
  "gameSettings": {
    "preferredGames": ["Counter-Strike 2", "Valorant"],
    "skillLevel": "intermediate",
    "availableHours": "evenings"
  }
}
```

**Response:**
```json
{
  "data": {
    "preferences": {
      // Updated preferences object
    }
  },
  "message": "User preferences updated successfully",
  "success": true
}
```

### 7. Get User's Friends List
**Endpoint:** `GET /users/:id/friends`  
**Headers:** `Authorization: Bearer <token>` (if accessing own friends)

**Query Parameters:**
- `status` (optional): Filter by friendship status (accepted, pending, blocked)
- `online` (optional): Filter by online status (true, false)
- `search` (optional): Search friends by username

**Response:**
```json
{
  "data": {
    "friends": [
      {
        "id": "friend_id",
        "username": "BestFriend",
        "avatar": "friend_avatar_url",
        "level": 23,
        "status": "accepted",
        "isOnline": true,
        "lastSeen": "2024-01-20T10:30:00.000Z",
        "friendsSince": "2023-06-15T00:00:00.000Z",
        "mutualFriends": 5,
        "currentGame": "Counter-Strike 2"
      }
    ],
    "totalFriends": 25,
    "onlineFriends": 8,
    "pendingRequests": 3
  },
  "message": "Friends list retrieved successfully",
  "success": true
}
```

### 8. Send Friend Request
**Endpoint:** `POST /users/:id/friends/request`  
**Headers:** `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "targetUserId": "user_to_befriend_id",
  "message": "Hey! Let's be friends and play together!"
}
```

**Response:**
```json
{
  "data": {
    "friendRequest": {
      "id": "request_id",
      "fromUser": "current_user_id",
      "toUser": "user_to_befriend_id",
      "message": "Hey! Let's be friends and play together!",
      "status": "pending",
      "createdAt": "2024-01-20T10:30:00.000Z"
    }
  },
  "message": "Friend request sent successfully",
  "success": true
}
```

### 9. Accept/Decline Friend Request
**Endpoint:** `PUT /users/friends/requests/:requestId`  
**Headers:** `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "action": "accept"
}
```

**Response:**
```json
{
  "data": {
    "friendship": {
      "id": "friendship_id",
      "user1": "user_id_1",
      "user2": "user_id_2",
      "status": "accepted",
      "createdAt": "2024-01-20T10:35:00.000Z"
    }
  },
  "message": "Friend request accepted successfully",
  "success": true
}
```

### 10. Remove Friend
**Endpoint:** `DELETE /users/:id/friends/:friendId`  
**Headers:** `Authorization: Bearer <token>`

**Response:**
```json
{
  "data": null,
  "message": "Friend removed successfully",
  "success": true
}
```

## Team APIs

### 1. Get All Teams
**Endpoint:** `GET /teams`

**Query Parameters:**
- `page` (optional): Page number (default: 1)
- `limit` (optional): Items per page (default: 20, max: 100)
- `search` (optional): Search team names and descriptions
- `sortBy` (optional): Sort by field (name, members, winRate, created) - default: winRate
- `sortOrder` (optional): Sort order (asc, desc) - default: desc

**Response:**
```json
{
  "data": {
    "teams": [
      {
        "id": "team_id",
        "name": "Elite Gamers",
        "description": "Professional esports team focused on competitive CS2 and Valorant tournaments.",
        "logo": "https://example.com/team-logo.jpg",
        "members": [
          {
            "id": "user_id",
            "username": "ProGamer123",
            "avatar": "avatar_url",
            "level": 25,
            "stats": {
              "rank": "Diamond",
              "rankPoints": 2850,
              "winRate": 63.3
            }
          }
        ],
        "captain": "user_id",
        "createdAt": "2023-01-15T00:00:00.000Z",
        "stats": {
          "totalMatches": 45,
          "wins": 32,
          "losses": 13,
          "winRate": 71.1,
          "tournamentWins": 5,
          "totalPrizeWon": 75000
        },
        "memberCount": 5,
        "maxMembers": 5,
        "isRecruiting": true
      }
    ],
    "total": 15,
    "currentPage": 1,
    "totalPages": 1,
    "hasNextPage": false,
    "hasPreviousPage": false
  },
  "message": "Teams retrieved successfully",
  "success": true
}
```

### 2. Get Team by ID
**Endpoint:** `GET /teams/:id`

**Response:**
```json
{
  "data": {
    "id": "team_id",
    "name": "Elite Gamers",
    // ... full team object with populated members
  },
  "message": "Team retrieved successfully",
  "success": true
}
```

### 3. Create Team
**Endpoint:** `POST /teams`  
**Headers:** `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "name": "New Team",
  "description": "Team description",
  "logo": "logo_url"
}
```

**Response:**
```json
{
  "data": {
    // Created team object
  },
  "message": "Team created successfully",
  "success": true
}
```

### 4. Join Team
**Endpoint:** `POST /teams/:id/join`  
**Headers:** `Authorization: Bearer <token>`

**Response:**
```json
{
  "data": null,
  "message": "Successfully joined team",
  "success": true
}
```

### 5. Leave Team
**Endpoint:** `DELETE /teams/:id/leave`  
**Headers:** `Authorization: Bearer <token>`

**Response:**
```json
{
  "data": null,
  "message": "Successfully left team",
  "success": true
}
```

### 6. Invite Player to Team
**Endpoint:** `POST /teams/:id/invite`  
**Headers:** `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "playerId": "user_id_to_invite"
}
```

**Response:**
```json
{
  "data": null,
  "message": "Invitation sent successfully",
  "success": true
}
```

### 7. Get Available Players for Team
**Endpoint:** `GET /teams/available-players`  
**Headers:** `Authorization: Bearer <token>`

**Response:**
```json
{
  "data": [
    {
      "id": "user_id",
      "username": "AvailablePlayer",
      "avatar": "avatar_url",
      "level": 20,
      "stats": {
        "rank": "Gold",
        "rankPoints": 2200,
        "winRate": 65.5
      }
    }
  ],
  "message": "Available players retrieved successfully",
  "success": true
}
```

### 8. Get User's Team
**Endpoint:** `GET /users/:id/team`  
**Headers:** `Authorization: Bearer <token>`

**Response:**
```json
{
  "data": {
    "id": "team_id",
    "name": "Elite Gamers",
    "description": "Professional esports team",
    "logo": "https://example.com/team-logo.jpg",
    "members": [
      {
        "id": "user_id",
        "username": "ProGamer123",
        "avatar": "avatar_url",
        "level": 25,
        "stats": {
          "rank": "Diamond",
          "rankPoints": 2850
        }
      }
    ],
    "captain": "user_id",
    "createdAt": "2023-01-15T00:00:00.000Z",
    "stats": {
      "totalMatches": 45,
      "wins": 32,
      "losses": 13,
      "winRate": 71.1,
      "tournamentWins": 5,
      "totalPrizeWon": 75000
    }
  },
  "message": "User team retrieved successfully",
  "success": true
}
```

### 9. Update Team Details
**Endpoint:** `PUT /teams/:id`  
**Headers:** `Authorization: Bearer <token>` (Captain only)

**Request Body:**
```json
{
  "description": "Updated team description",
  "logo": "new_logo_url"
}
```

**Response:**
```json
{
  "data": {
    // Updated team object
  },
  "message": "Team updated successfully",
  "success": true
}
```

### 10. Remove Team Member
**Endpoint:** `DELETE /teams/:id/members/:userId`  
**Headers:** `Authorization: Bearer <token>` (Captain only)

**Response:**
```json
{
  "data": null,
  "message": "Member removed successfully",
  "success": true
}
```

### 11. Transfer Team Leadership
**Endpoint:** `POST /teams/:id/transfer-leadership`  
**Headers:** `Authorization: Bearer <token>` (Captain only)

**Request Body:**
```json
{
  "newCaptainId": "user_id"
}
```

**Response:**
```json
{
  "data": null,
  "message": "Leadership transferred successfully",
  "success": true
}
```

### 12. Disband Team
**Endpoint:** `DELETE /teams/:id`  
**Headers:** `Authorization: Bearer <token>` (Captain only)

**Response:**
```json
{
  "data": null,
  "message": "Team disbanded successfully",
  "success": true
}
```

## Team Invitation APIs

### 1. Get User's Team Invitations
**Endpoint:** `GET /users/invitations`  
**Headers:** `Authorization: Bearer <token>`

**Response:**
```json
{
  "data": [
    {
      "id": "invitation_id",
      "team": {
        "id": "team_id",
        "name": "Elite Gamers",
        "logo": "team_logo_url",
        "captain": {
          "id": "captain_id",
          "username": "TeamCaptain"
        },
        "memberCount": 4
      },
      "invitedBy": {
        "id": "captain_id",
        "username": "TeamCaptain",
        "avatar": "avatar_url"
      },
      "status": "pending",
      "createdAt": "2024-01-20T10:00:00.000Z",
      "expiresAt": "2024-01-27T10:00:00.000Z"
    }
  ],
  "message": "Team invitations retrieved successfully",
  "success": true
}
```

### 2. Accept Team Invitation
**Endpoint:** `POST /invitations/:id/accept`  
**Headers:** `Authorization: Bearer <token>`

**Response:**
```json
{
  "data": {
    "team": {
      // Full team object with user now as member
    }
  },
  "message": "Team invitation accepted successfully",
  "success": true
}
```

### 3. Decline Team Invitation
**Endpoint:** `POST /invitations/:id/decline`  
**Headers:** `Authorization: Bearer <token>`

**Response:**
```json
{
  "data": null,
  "message": "Team invitation declined",
  "success": true
}
```

### 4. Get Team's Sent Invitations
**Endpoint:** `GET /teams/:id/invitations`  
**Headers:** `Authorization: Bearer <token>` (Captain only)

**Response:**
```json
{
  "data": [
    {
      "id": "invitation_id",
      "invitedUser": {
        "id": "user_id",
        "username": "InvitedPlayer",
        "avatar": "avatar_url",
        "level": 22,
        "stats": {
          "rank": "Gold",
          "rankPoints": 2300
        }
      },
      "status": "pending",
      "createdAt": "2024-01-20T10:00:00.000Z",
      "expiresAt": "2024-01-27T10:00:00.000Z"
    }
  ],
  "message": "Team invitations retrieved successfully",
  "success": true
}
```

### 5. Cancel Team Invitation
**Endpoint:** `DELETE /invitations/:id`  
**Headers:** `Authorization: Bearer <token>` (Captain only)

**Response:**
```json
{
  "data": null,
  "message": "Team invitation cancelled",
  "success": true
}
```

## Team Statistics APIs

### 1. Get Team Statistics Overview
**Endpoint:** `GET /teams/statistics`

**Response:**
```json
{
  "data": {
    "totalTeams": 1500,
    "activeTeams": 850,
    "averageTeamSize": 3.8,
    "totalMembers": 5700,
    "topWinRate": 85.2,
    "totalPrizesWon": 2500000,
    "mostPopularGames": [
      {
        "game": "Counter-Strike 2",
        "teamCount": 450
      },
      {
        "game": "Valorant",
        "teamCount": 380
      }
    ],
    "recentlyCreated": 25,
    "recruitingTeams": 120
  },
  "message": "Team statistics retrieved successfully",
  "success": true
}
```

### 2. Get Team Performance Analytics
**Endpoint:** `GET /teams/:id/analytics`  
**Headers:** `Authorization: Bearer <token>` (Team member only)

**Query Parameters:**
- `period` (optional): Time period (7d, 30d, 90d, 1y) - default: 30d

**Response:**
```json
{
  "data": {
    "team": {
      "id": "team_id",
      "name": "Elite Gamers"
    },
    "period": "30d",
    "performance": {
      "matchesPlayed": 15,
      "wins": 11,
      "losses": 4,
      "winRate": 73.3,
      "averageMatchDuration": 45,
      "totalPrizeWon": 15000,
      "rankingChange": "+5"
    },
    "memberActivity": [
      {
        "memberId": "user_id",
        "username": "ProGamer123",
        "matchesPlayed": 12,
        "averageScore": 1450,
        "mvpCount": 3
      }
    ],
    "gameBreakdown": [
      {
        "game": "Counter-Strike 2",
        "matches": 10,
        "winRate": 80.0
      },
      {
        "game": "Valorant",
        "matches": 5,
        "winRate": 60.0
      }
    ]
  },
  "message": "Team analytics retrieved successfully",
  "success": true
}
```

## Team Features Summary

### Core Features Implemented:
1. **Team Discovery & Browsing**
   - View all teams with pagination and search
   - Filter and sort teams by various criteria
   - Team statistics overview dashboard

2. **Team Creation & Management**
   - Create new teams with custom name, description, and logo
   - Team captain management system
   - Update team details and branding

3. **Team Membership**
   - Join existing teams (up to 5 members per team)
   - Leave teams with automatic captain transfer
   - Member management for team captains

4. **Team Invitations**
   - Invite players to join teams
   - Accept/decline team invitations
   - Invitation management system

5. **Team Administration**
   - Remove team members (captain only)
   - Transfer team leadership
   - Disband teams with confirmation

6. **Team Statistics & Analytics**
   - Win/loss records and win rates
   - Tournament wins and prize money tracking
   - Member performance metrics

### UI Components Created:
- `TeamCard` - Display team information in grid/list view
- `CreateTeamModal` - Form for creating new teams
- `TeamDetailsModal` - Detailed team information and actions
- `InvitePlayerModal` - Player invitation interface
- `TeamManagementModal` - Advanced team management for captains

### Key Features:
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Real-time Updates**: Dynamic loading and state management
- **User Experience**: Intuitive modals and confirmation dialogs
- **Permission System**: Role-based actions (captain vs member)
- **Search & Filter**: Advanced team discovery capabilities
- **Statistics Dashboard**: Comprehensive team performance metrics

## Profile Management APIs

### 1. Get User Profile Settings
**Endpoint:** `GET /profile/settings`  
**Headers:** `Authorization: Bearer <token>`

**Response:**
```json
{
  "data": {
    "profile": {
      "id": "user_id",
      "username": "ProGamer123",
      "email": "progamer@example.com",
      "avatar": "avatar_url",
      "bio": "Professional esports player specializing in FPS games",
      "location": "New York, USA",
      "website": "https://progamer123.com",
      "socialLinks": {
        "twitter": "https://twitter.com/progamer123",
        "twitch": "https://twitch.tv/progamer123",
        "youtube": "https://youtube.com/progamer123"
      }
    },
    "preferences": {
      "theme": "dark",
      "language": "en",
      "timezone": "America/New_York",
      "notifications": {
        "email": true,
        "push": true,
        "tournaments": true,
        "teamInvites": true,
        "achievements": true,
        "marketing": false
      },
      "privacy": {
        "profileVisibility": "public",
        "showStats": true,
        "showAchievements": true,
        "showMatchHistory": true,
        "showFriends": true
      }
    },
    "gameSettings": {
      "preferredGames": ["Counter-Strike 2", "Valorant"],
      "skillLevel": "advanced",
      "availableHours": "evenings",
      "lookingForTeam": true,
      "competitiveMode": true
    }
  },
  "message": "Profile settings retrieved successfully",
  "success": true
}
```

### 2. Update Profile Information
**Endpoint:** `PUT /profile/info`  
**Headers:** `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "username": "UpdatedGamer123",
  "bio": "Updated bio description",
  "location": "Los Angeles, USA",
  "website": "https://updatedgamer.com",
  "socialLinks": {
    "twitter": "https://twitter.com/updatedgamer",
    "twitch": "https://twitch.tv/updatedgamer",
    "youtube": "https://youtube.com/updatedgamer"
  }
}
```

**Response:**
```json
{
  "data": {
    "profile": {
      // Updated profile object
    }
  },
  "message": "Profile information updated successfully",
  "success": true
}
```

### 3. Get Profile Activity Feed
**Endpoint:** `GET /profile/activity`  
**Headers:** `Authorization: Bearer <token>`

**Query Parameters:**
- `page` (optional): Page number (default: 1)
- `limit` (optional): Items per page (default: 20)
- `type` (optional): Filter by activity type (match, achievement, tournament, team)

**Response:**
```json
{
  "data": {
    "activities": [
      {
        "id": "activity_id",
        "type": "achievement",
        "title": "New Achievement Unlocked!",
        "description": "Unlocked 'Headshot Master' achievement",
        "icon": "🎯",
        "timestamp": "2024-01-20T10:30:00.000Z",
        "data": {
          "achievementId": "achievement_id",
          "achievementName": "Headshot Master",
          "rarity": "rare"
        }
      },
      {
        "id": "activity_id_2",
        "type": "match",
        "title": "Victory in CS2 Tournament",
        "description": "Won match against SniperElite (16-12)",
        "icon": "🏆",
        "timestamp": "2024-01-19T20:45:00.000Z",
        "data": {
          "matchId": "match_id",
          "opponent": "SniperElite",
          "score": "16-12",
          "game": "Counter-Strike 2"
        }
      },
      {
        "id": "activity_id_3",
        "type": "tournament",
        "title": "Registered for Tournament",
        "description": "Joined CS2 Winter Championship 2024",
        "icon": "📝",
        "timestamp": "2024-01-18T14:20:00.000Z",
        "data": {
          "tournamentId": "tournament_id",
          "tournamentName": "CS2 Winter Championship 2024"
        }
      }
    ],
    "total": 45,
    "currentPage": 1,
    "totalPages": 3,
    "hasNextPage": true
  },
  "message": "Profile activity retrieved successfully",
  "success": true
}
```

### 4. Get Profile Statistics Dashboard
**Endpoint:** `GET /profile/dashboard`  
**Headers:** `Authorization: Bearer <token>`

**Query Parameters:**
- `period` (optional): Time period (7d, 30d, 90d, 1y) - default: 30d

**Response:**
```json
{
  "data": {
    "period": "30d",
    "summary": {
      "matchesPlayed": 25,
      "wins": 16,
      "losses": 9,
      "winRate": 64.0,
      "rankPointsGained": 150,
      "hoursPlayed": 45,
      "achievementsUnlocked": 3,
      "tournamentsJoined": 2
    },
    "gameBreakdown": [
      {
        "game": "Counter-Strike 2",
        "matches": 15,
        "wins": 10,
        "losses": 5,
        "winRate": 66.7,
        "hoursPlayed": 28,
        "averageScore": 1420
      },
      {
        "game": "Valorant",
        "matches": 10,
        "wins": 6,
        "losses": 4,
        "winRate": 60.0,
        "hoursPlayed": 17,
        "averageScore": 1180
      }
    ],
    "performanceTrend": [
      {
        "date": "2024-01-20",
        "matches": 2,
        "wins": 2,
        "winRate": 100.0,
        "averageScore": 1520
      },
      {
        "date": "2024-01-19",
        "matches": 3,
        "wins": 2,
        "winRate": 66.7,
        "averageScore": 1380
      }
    ],
    "upcomingEvents": [
      {
        "id": "event_id",
        "title": "CS2 Winter Championship 2024",
        "startDate": "2024-02-15T18:00:00.000Z",
        "game": "Counter-Strike 2",
        "status": "registered"
      }
    ],
    "recentAchievements": [
      {
        "id": "achievement_id",
        "title": "Headshot Master",
        "icon": "🎯",
        "rarity": "rare",
        "unlockedAt": "2024-01-18T15:30:00.000Z"
      }
    ]
  },
  "message": "Profile dashboard retrieved successfully",
  "success": true
}
```

### 5. Export Profile Data
**Endpoint:** `GET /profile/export`  
**Headers:** `Authorization: Bearer <token>`

**Query Parameters:**
- `format` (optional): Export format (json, csv) - default: json
- `include` (optional): Data to include (profile, stats, matches, achievements, all) - default: all

**Response:**
```json
{
  "data": {
    "exportId": "export_id",
    "downloadUrl": "https://example.com/exports/user_data_export.json",
    "expiresAt": "2024-01-27T10:30:00.000Z",
    "fileSize": "2.5MB",
    "format": "json",
    "includedData": ["profile", "stats", "matches", "achievements"]
  },
  "message": "Profile data export prepared successfully",
  "success": true
}
```

### 6. Get Profile Completion Status
**Endpoint:** `GET /profile/completion`  
**Headers:** `Authorization: Bearer <token>`

**Response:**
```json
{
  "data": {
    "completionPercentage": 85,
    "completedSections": [
      "basic_info",
      "avatar",
      "bio",
      "social_links",
      "game_preferences"
    ],
    "missingSections": [
      "location",
      "website"
    ],
    "suggestions": [
      {
        "section": "location",
        "title": "Add Your Location",
        "description": "Help other players find teammates in your area",
        "points": 50
      },
      {
        "section": "website",
        "title": "Add Your Website",
        "description": "Showcase your gaming portfolio or stream",
        "points": 25
      }
    ],
    "totalPossiblePoints": 500,
    "currentPoints": 425
  },
  "message": "Profile completion status retrieved successfully",
  "success": true
}
```

## User Notification APIs

### 1. Get User Notifications
**Endpoint:** `GET /users/notifications`  
**Headers:** `Authorization: Bearer <token>`

**Query Parameters:**
- `page` (optional): Page number (default: 1)
- `limit` (optional): Items per page (default: 20)
- `type` (optional): Filter by notification type (tournament, team, achievement, system)
- `read` (optional): Filter by read status (true, false)

**Response:**
```json
{
  "data": {
    "notifications": [
      {
        "id": "notification_id",
        "type": "tournament",
        "title": "Tournament Starting Soon",
        "message": "CS2 Winter Championship 2024 starts in 1 hour",
        "icon": "🏆",
        "isRead": false,
        "createdAt": "2024-01-20T17:00:00.000Z",
        "data": {
          "tournamentId": "tournament_id",
          "tournamentName": "CS2 Winter Championship 2024"
        }
      },
      {
        "id": "notification_id_2",
        "type": "achievement",
        "title": "New Achievement Unlocked!",
        "message": "You've unlocked the 'Headshot Master' achievement",
        "icon": "🎯",
        "isRead": true,
        "createdAt": "2024-01-19T15:30:00.000Z",
        "data": {
          "achievementId": "achievement_id",
          "achievementName": "Headshot Master"
        }
      }
    ],
    "total": 25,
    "unreadCount": 8,
    "currentPage": 1,
    "totalPages": 2,
    "hasNextPage": true
  },
  "message": "Notifications retrieved successfully",
  "success": true
}
```

### 2. Mark Notification as Read
**Endpoint:** `PUT /users/notifications/:id/read`  
**Headers:** `Authorization: Bearer <token>`

**Response:**
```json
{
  "data": null,
  "message": "Notification marked as read",
  "success": true
}
```

### 3. Mark All Notifications as Read
**Endpoint:** `PUT /users/notifications/read-all`  
**Headers:** `Authorization: Bearer <token>`

**Response:**
```json
{
  "data": {
    "markedCount": 8
  },
  "message": "All notifications marked as read",
  "success": true
}
```

### 4. Delete Notification
**Endpoint:** `DELETE /users/notifications/:id`  
**Headers:** `Authorization: Bearer <token>`

**Response:**
```json
{
  "data": null,
  "message": "Notification deleted successfully",
  "success": true
}
```

### 5. Update Notification Preferences
**Endpoint:** `PUT /users/notification-preferences`  
**Headers:** `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "email": true,
  "push": true,
  "tournaments": true,
  "teamInvites": true,
  "achievements": true,
  "marketing": false,
  "frequency": "immediate"
}
```

**Response:**
```json
{
  "data": {
    "preferences": {
      // Updated notification preferences
    }
  },
  "message": "Notification preferences updated successfully",
  "success": true
}
```

## Leaderboard APIs

### 1. Get Global Leaderboards
**Endpoint:** `GET /leaderboards`

**Query Parameters:**
- `game` (optional): Filter by specific game name
- `type` (optional): Type of leaderboard (users, teams) - default: users
- `period` (optional): Time period (weekly, monthly, all-time) - default: all-time
- `limit` (optional): Number of entries to return (default: 50, max: 100)
- `page` (optional): Page number for pagination (default: 1)

**Response:**
```json
{
  "data": {
    "leaderboards": [
      {
        "rank": 1,
        "user": {
          "id": "user_id",
          "username": "ProGamer123",
          "avatar": "https://example.com/avatar.jpg",
          "level": 25,
          "stats": {
            "rank": "Diamond",
            "rankPoints": 2850
          }
        },
        "stats": {
          "rankPoints": 2850,
          "wins": 95,
          "winRate": 63.3,
          "totalGames": 150,
          "averageScore": 1250
        },
        "change": "+2", // Position change from last period (+2, -1, 0, NEW)
        "previousRank": 3
      },
      {
        "rank": 2,
        "user": {
          "id": "user_id_2",
          "username": "SniperElite",
          "avatar": "https://example.com/avatar2.jpg",
          "level": 28,
          "stats": {
            "rank": "Master",
            "rankPoints": 2780
          }
        },
        "stats": {
          "rankPoints": 2780,
          "wins": 87,
          "winRate": 68.5,
          "totalGames": 127,
          "averageScore": 1340
        },
        "change": "-1",
        "previousRank": 1
      }
    ],
    "total": 2500000,
    "currentPage": 1,
    "totalPages": 50000,
    "hasNextPage": true,
    "hasPreviousPage": false
  },
  "message": "Leaderboards retrieved successfully",
  "success": true
}
```

### 2. Get Team Leaderboards
**Endpoint:** `GET /leaderboards/teams`

**Query Parameters:**
- `game` (optional): Filter by specific game name
- `period` (optional): Time period (weekly, monthly, all-time) - default: all-time
- `limit` (optional): Number of entries to return (default: 50, max: 100)
- `page` (optional): Page number for pagination (default: 1)

**Response:**
```json
{
  "data": {
    "leaderboards": [
      {
        "rank": 1,
        "team": {
          "id": "team_id",
          "name": "Elite Gamers",
          "logo": "https://example.com/team-logo.jpg",
          "members": [
            {
              "id": "user_id",
              "username": "ProGamer123",
              "avatar": "https://example.com/avatar.jpg",
              "level": 25
            }
          ],
          "captain": "user_id",
          "memberCount": 5
        },
        "stats": {
          "tournamentWins": 5,
          "totalPrizeWon": 75000,
          "winRate": 71.1,
          "totalMatches": 45,
          "wins": 32,
          "losses": 13,
          "averageRankPoints": 2650
        },
        "change": "0",
        "previousRank": 1
      },
      {
        "rank": 2,
        "team": {
          "id": "team_id_2",
          "name": "Thunder Wolves",
          "logo": "https://example.com/team-logo2.jpg",
          "members": [
            {
              "id": "user_id_5",
              "username": "LightningBolt",
              "avatar": "https://example.com/avatar5.jpg",
              "level": 23
            }
          ],
          "captain": "user_id_5",
          "memberCount": 5
        },
        "stats": {
          "tournamentWins": 3,
          "totalPrizeWon": 45000,
          "winRate": 65.8,
          "totalMatches": 38,
          "wins": 25,
          "losses": 13,
          "averageRankPoints": 2420
        },
        "change": "+1",
        "previousRank": 3
      }
    ],
    "total": 15000,
    "currentPage": 1,
    "totalPages": 300,
    "hasNextPage": true,
    "hasPreviousPage": false
  },
  "message": "Team leaderboards retrieved successfully",
  "success": true
}
```

### 3. Get Game-Specific Leaderboards
**Endpoint:** `GET /leaderboards/games/:gameId`

**Query Parameters:**
- `type` (optional): Type of leaderboard (users, teams) - default: users
- `period` (optional): Time period (weekly, monthly, all-time) - default: all-time
- `limit` (optional): Number of entries to return (default: 50)

**Response:**
```json
{
  "data": {
    "game": {
      "id": "game_id",
      "name": "BGMI (Battlegrounds Mobile India)",
      "thumbnail": "https://example.com/game-thumbnail.jpg"
    },
    "leaderboards": [
      {
        "rank": 1,
        "user": {
          "id": "user_id",
          "username": "BGMIPro",
          "avatar": "https://example.com/avatar.jpg",
          "level": 30
        },
        "gameStats": {
          "rankPoints": 3200,
          "wins": 145,
          "winRate": 72.5,
          "totalMatches": 200,
          "averageKills": 8.5,
          "averageDamage": 1850,
          "currentTier": "Conqueror",
          "seasonRank": 1
        },
        "change": "+1"
      }
    ],
    "totalPlayers": 2500000,
    "seasonInfo": {
      "currentSeason": "Season 3.0",
      "seasonStart": "2024-01-01T00:00:00.000Z",
      "seasonEnd": "2024-03-31T23:59:59.000Z"
    }
  },
  "message": "Game leaderboards retrieved successfully",
  "success": true
}
```

### 4. Get User Leaderboard Position
**Endpoint:** `GET /leaderboards/users/:userId/position`  
**Headers:** `Authorization: Bearer <token>`

**Query Parameters:**
- `game` (optional): Filter by specific game
- `period` (optional): Time period

**Response:**
```json
{
  "data": {
    "user": {
      "id": "user_id",
      "username": "ProGamer123",
      "avatar": "https://example.com/avatar.jpg",
      "level": 25
    },
    "position": {
      "rank": 1247,
      "percentile": 95.2,
      "change": "+15",
      "previousRank": 1262
    },
    "stats": {
      "rankPoints": 2150,
      "wins": 67,
      "winRate": 58.3,
      "totalGames": 115
    },
    "nearbyPlayers": [
      {
        "rank": 1245,
        "username": "PlayerAbove1",
        "rankPoints": 2165
      },
      {
        "rank": 1246,
        "username": "PlayerAbove2",
        "rankPoints": 2158
      },
      {
        "rank": 1248,
        "username": "PlayerBelow1",
        "rankPoints": 2142
      },
      {
        "rank": 1249,
        "username": "PlayerBelow2",
        "rankPoints": 2138
      }
    ]
  },
  "message": "User leaderboard position retrieved successfully",
  "success": true
}
```

## Profile Features Summary

### Core Profile Features Implemented:
1. **Profile Management**
   - View and edit basic profile information (username, email, avatar)
   - Upload custom avatar images
   - Update profile settings and preferences
   - Change password functionality

2. **Statistics Dashboard**
   - Comprehensive gaming statistics overview
   - Performance metrics and trends
   - Game-specific statistics breakdown
   - Win/loss records and rankings

3. **Achievement System**
   - View unlocked achievements with rarity indicators
   - Achievement progress tracking
   - Points and completion percentage
   - Recent achievement notifications

4. **Activity Feed**
   - Recent gaming activities and milestones
   - Tournament participation history
   - Achievement unlocks and rank changes
   - Social interactions and team activities

5. **Match History**
   - Detailed match records with opponents and scores
   - Game-specific match filtering
   - Performance analytics and trends
   - Recent form tracking

6. **Privacy & Security**
   - Profile visibility controls
   - Notification preferences management
   - Account security settings
   - Data export functionality

7. **Social Features**
   - Friends list management
   - Friend requests and invitations
   - Team membership display
   - Social media links integration

### UI Components Created:
- `ProfilePage` - Main profile interface with tabbed navigation
- Profile editing forms with real-time validation
- Password change modal with security checks
- Avatar upload with preview functionality
- Statistics cards and performance charts
- Achievement gallery with rarity indicators
- Activity timeline with interactive elements
- Settings panels with toggle controls

### Key Features:
- **Responsive Design**: Mobile-first approach optimized for all devices
- **Real-time Updates**: Dynamic loading and state management
- **Security**: Password validation and secure profile updates
- **User Experience**: Intuitive tabbed interface with smooth transitions
- **Data Visualization**: Statistics presented in clear, readable formats
- **Accessibility**: Proper form labels and keyboard navigation support

### API Integration:
- Complete CRUD operations for profile management
- File upload handling for avatar images
- Secure authentication for all profile operations
- Comprehensive error handling and validation
- Real-time data synchronization with backend services
```

### 5. Get Team Leaderboard Position
**Endpoint:** `GET /leaderboards/teams/:teamId/position`  
**Headers:** `Authorization: Bearer <token>`

**Query Parameters:**
- `game` (optional): Filter by specific game
- `period` (optional): Time period

**Response:**
```json
{
  "data": {
    "team": {
      "id": "team_id",
      "name": "Elite Gamers",
      "logo": "https://example.com/team-logo.jpg"
    },
    "position": {
      "rank": 45,
      "percentile": 99.7,
      "change": "+3",
      "previousRank": 48
    },
    "stats": {
      "tournamentWins": 2,
      "totalPrizeWon": 25000,
      "winRate": 68.2,
      "totalMatches": 22
    },
    "nearbyTeams": [
      {
        "rank": 43,
        "name": "Team Above 1",
        "totalPrizeWon": 28000
      },
      {
        "rank": 44,
        "name": "Team Above 2",
        "totalPrizeWon": 26500
      },
      {
        "rank": 46,
        "name": "Team Below 1",
        "totalPrizeWon": 23800
      },
      {
        "rank": 47,
        "name": "Team Below 2",
        "totalPrizeWon": 22100
      }
    ]
  },
  "message": "Team leaderboard position retrieved successfully",
  "success": true
}
```

### 6. Get Leaderboard Statistics
**Endpoint:** `GET /leaderboards/stats`

**Query Parameters:**
- `game` (optional): Filter by specific game
- `period` (optional): Time period

**Response:**
```json
{
  "data": {
    "totalPlayers": 2500000,
    "activePlayers": 450000,
    "totalTeams": 15000,
    "activeTeams": 3200,
    "totalPrizeDistributed": 50000000,
    "averageRankPoints": 1850,
    "topRankPoints": 3500,
    "rankDistribution": {
      "Bronze": 35.2,
      "Silver": 28.5,
      "Gold": 20.1,
      "Platinum": 10.8,
      "Diamond": 4.2,
      "Master": 1.0,
      "Grandmaster": 0.2
    },
    "regionStats": [
      {
        "region": "India",
        "playerCount": 1800000,
        "averageRankPoints": 1920,
        "topPlayer": {
          "username": "IndianPro",
          "rankPoints": 3500
        }
      },
      {
        "region": "Southeast Asia",
        "playerCount": 700000,
        "averageRankPoints": 1750,
        "topPlayer": {
          "username": "SEAChampion",
          "rankPoints": 3200
        }
      }
    ]
  },
  "message": "Leaderboard statistics retrieved successfully",
  "success": true
}
```

### 7. Get Historical Rankings
**Endpoint:** `GET /leaderboards/history`

**Query Parameters:**
- `userId` (optional): Get history for specific user
- `teamId` (optional): Get history for specific team
- `game` (optional): Filter by specific game
- `months` (optional): Number of months to retrieve (default: 6, max: 12)

**Response:**
```json
{
  "data": {
    "entity": {
      "id": "user_id",
      "type": "user",
      "name": "ProGamer123"
    },
    "history": [
      {
        "period": "2024-01",
        "rank": 1250,
        "rankPoints": 2100,
        "wins": 15,
        "totalGames": 28,
        "winRate": 53.6
      },
      {
        "period": "2024-02",
        "rank": 1180,
        "rankPoints": 2180,
        "wins": 18,
        "totalGames": 25,
        "winRate": 72.0
      },
      {
        "period": "2024-03",
        "rank": 1247,
        "rankPoints": 2150,
        "wins": 12,
        "totalGames": 22,
        "winRate": 54.5
      }
    ],
    "trends": {
      "rankChange": -3,
      "rankPointsChange": +50,
      "winRateChange": +0.9,
      "bestRank": 1180,
      "worstRank": 1250,
      "averageRank": 1226
    }
  },
  "message": "Historical rankings retrieved successfully",
  "success": true
}
```

## Tournament Bracket APIs

### 1. Get Tournament Brackets
**Endpoint:** `GET /events/:id/brackets`

**Response:**
```json
{
  "data": {
    "id": "bracket_id",
    "eventId": "event_id",
    "rounds": [
      {
        "id": "round_id",
        "roundNumber": 1,
        "matches": [
          {
            "id": "match_id",
            "participant1": {
              "id": "user_id",
              "username": "ProGamer123",
              "avatar": "avatar_url"
            },
            "participant2": {
              "id": "user_id_2",
              "username": "SniperElite",
              "avatar": "avatar_url_2"
            },
            "winner": null,
            "score": null,
            "scheduledTime": "2024-02-15T18:00:00.000Z",
            "status": "scheduled"
          }
        ]
      }
    ],
    "winner": null
  },
  "message": "Tournament brackets retrieved successfully",
  "success": true
}
```

### 2. Update Match Result
**Endpoint:** `PUT /matches/:id`  
**Headers:** `Authorization: Bearer <token>` (Admin/Organizer only)

**Request Body:**
```json
{
  "winner": "user_id",
  "score": "16-12",
  "status": "completed"
}
```

**Response:**
```json
{
  "data": {
    // Updated match object
  },
  "message": "Match result updated successfully",
  "success": true
}
```

## Achievement APIs

### 1. Get All Achievements
**Endpoint:** `GET /achievements`

**Response:**
```json
{
  "data": [
    {
      "id": "achievement_id",
      "title": "First Victory",
      "description": "Win your first tournament match",
      "icon": "🏆",
      "rarity": "common"
    }
  ],
  "message": "Achievements retrieved successfully",
  "success": true
}
```

### 2. Get User Achievements
**Endpoint:** `GET /users/:id/achievements`

**Response:**
```json
{
  "data": [
    {
      "id": "achievement_id",
      "title": "First Victory",
      "description": "Win your first tournament match",
      "icon": "🏆",
      "rarity": "common",
      "unlockedAt": "2023-06-15T00:00:00.000Z"
    }
  ],
  "message": "User achievements retrieved successfully",
  "success": true
}
```

## Error Responses

All error responses follow this format:

```json
{
  "data": null,
  "message": "Error description",
  "success": false,
  "errors": [
    "Specific error message 1",
    "Specific error message 2"
  ]
}
```

### Common HTTP Status Codes:
- `200` - Success
- `201` - Created
- `400` - Bad Request (validation errors)
- `401` - Unauthorized (invalid/missing token)
- `403` - Forbidden (insufficient permissions)
- `404` - Not Found
- `409` - Conflict (duplicate data)
- `500` - Internal Server Error

## Authentication Flow

1. User registers or logs in to receive JWT token
2. Token must be included in `Authorization: Bearer <token>` header for protected routes
3. Token expires after 24 hours (configurable)
4. Refresh token mechanism can be implemented for seamless user experience

## Rate Limiting

- General API calls: 100 requests per minute per IP
- Authentication endpoints: 5 requests per minute per IP
- Search endpoints: 30 requests per minute per IP

## WebSocket Events (Optional for Real-time Features)

For real-time updates during live tournaments:

### Connection
```javascript
const socket = io('ws://localhost:5000', {
  auth: {
    token: 'jwt_token_here'
  }
});
```

### Events
- `match_update` - Live match score updates
- `tournament_update` - Tournament bracket changes
- `user_online` - User online status
- `new_registration` - New event registrations

## Supported Games List

### Mobile Games (Trending)
1. **BGMI (Battlegrounds Mobile India)** - Battle Royale by Krafton
2. **PUBG Mobile** - Battle Royale by Tencent Games  
3. **Free Fire** - Battle Royale by Garena
4. **Fortnite Mobile** - Battle Royale by Epic Games (Cross-Platform)

### PC Games
1. **Counter-Strike 2** - FPS by Valve
2. **Valorant** - FPS by Riot Games
3. **League of Legends** - MOBA by Riot Games
4. **Dota 2** - MOBA by Valve
5. **Apex Legends** - Battle Royale by EA
6. **Rocket League** - Sports by Psyonix

### PlayStation Games
1. **FIFA 24** - Sports by EA Sports
2. **Call of Duty: Modern Warfare III** - FPS by Activision
3. **Gran Turismo 7** - Racing by Sony Interactive
4. **Street Fighter 6** - Fighting by Capcom
5. **Tekken 8** - Fighting by Bandai Namco

### Game Categories
- **Battle Royale**: BGMI, PUBG Mobile, Free Fire, Fortnite, Apex Legends
- **FPS**: Counter-Strike 2, Valorant, Call of Duty: Modern Warfare III
- **MOBA**: League of Legends, Dota 2
- **Sports**: FIFA 24, Rocket League
- **Racing**: Gran Turismo 7
- **Fighting**: Street Fighter 6, Tekken 8

### Platform Distribution
- **Mobile**: 4 games (BGMI, PUBG Mobile, Free Fire, Fortnite Mobile)
- **PC**: 6 games (CS2, Valorant, LoL, Dota 2, Apex Legends, Rocket League)
- **PlayStation**: 5 games (FIFA 24, COD MW3, GT7, SF6, Tekken 8)
- **Cross-Platform**: 1 game (Fortnite)

## Game View APIs

### 1. Get Game Events
**Endpoint:** `GET /games/:id/events`

**Query Parameters:**
- `status` (optional): Filter by event status (upcoming, ongoing, past)
- `limit` (optional): Number of events to return (default: 20)
- `page` (optional): Page number for pagination (default: 1)

**Response:**
```json
{
  "data": {
    "events": [
      {
        "id": "event_id",
        "title": "BGMI Winter Championship 2024",
        "description": "The biggest BGMI tournament of the year...",
        "game": "BGMI (Battlegrounds Mobile India)",
        "startDate": "2024-02-15T18:00:00.000Z",
        "endDate": "2024-02-18T22:00:00.000Z",
        "prizePool": 500000,
        "maxParticipants": 64,
        "currentParticipants": 48,
        "status": "upcoming",
        "organizer": "BGMI Esports",
        "thumbnail": "https://example.com/event-thumbnail.jpg",
        "registrationDeadline": "2024-02-10T23:59:59.000Z"
      }
    ],
    "total": 25,
    "upcoming": 8,
    "ongoing": 2,
    "past": 15
  },
  "message": "Game events retrieved successfully",
  "success": true
}
```

### 2. Get Game News
**Endpoint:** `GET /games/:id/news`

**Query Parameters:**
- `category` (optional): Filter by category (update, tournament, patch, announcement, community)
- `limit` (optional): Number of news items to return (default: 10)
- `page` (optional): Page number for pagination (default: 1)

**Response:**
```json
{
  "data": [
    {
      "id": "news_id",
      "title": "BGMI Season 3.0 Update: New Map and Weapons",
      "content": "Full article content here...",
      "summary": "BGMI introduces a new map called Sanhok 2.0 with enhanced graphics and new weapon additions including the M416 Glacier skin.",
      "thumbnail": "https://example.com/news-thumbnail.jpg",
      "author": "BGMI Team",
      "publishedAt": "2024-01-20T10:00:00.000Z",
      "gameId": "game_id",
      "category": "update",
      "tags": ["season3", "newmap", "weapons", "sanhok"],
      "readTime": 5
    },
    {
      "id": "news_id_2",
      "title": "BGMI Pro League 2024 Registration Opens",
      "content": "Full article content here...",
      "summary": "Registration for the biggest BGMI tournament of 2024 is now open with a prize pool of ₹2 crores.",
      "thumbnail": "https://example.com/tournament-news.jpg",
      "author": "Tournament Team",
      "publishedAt": "2024-01-18T14:30:00.000Z",
      "gameId": "game_id",
      "category": "tournament",
      "tags": ["proleague", "tournament", "registration"],
      "readTime": 3
    }
  ],
  "message": "Game news retrieved successfully",
  "success": true
}
```

### 3. Get Game Updates
**Endpoint:** `GET /games/:id/updates`

**Query Parameters:**
- `type` (optional): Filter by update type (major, minor, hotfix, balance)
- `limit` (optional): Number of updates to return (default: 10)

**Response:**
```json
{
  "data": [
    {
      "id": "update_id",
      "version": "3.0.1",
      "title": "Season 3 Balance Update",
      "description": "Major balance changes to weapons and gameplay mechanics for Season 3.",
      "releaseDate": "2024-01-15T12:00:00.000Z",
      "gameId": "game_id",
      "type": "major",
      "changes": [
        {
          "category": "balance",
          "description": "M416 damage reduced by 5% at long range",
          "impact": "medium"
        },
        {
          "category": "gameplay",
          "description": "New vehicle spawn locations added to Sanhok",
          "impact": "low"
        },
        {
          "category": "bugfix",
          "description": "Fixed issue where players could get stuck in certain buildings",
          "impact": "high"
        }
      ]
    }
  ],
  "message": "Game updates retrieved successfully",
  "success": true
}
```

### 4. Get Game Statistics
**Endpoint:** `GET /games/:id/stats`

**Response:**
```json
{
  "data": {
    "totalEvents": 156,
    "activeEvents": 8,
    "totalPlayers": 2500000,
    "activePlayers": 450000,
    "totalPrizePool": 15000000,
    "averageEventSize": 32,
    "topRegions": [
      {"region": "India", "playerCount": 1800000},
      {"region": "Southeast Asia", "playerCount": 700000}
    ],
    "monthlyGrowth": 12.5,
    "eventFrequency": "weekly"
  },
  "message": "Game statistics retrieved successfully",
  "success": true
}
```

### 5. Get Featured Game Content
**Endpoint:** `GET /games/:id/featured`

**Response:**
```json
{
  "data": {
    "featuredEvent": {
      "id": "event_id",
      "title": "BGMI World Championship 2024",
      "prizePool": 2000000,
      "startDate": "2024-03-01T00:00:00.000Z",
      "thumbnail": "https://example.com/featured-event.jpg"
    },
    "latestNews": {
      "id": "news_id",
      "title": "Major Update 3.1 Coming Soon",
      "summary": "Get ready for the biggest update yet...",
      "publishedAt": "2024-01-22T08:00:00.000Z",
      "thumbnail": "https://example.com/latest-news.jpg"
    },
    "recentUpdate": {
      "id": "update_id",
      "version": "3.0.2",
      "title": "Hotfix Update",
      "releaseDate": "2024-01-20T16:00:00.000Z"
    }
  },
  "message": "Featured game content retrieved successfully",
  "success": true
}
```

## Event Leaderboard APIs

### 1. Get Ongoing Events with Leaderboards
**Endpoint:** `GET /events/live/leaderboards`

**Query Parameters:**
- `game` (optional): Filter by specific game
- `limit` (optional): Number of events to return (default: 10)

**Response:**
```json
{
  "data": [
    {
      "event": {
        "id": "event_id",
        "title": "BGMI Winter Championship 2024",
        "description": "The biggest BGMI tournament of the year...",
        "game": "BGMI (Battlegrounds Mobile India)",
        "startDate": "2024-02-15T18:00:00.000Z",
        "endDate": "2024-02-18T22:00:00.000Z",
        "prizePool": 500000,
        "maxParticipants": 64,
        "currentParticipants": 48,
        "status": "live",
        "organizer": "BGMI Esports",
        "thumbnail": "https://example.com/event-thumbnail.jpg"
      },
      "leaderboard": [
        {
          "rank": 1,
          "user": {
            "id": "user_id",
            "username": "BGMIPro",
            "avatar": "https://example.com/avatar.jpg",
            "level": 30
          },
          "stats": {
            "rankPoints": 3200,
            "wins": 12,
            "winRate": 85.7,
            "kills": 156,
            "averageDamage": 2150,
            "matchesPlayed": 14
          },
          "change": "+2"
        }
      ],
      "lastUpdated": "2024-02-16T14:30:00.000Z",
      "nextUpdate": "2024-02-16T14:35:00.000Z"
    }
  ],
  "message": "Live event leaderboards retrieved successfully",
  "success": true
}
```

### 2. Get Event Leaderboard by ID
**Endpoint:** `GET /events/:eventId/leaderboard`

**Query Parameters:**
- `limit` (optional): Number of entries to return (default: 50)
- `page` (optional): Page number for pagination (default: 1)

**Response:**
```json
{
  "data": {
    "event": {
      "id": "event_id",
      "title": "BGMI Winter Championship 2024",
      "game": "BGMI (Battlegrounds Mobile India)",
      "status": "live",
      "prizePool": 500000,
      "currentParticipants": 48
    },
    "leaderboard": [
      {
        "rank": 1,
        "user": {
          "id": "user_id",
          "username": "BGMIPro",
          "avatar": "https://example.com/avatar.jpg",
          "level": 30
        },
        "eventStats": {
          "totalPoints": 3200,
          "matchesPlayed": 14,
          "wins": 12,
          "kills": 156,
          "deaths": 8,
          "kdr": 19.5,
          "averageDamage": 2150,
          "survivalTime": "18h 45m",
          "placement": [1, 1, 2, 1, 3, 1, 1, 2, 1, 1, 4, 1, 1, 2]
        },
        "change": "+2",
        "previousRank": 3
      }
    ],
    "totalParticipants": 48,
    "lastUpdated": "2024-02-16T14:30:00.000Z",
    "updateFrequency": "5 minutes",
    "currentPage": 1,
    "totalPages": 1
  },
  "message": "Event leaderboard retrieved successfully",
  "success": true
}
```

### 3. Get User's Position in Event
**Endpoint:** `GET /events/:eventId/leaderboard/users/:userId`  
**Headers:** `Authorization: Bearer <token>`

**Response:**
```json
{
  "data": {
    "user": {
      "id": "user_id",
      "username": "ProGamer123",
      "avatar": "https://example.com/avatar.jpg",
      "level": 25
    },
    "position": {
      "rank": 15,
      "totalParticipants": 48,
      "percentile": 68.8
    },
    "eventStats": {
      "totalPoints": 2450,
      "matchesPlayed": 12,
      "wins": 7,
      "kills": 89,
      "deaths": 12,
      "kdr": 7.4,
      "averageDamage": 1850,
      "survivalTime": "14h 20m"
    },
    "change": "-3",
    "previousRank": 12,
    "nearbyPlayers": [
      {
        "rank": 13,
        "username": "PlayerAbove1",
        "totalPoints": 2520
      },
      {
        "rank": 14,
        "username": "PlayerAbove2",
        "totalPoints": 2485
      },
      {
        "rank": 16,
        "username": "PlayerBelow1",
        "totalPoints": 2420
      },
      {
        "rank": 17,
        "username": "PlayerBelow2",
        "totalPoints": 2380
      }
    ]
  },
  "message": "User event position retrieved successfully",
  "success": true
}
```

### 4. Get Event Leaderboard History
**Endpoint:** `GET /events/:eventId/leaderboard/history`

**Query Parameters:**
- `userId` (optional): Get history for specific user
- `hours` (optional): Number of hours to retrieve (default: 24, max: 72)

**Response:**
```json
{
  "data": {
    "event": {
      "id": "event_id",
      "title": "BGMI Winter Championship 2024"
    },
    "snapshots": [
      {
        "timestamp": "2024-02-16T12:00:00.000Z",
        "topPlayers": [
          {
            "rank": 1,
            "username": "BGMIPro",
            "totalPoints": 2800
          },
          {
            "rank": 2,
            "username": "SniperKing",
            "totalPoints": 2650
          }
        ]
      },
      {
        "timestamp": "2024-02-16T14:00:00.000Z",
        "topPlayers": [
          {
            "rank": 1,
            "username": "BGMIPro",
            "totalPoints": 3200
          },
          {
            "rank": 2,
            "username": "SniperKing",
            "totalPoints": 2950
          }
        ]
      }
    ],
    "userHistory": {
      "userId": "user_id",
      "username": "ProGamer123",
      "positions": [
        {
          "timestamp": "2024-02-16T12:00:00.000Z",
          "rank": 12,
          "totalPoints": 2200
        },
        {
          "timestamp": "2024-02-16T14:00:00.000Z",
          "rank": 15,
          "totalPoints": 2450
        }
      ]
    }
  },
  "message": "Event leaderboard history retrieved successfully",
  "success": true
}
```

### 5. Get Live Event Statistics
**Endpoint:** `GET /events/:eventId/stats/live`

**Response:**
```json
{
  "data": {
    "event": {
      "id": "event_id",
      "title": "BGMI Winter Championship 2024",
      "status": "live"
    },
    "liveStats": {
      "totalKills": 2456,
      "totalDeaths": 1890,
      "averageKDR": 1.3,
      "totalDamage": 4567890,
      "averageDamage": 1850,
      "longestKillDistance": 450,
      "mostKillsInMatch": 18,
      "currentLeader": {
        "username": "BGMIPro",
        "totalPoints": 3200,
        "lead": 250
      },
      "recentActivity": [
        {
          "timestamp": "2024-02-16T14:28:00.000Z",
          "type": "kill",
          "player": "SniperKing",
          "description": "eliminated PlayerX with headshot"
        },
        {
          "timestamp": "2024-02-16T14:27:30.000Z",
          "type": "position_change",
          "player": "BGMIPro",
          "description": "moved to rank #1"
        }
      ]
    },
    "matchProgress": {
      "currentMatch": 15,
      "totalMatches": 20,
      "timeRemaining": "3h 45m",
      "nextMatchStart": "2024-02-16T15:00:00.000Z"
    }
  },
  "message": "Live event statistics retrieved successfully",
  "success": true
}
```

This API specification covers all the functionality needed for the EsportsHub platform based on the current React application structure and features.