// Simple API test utility
export const testApiConnection = async (baseUrl: string = 'http://192.168.1.80:5105/api') => {
  const results: string[] = [];
  
  try {
    results.push('🔍 Testing API connection...');
    results.push(`📍 Base URL: ${baseUrl}`);
    
    // Test 1: Simple fetch to events endpoint
    const eventsUrl = `${baseUrl}/Events/GetEvents`;
    results.push(`🌐 Testing: ${eventsUrl}`);
    
    const response = await fetch(eventsUrl, {
      method: 'GET',
      headers: {
        'Accept': '*/*',
        'Content-Type': 'application/json',
      },
      mode: 'cors', // This will help identify CORS issues
    });
    
    results.push(`📊 Response status: ${response.status} ${response.statusText}`);
    results.push(`📋 Response headers: ${JSON.stringify(Object.fromEntries(response.headers.entries()))}`);
    
    if (response.ok) {
      const data = await response.json();
      results.push(`✅ Response received successfully`);
      results.push(`📦 Data type: ${typeof data}`);
      results.push(`🔢 Is array: ${Array.isArray(data)}`);
      
      if (data && typeof data === 'object') {
        results.push(`🔑 Data keys: ${Object.keys(data).join(', ')}`);
        
        // Check for common response patterns
        if (data.isSuccess !== undefined) {
          results.push(`✨ Has isSuccess wrapper: ${data.isSuccess}`);
        }
        if (data.data !== undefined) {
          results.push(`📂 Has data property: ${typeof data.data}`);
        }
        if (Array.isArray(data)) {
          results.push(`📊 Array length: ${data.length}`);
        } else if (data.events && Array.isArray(data.events)) {
          results.push(`📊 Events array length: ${data.events.length}`);
        }
      }
      
      results.push(`🎉 API connection test successful!`);
    } else {
      results.push(`❌ API returned error: ${response.status} ${response.statusText}`);
      const errorText = await response.text();
      results.push(`📝 Error details: ${errorText}`);
    }
    
  } catch (error: any) {
    results.push(`❌ API connection failed: ${error.message}`);
    
    // Identify common error types
    if (error.message?.includes('CORS')) {
      results.push(`🚫 CORS Error: The API server needs to allow cross-origin requests`);
      results.push(`💡 Solution: Add CORS headers to your API server or use a proxy`);
    } else if (error.message?.includes('NetworkError') || error.message?.includes('Failed to fetch')) {
      results.push(`🌐 Network Error: Cannot reach the API server`);
      results.push(`💡 Check: Is the API server running on ${baseUrl}?`);
    } else if (error.message?.includes('timeout')) {
      results.push(`⏰ Timeout Error: API server is not responding quickly enough`);
    }
  }
  
  return results;
};

// Test with different URLs
export const testMultipleEndpoints = async () => {
  const baseUrl = 'http://192.168.1.80:5105/api';
  const endpoints = [
    '/Events/GetEvents',
    '/Events/GetFeaturedEvents/featured',
    '/Events/GetUpcomingEvents/upcoming',
    '/Games/GetGames',
  ];
  
  const allResults: { endpoint: string; results: string[] }[] = [];
  
  for (const endpoint of endpoints) {
    const results: string[] = [];
    const fullUrl = `${baseUrl}${endpoint}`;
    
    try {
      results.push(`🔍 Testing: ${endpoint}`);
      const response = await fetch(fullUrl, {
        method: 'GET',
        headers: {
          'Accept': '*/*',
          'Content-Type': 'application/json',
        },
        mode: 'cors',
      });
      
      if (response.ok) {
        const data = await response.json();
        results.push(`✅ Success - Status: ${response.status}`);
        results.push(`📦 Data type: ${typeof data}, Array: ${Array.isArray(data)}`);
      } else {
        results.push(`❌ Failed - Status: ${response.status} ${response.statusText}`);
      }
    } catch (error: any) {
      results.push(`❌ Error: ${error.message}`);
    }
    
    allResults.push({ endpoint, results });
  }
  
  return allResults;
};