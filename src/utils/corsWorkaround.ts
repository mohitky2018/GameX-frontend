// CORS workaround utilities

// Custom fetch function that handles CORS better
export const corsAwareFetch = async (url: string, options: RequestInit = {}) => {
  const defaultOptions: RequestInit = {
    mode: 'cors',
    credentials: 'omit',
    headers: {
      'Content-Type': 'application/json',
      'accept': '*/*',
      ...options.headers,
    },
    ...options,
  };

  try {
    console.log('🌐 Making CORS-aware request to:', url);
    const response = await fetch(url, defaultOptions);
    console.log('📡 Response status:', response.status);
    return response;
  } catch (error: any) {
    console.error('❌ CORS Error:', error.message);
    
    // If CORS fails, try with no-cors mode (limited functionality)
    if (error.message.includes('CORS') || error.message.includes('NetworkError')) {
      console.log('🔄 Retrying with no-cors mode...');
      try {
        const noCorsResponse = await fetch(url, {
          ...defaultOptions,
          mode: 'no-cors',
        });
        console.log('✅ No-CORS request completed');
        return noCorsResponse;
      } catch (noCorsError) {
        console.error('❌ No-CORS also failed:', noCorsError);
        throw error; // Throw original CORS error
      }
    }
    
    throw error;
  }
};

// Test if CORS is working for a given URL
export const testCORS = async (url: string): Promise<{
  corsSupported: boolean;
  error?: string;
  status?: number;
}> => {
  try {
    const response = await fetch(url, {
      method: 'OPTIONS',
      mode: 'cors',
      headers: {
        'Origin': window.location.origin,
        'Access-Control-Request-Method': 'POST',
        'Access-Control-Request-Headers': 'Content-Type',
      },
    });
    
    return {
      corsSupported: response.ok,
      status: response.status,
    };
  } catch (error: any) {
    return {
      corsSupported: false,
      error: error.message,
    };
  }
};

// Instructions for user to fix CORS on their API server
export const getCORSInstructions = () => {
  return `
🔧 To fix CORS on your API server, add these headers to your responses:

For .NET Core (Program.cs or Startup.cs):
app.UseCors(builder => builder
    .WithOrigins("http://localhost:3000")
    .AllowAnyMethod()
    .AllowAnyHeader());

For Express.js:
app.use(cors({
    origin: 'http://localhost:3000',
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization', 'accept']
}));

For manual headers:
Access-Control-Allow-Origin: http://localhost:3000
Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS
Access-Control-Allow-Headers: Content-Type, Authorization, accept
  `;
};