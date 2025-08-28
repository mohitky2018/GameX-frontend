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
  "avatar": "new_avatar_url"
}
```

**Response:**
```json
{
  "data": {
    // Updated user object
  },
  "message": "Profile updated successfully",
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
- `genre` (optional): Filter by genre

**Response:**
```json
{
  "data": [
    {
      "id": "game_id",
      "name": "Counter-Strike 2",
      "description": "The legendary tactical FPS returns...",
      "thumbnail": "https://example.com/game-thumbnail.jpg",
      "genre": "FPS",
      "publisher": "Valve",
      "releaseDate": "2023-09-27T00:00:00.000Z",
      "playerCount": 850000,
      "isActive": true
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
    "name": "Counter-Strike 2",
    // ... full game object
  },
  "message": "Game retrieved successfully",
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

## Team APIs

### 1. Get All Teams
**Endpoint:** `GET /teams`

**Query Parameters:**
- `page` (optional): Page number
- `limit` (optional): Items per page
- `search` (optional): Search team names

**Response:**
```json
{
  "data": {
    "teams": [
      {
        "id": "team_id",
        "name": "Elite Gamers",
        "description": "Professional esports team",
        "logo": "https://example.com/team-logo.jpg",
        "members": [
          {
            "id": "user_id",
            "username": "ProGamer123",
            "avatar": "avatar_url",
            "level": 25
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
      }
    ],
    "total": 15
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

## Leaderboard APIs

### 1. Get Global Leaderboards
**Endpoint:** `GET /leaderboards`

**Query Parameters:**
- `game` (optional): Filter by specific game
- `type` (optional): Type of leaderboard (users, teams)
- `period` (optional): Time period (weekly, monthly, all-time)
- `limit` (optional): Number of entries (default: 50)

**Response:**
```json
{
  "data": [
    {
      "rank": 1,
      "user": {
        "id": "user_id",
        "username": "ProGamer123",
        "avatar": "avatar_url",
        "level": 25
      },
      "stats": {
        "rankPoints": 2850,
        "wins": 95,
        "winRate": 63.3
      },
      "change": "+2" // Position change from last period
    }
  ],
  "message": "Leaderboards retrieved successfully",
  "success": true
}
```

### 2. Get Team Leaderboards
**Endpoint:** `GET /leaderboards/teams`

**Query Parameters:**
- `game` (optional): Filter by specific game
- `period` (optional): Time period
- `limit` (optional): Number of entries

**Response:**
```json
{
  "data": [
    {
      "rank": 1,
      "team": {
        "id": "team_id",
        "name": "Elite Gamers",
        "logo": "logo_url"
      },
      "stats": {
        "tournamentWins": 5,
        "totalPrizeWon": 75000,
        "winRate": 71.1
      },
      "change": "0"
    }
  ],
  "message": "Team leaderboards retrieved successfully",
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

This API specification covers all the functionality needed for the EsportsHub platform based on the current React application structure and features.