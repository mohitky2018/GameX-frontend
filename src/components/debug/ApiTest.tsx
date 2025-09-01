import React, { useState } from 'react';
import { eventService } from '../../services/eventService';
import { testApiConnection } from '../../utils/apiTest';
import { corsAwareFetch, testCORS, getCORSInstructions } from '../../utils/corsWorkaround';

export const ApiTest: React.FC = () => {
  const [testResults, setTestResults] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [apiStatus, setApiStatus] = useState<'unknown' | 'api' | 'mock'>('unknown');

  const runApiTests = async () => {
    setIsLoading(true);
    setTestResults([]);
    const results: string[] = [];

    try {
      // Test 1: Direct API connection test
      results.push('=== DIRECT API CONNECTION TEST ===');
      const connectionResults = await testApiConnection();
      results.push(...connectionResults);
      
      results.push('');
      results.push('=== SERVICE LAYER TESTS ===');
      
      // Test 2: Get Events through service
      results.push('🔍 Testing eventService.getEvents...');
      const eventsResult = await eventService.getEvents({ limit: 5 });
      results.push(`✅ getEvents: Found ${eventsResult.events.length} events`);
      
      // Check if we're using mock data by looking at event IDs
      const firstEvent = eventsResult.events[0];
      if (firstEvent && firstEvent.id.startsWith('event_')) {
        setApiStatus('mock');
        results.push('📝 Using mock data (API unavailable)');
      } else {
        setApiStatus('api');
        results.push('🌐 Using real API data');
      }
      
      // Test 3: Get Featured Events
      results.push('🔍 Testing getFeaturedEvents...');
      const featuredEvents = await eventService.getFeaturedEvents();
      results.push(`✅ getFeaturedEvents: Found ${featuredEvents.length} events`);
      
      // Test 4: Get Upcoming Events
      results.push('🔍 Testing getUpcomingEvents...');
      const upcomingEvents = await eventService.getUpcomingEvents(3);
      results.push(`✅ getUpcomingEvents: Found ${upcomingEvents.length} events`);
      
      results.push('🎉 All API tests completed successfully!');
    } catch (error) {
      results.push(`❌ API test failed: ${error}`);
      setApiStatus('mock');
    }

    setTestResults(results);
    setIsLoading(false);
  };

  const runDirectApiTest = async () => {
    setIsLoading(true);
    setTestResults([]);
    
    const results = await testApiConnection();
    setTestResults(results);
    setIsLoading(false);
  };

  const testLoginEndpoint = async () => {
    setIsLoading(true);
    setTestResults([]);
    const results: string[] = [];
    
    try {
      results.push('🔍 Testing Login endpoint...');
      const loginUrl = 'http://192.168.1.80:5105/api/Account/Login';
      results.push(`📍 URL: ${loginUrl}`);
      
      // First test CORS support
      results.push('🌐 Testing CORS support...');
      const corsTest = await testCORS(loginUrl);
      if (corsTest.corsSupported) {
        results.push('✅ CORS is supported');
      } else {
        results.push(`❌ CORS not supported: ${corsTest.error}`);
        results.push('💡 Your API server needs CORS configuration');
      }
      
      // Try the actual login request
      const response = await corsAwareFetch(loginUrl, {
        method: 'POST',
        body: JSON.stringify({
          loginIdentifier: "mohitky@gmail.com",
          password: "Mohitky7091@"
        })
      });
      
      results.push(`📊 Response status: ${response.status} ${response.statusText}`);
      
      if (response.ok) {
        try {
          const data = await response.json();
          results.push('✅ Login endpoint is accessible');
          results.push(`📦 Response type: ${typeof data}`);
          if (data && typeof data === 'object') {
            results.push(`🔑 Response keys: ${Object.keys(data).join(', ')}`);
          }
          setApiStatus('api');
        } catch (jsonError) {
          results.push('⚠️ Response received but not JSON');
          setApiStatus('api');
        }
      } else {
        try {
          const errorText = await response.text();
          results.push(`❌ Login failed: ${response.status}`);
          results.push(`📝 Error: ${errorText}`);
        } catch {
          results.push(`❌ Login failed: ${response.status} (no response body)`);
        }
      }
      
    } catch (error: any) {
      results.push(`❌ Login test failed: ${error.message}`);
      if (error.message.includes('CORS')) {
        results.push('');
        results.push('🔧 CORS FIX NEEDED:');
        const instructions = getCORSInstructions();
        instructions.split('\n').forEach(line => {
          if (line.trim()) results.push(line);
        });
      }
      setApiStatus('mock');
    }
    
    setTestResults(results);
    setIsLoading(false);
  };



  return (
    <div className="fixed bottom-4 right-4 bg-background-secondary p-4 rounded-lg border border-gray-700 max-w-lg">
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-white font-semibold">API Debug Panel</h3>
        {apiStatus !== 'unknown' && (
          <span className={`px-2 py-1 rounded text-xs font-semibold ${
            apiStatus === 'api' ? 'bg-green-500 text-white' : 'bg-yellow-500 text-black'
          }`}>
            {apiStatus === 'api' ? 'LIVE API' : 'MOCK DATA'}
          </span>
        )}
      </div>
      
      <div className="space-y-2 mb-3">
        <button
          onClick={testLoginEndpoint}
          disabled={isLoading}
          className="btn-primary w-full text-xs"
        >
          {isLoading ? 'Testing...' : 'Test Login API'}
        </button>
        
        <button
          onClick={runDirectApiTest}
          disabled={isLoading}
          className="btn-secondary w-full text-xs"
        >
          {isLoading ? 'Testing...' : 'Test Events API'}
        </button>
        
        <button
          onClick={runApiTests}
          disabled={isLoading}
          className="btn-secondary w-full text-xs"
        >
          {isLoading ? 'Testing...' : 'Full Service Test'}
        </button>
      </div>
      
      <div className="max-h-60 overflow-y-auto text-xs">
        {testResults.map((result, index) => (
          <div key={index} className={`mb-1 ${
            result.startsWith('===') ? 'text-primary-orange font-semibold' :
            result.startsWith('✅') ? 'text-green-400' :
            result.startsWith('❌') ? 'text-red-400' :
            result.startsWith('🔍') ? 'text-blue-400' :
            result.startsWith('💡') ? 'text-yellow-400' :
            'text-text-secondary'
          }`}>
            {result}
          </div>
        ))}
      </div>
    </div>
  );
};