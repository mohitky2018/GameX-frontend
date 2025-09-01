// Simple API test utility
import { eventService } from '../services/eventService';

export const testEventApi = async () => {
  try {
    console.log('Testing Events API...');
    
    // Test getting events
    const eventsResult = await eventService.getEvents({ limit: 5 });
    console.log('✅ Events API working:', eventsResult);
    
    // Test getting featured events
    const featuredEvents = await eventService.getFeaturedEvents();
    console.log('✅ Featured Events API working:', featuredEvents);
    
    // Test getting upcoming events
    const upcomingEvents = await eventService.getUpcomingEvents(3);
    console.log('✅ Upcoming Events API working:', upcomingEvents);
    
    return true;
  } catch (error) {
    console.error('❌ API Test Failed:', error);
    return false;
  }
};

// Uncomment to run test in browser console
// testEventApi();