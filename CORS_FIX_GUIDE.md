# CORS Error Fix Guide

## What's Happening

**CORS (Cross-Origin Resource Sharing)** is a browser security feature that blocks requests from one domain to another unless the server explicitly allows it.

- ✅ **Postman works**: Postman doesn't enforce CORS policies
- ❌ **Browser fails**: Browsers block cross-origin requests for security
- 🌐 **Your situation**: React app (`localhost:3000`) trying to call API (`192.168.1.80:5105`)

## The Fix Applied

### 1. Added Proxy Configuration
```json
// package.json
"proxy": "http://192.168.1.80:5105"
```

### 2. Updated API URLs
- **Development**: Uses `/api` (proxied through React dev server)
- **Production**: Uses direct URL `http://192.168.1.80:5105/api`

### 3. How It Works
```
Browser Request: localhost:3000/api/Account/Login
       ↓
React Dev Server Proxy: Forwards to http://192.168.1.80:5105/api/Account/Login
       ↓
Your API Server: Receives request as if it came from the same origin
```

## Testing the Fix

1. **Restart the development server** (important for proxy to work):
   ```bash
   npm start
   ```

2. **Test in the debug panel**:
   - Click "Test Login API" 
   - Should now use `/api/Account/Login` instead of full URL
   - No more CORS errors

3. **Check browser console**:
   - Should see requests to `/api/...` instead of `http://192.168.1.80:5105/api/...`
   - No CORS error messages

## Alternative Solutions (if proxy doesn't work)

### Option 1: Add CORS Headers to Your API Server
Add these headers to your API server responses:
```
Access-Control-Allow-Origin: http://localhost:3000
Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS
Access-Control-Allow-Headers: Content-Type, Authorization, accept
```

### Option 2: Disable CORS in Chrome (Development Only)
Start Chrome with CORS disabled (NOT recommended for production):
```bash
# Mac
open -n -a /Applications/Google\ Chrome.app/Contents/MacOS/Google\ Chrome --args --user-data-dir="/tmp/chrome_dev_test" --disable-web-security

# Windows
chrome.exe --user-data-dir="c:/temp" --disable-web-security
```

### Option 3: Use Browser Extension
Install a CORS browser extension like "CORS Unblock" (development only).

## Current Setup

- **Development**: All API calls go through proxy (`/api/*` → `http://192.168.1.80:5105/api/*`)
- **Production**: Direct API calls to `http://192.168.1.80:5105/api`
- **Environment**: Automatically detects and uses appropriate URL

## Next Steps

1. **Restart your React app**: `npm start`
2. **Test the login**: Use the debug panel
3. **Check for success**: No more CORS errors in console

The proxy solution is the cleanest approach for development and doesn't require changes to your API server.