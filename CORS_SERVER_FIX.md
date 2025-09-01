# Fix CORS on Your API Server

The CORS error happens because your API server at `http://192.168.1.80:5105` doesn't allow requests from `http://localhost:3000`.

## Quick Fix for .NET Core API

Add this to your `Program.cs` or `Startup.cs`:

```csharp
// Add this before app.Build()
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowReactApp", policy =>
    {
        policy.WithOrigins("http://localhost:3000")
              .AllowAnyMethod()
              .AllowAnyHeader();
    });
});

var app = builder.Build();

// Add this after var app = builder.Build()
app.UseCors("AllowReactApp");
```

## Alternative: Allow All Origins (Development Only)

```csharp
builder.Services.AddCors(options =>
{
    options.AddDefaultPolicy(policy =>
    {
        policy.AllowAnyOrigin()
              .AllowAnyMethod()
              .AllowAnyHeader();
    });
});

var app = builder.Build();
app.UseCors();
```

## For Other Frameworks

### Express.js (Node.js)
```javascript
const cors = require('cors');
app.use(cors({
    origin: 'http://localhost:3000'
}));
```

### Spring Boot (Java)
```java
@CrossOrigin(origins = "http://localhost:3000")
@RestController
public class YourController {
    // your endpoints
}
```

## Manual Headers (Any Framework)

Add these headers to all your API responses:

```
Access-Control-Allow-Origin: http://localhost:3000
Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS
Access-Control-Allow-Headers: Content-Type, Authorization, accept
```

## Test After Adding CORS

1. Restart your API server
2. Use the "Test Login API" button in the React app
3. Should see "✅ CORS is supported" message

## Why This Happens

- ✅ **Postman**: Doesn't enforce CORS (it's not a browser)
- ❌ **Browser**: Enforces CORS for security
- 🔧 **Solution**: Configure your API server to allow browser requests

After adding CORS to your API server, the React app will work exactly like Postman!