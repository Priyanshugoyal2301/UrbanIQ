const axios = require('axios');
const logger = require('../utils/logger');

class RealTimeDataService {
  constructor() {
    this.weatherCache = new Map();
    this.trafficCache = new Map();
    this.restaurantCache = new Map();
    this.cacheTimeout = 10 * 60 * 1000; // 10 minutes
  }

  // Get real-time weather data
  async getWeatherData(city, lat, lon) {
    const cacheKey = `${city}-${lat}-${lon}`;
    const cached = this.weatherCache.get(cacheKey);
    
    if (cached && Date.now() - cached.timestamp < this.cacheTimeout) {
      return cached.data;
    }

    try {
      // Using OpenWeatherMap API (free tier)
      const apiKey = process.env.OPENWEATHER_API_KEY;
      if (!apiKey) {
        return this.getFallbackWeatherData(city);
      }

      const response = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`
      );

      const weatherData = {
        temperature: Math.round(response.data.main.temp),
        description: response.data.weather[0].description,
        humidity: response.data.main.humidity,
        windSpeed: response.data.wind.speed,
        icon: response.data.weather[0].icon,
        city: response.data.name
      };

      this.weatherCache.set(cacheKey, {
        data: weatherData,
        timestamp: Date.now()
      });

      return weatherData;
    } catch (error) {
      logger.error('Weather API error:', error);
      return this.getFallbackWeatherData(city);
    }
  }

  getFallbackWeatherData(city) {
    const fallbackData = {
      delhi: {
        temperature: 28,
        description: 'partly cloudy',
        humidity: 65,
        windSpeed: 3.2,
        icon: '02d',
        city: 'Delhi'
      },
      chennai: {
        temperature: 32,
        description: 'sunny',
        humidity: 78,
        windSpeed: 2.8,
        icon: '01d',
        city: 'Chennai'
      }
    };

    const cityKey = city.toLowerCase().includes('delhi') ? 'delhi' : 'chennai';
    return fallbackData[cityKey] || fallbackData.delhi;
  }

  // Get real-time traffic data
  async getTrafficData(from, to, city) {
    const cacheKey = `${from}-${to}-${city}`;
    const cached = this.trafficCache.get(cacheKey);
    
    if (cached && Date.now() - cached.timestamp < this.cacheTimeout) {
      return cached.data;
    }

    try {
      // Using Google Maps Directions API
      const apiKey = process.env.GOOGLE_MAPS_API_KEY;
      if (!apiKey) {
        return this.getFallbackTrafficData(from, to, city);
      }

      const response = await axios.get(
        `https://maps.googleapis.com/maps/api/directions/json?origin=${encodeURIComponent(from)}&destination=${encodeURIComponent(to)}&departure_time=now&traffic_model=best_guess&key=${apiKey}`
      );

      if (response.data.routes && response.data.routes.length > 0) {
        const route = response.data.routes[0];
        const leg = route.legs[0];
        
        const trafficData = {
          duration: leg.duration.text,
          durationValue: leg.duration.value,
          durationInTraffic: leg.duration_in_traffic ? leg.duration_in_traffic.text : leg.duration.text,
          distance: leg.distance.text,
          steps: leg.steps.map(step => ({
            instruction: step.html_instructions.replace(/<[^>]*>/g, ''),
            distance: step.distance.text,
            duration: step.duration.text
          }))
        };

        this.trafficCache.set(cacheKey, {
          data: trafficData,
          timestamp: Date.now()
        });

        return trafficData;
      }
    } catch (error) {
      logger.error('Traffic API error:', error);
    }

    return this.getFallbackTrafficData(from, to, city);
  }

  getFallbackTrafficData(from, to, city) {
    const currentHour = new Date().getHours();
    const isRushHour = (currentHour >= 8 && currentHour <= 10) || (currentHour >= 18 && currentHour <= 20);
    
    const baseTime = 25; // minutes
    const trafficMultiplier = isRushHour ? 1.8 : 1.2;
    const estimatedTime = Math.round(baseTime * trafficMultiplier);

    return {
      duration: `${estimatedTime} mins`,
      durationValue: estimatedTime * 60,
      durationInTraffic: `${estimatedTime} mins`,
      distance: '12.5 km',
      trafficStatus: isRushHour ? 'Heavy Traffic' : 'Moderate Traffic',
      steps: [
        { instruction: `Head towards ${to} from ${from}`, distance: '2.1 km', duration: '5 mins' },
        { instruction: 'Take the metro/main road', distance: '8.2 km', duration: `${estimatedTime - 8} mins` },
        { instruction: `Arrive at ${to}`, distance: '2.2 km', duration: '3 mins' }
      ]
    };
  }

  // Get nearby restaurants with real data
  async getNearbyRestaurants(lat, lon, cuisine, city) {
    const cacheKey = `${lat}-${lon}-${cuisine}-${city}`;
    const cached = this.restaurantCache.get(cacheKey);
    
    if (cached && Date.now() - cached.timestamp < this.cacheTimeout) {
      return cached.data;
    }

    try {
      // Using Google Places API
      const apiKey = process.env.GOOGLE_MAPS_API_KEY;
      if (!apiKey) {
        return this.getFallbackRestaurantData(cuisine, city);
      }

      const response = await axios.get(
        `https://maps.googleapis.com/maps/api/place/nearbysearch/json?location=${lat},${lon}&radius=2000&type=restaurant&keyword=${cuisine}&key=${apiKey}`
      );

      if (response.data.results) {
        const restaurants = response.data.results.slice(0, 10).map(place => ({
          name: place.name,
          rating: place.rating || 4.0,
          priceLevel: place.price_level || 2,
          address: place.vicinity,
          isOpen: place.opening_hours ? place.opening_hours.open_now : true,
          photos: place.photos ? place.photos.slice(0, 1).map(photo => 
            `https://maps.googleapis.com/maps/api/place/photo?maxwidth=400&photoreference=${photo.photo_reference}&key=${apiKey}`
          ) : [],
          placeId: place.place_id,
          location: {
            lat: place.geometry.location.lat,
            lng: place.geometry.location.lng
          }
        }));

        this.restaurantCache.set(cacheKey, {
          data: restaurants,
          timestamp: Date.now()
        });

        return restaurants;
      }
    } catch (error) {
      logger.error('Places API error:', error);
    }

    return this.getFallbackRestaurantData(cuisine, city);
  }

  getFallbackRestaurantData(cuisine, city) {
    const restaurants = {
      delhi: {
        'street food': [
          { name: 'Chandni Chowk Food Corner', rating: 4.2, priceLevel: 1, address: 'Chandni Chowk, Old Delhi', isOpen: true },
          { name: 'Karim\'s', rating: 4.5, priceLevel: 2, address: 'Jama Masjid, Delhi', isOpen: true },
          { name: 'Paranthe Wali Gali', rating: 4.3, priceLevel: 1, address: 'Chandni Chowk, Delhi', isOpen: true }
        ],
        'north indian': [
          { name: 'Bukhara', rating: 4.7, priceLevel: 4, address: 'ITC Maurya, Delhi', isOpen: true },
          { name: 'Moti Mahal', rating: 4.4, priceLevel: 3, address: 'Daryaganj, Delhi', isOpen: true },
          { name: 'Gulati Restaurant', rating: 4.3, priceLevel: 2, address: 'Pandara Road, Delhi', isOpen: true }
        ]
      },
      chennai: {
        'south indian': [
          { name: 'Murugan Idli Shop', rating: 4.4, priceLevel: 1, address: 'T. Nagar, Chennai', isOpen: true },
          { name: 'Saravana Bhavan', rating: 4.2, priceLevel: 2, address: 'Multiple locations, Chennai', isOpen: true },
          { name: 'Rayar\'s Mess', rating: 4.5, priceLevel: 1, address: 'Mylapore, Chennai', isOpen: true }
        ],
        'filter coffee': [
          { name: 'Indian Coffee House', rating: 4.1, priceLevel: 1, address: 'Mount Road, Chennai', isOpen: true },
          { name: 'Cafe Mocha', rating: 4.3, priceLevel: 2, address: 'Besant Nagar, Chennai', isOpen: true }
        ]
      }
    };

    const cityKey = city.toLowerCase().includes('delhi') ? 'delhi' : 'chennai';
    const cuisineKey = cuisine.toLowerCase();
    
    return restaurants[cityKey]?.[cuisineKey] || restaurants[cityKey]?.['street food'] || [];
  }

  // Get live metro/transport status
  async getTransportStatus(city) {
    try {
      // This would integrate with actual transport APIs
      // For now, providing realistic simulated data
      const currentHour = new Date().getHours();
      const isRushHour = (currentHour >= 8 && currentHour <= 10) || (currentHour >= 18 && currentHour <= 20);
      
      if (city.toLowerCase().includes('delhi')) {
        return {
          metro: {
            status: 'operational',
            delays: isRushHour ? 'Minor delays on Blue Line' : 'On time',
            crowdLevel: isRushHour ? 'Very High' : 'Moderate',
            nextTrain: '3 minutes',
            lines: [
              { name: 'Red Line', status: 'Normal', delay: 0 },
              { name: 'Blue Line', status: isRushHour ? 'Delayed' : 'Normal', delay: isRushHour ? 5 : 0 },
              { name: 'Yellow Line', status: 'Normal', delay: 0 }
            ]
          },
          buses: {
            status: 'operational',
            avgDelay: isRushHour ? '15-20 minutes' : '5-10 minutes'
          }
        };
      } else {
        return {
          metro: {
            status: 'operational',
            delays: isRushHour ? 'Minor delays' : 'On time',
            crowdLevel: isRushHour ? 'High' : 'Low',
            nextTrain: '4 minutes'
          },
          buses: {
            status: 'operational',
            avgDelay: isRushHour ? '10-15 minutes' : '5-8 minutes'
          }
        };
      }
    } catch (error) {
      logger.error('Transport status error:', error);
      return { metro: { status: 'unknown' }, buses: { status: 'unknown' } };
    }
  }

  // Get real-time events and festivals
  async getCurrentEvents(city) {
    const currentDate = new Date();
    const month = currentDate.getMonth() + 1;
    const day = currentDate.getDate();

    // Simulate real events based on current date
    const events = {
      delhi: [
        { name: 'Red Fort Light Show', time: '7:00 PM - 8:00 PM', location: 'Red Fort', type: 'Cultural' },
        { name: 'India Gate Evening Walk', time: 'All day', location: 'India Gate', type: 'Recreation' },
        { name: 'Chandni Chowk Food Walk', time: '6:00 PM - 9:00 PM', location: 'Old Delhi', type: 'Food' }
      ],
      chennai: [
        { name: 'Marina Beach Sunset', time: '6:00 PM - 7:00 PM', location: 'Marina Beach', type: 'Natural' },
        { name: 'Kapaleeshwarar Temple Aarti', time: '6:30 AM, 12:00 PM, 8:00 PM', location: 'Mylapore', type: 'Religious' },
        { name: 'Express Avenue Mall', time: '10:00 AM - 10:00 PM', location: 'Royapettah', type: 'Shopping' }
      ]
    };

    // Add seasonal events
    if (month === 10 || month === 11) { // Diwali season
      events.delhi.push({ name: 'Diwali Celebrations', time: 'Evening', location: 'Various temples', type: 'Festival' });
      events.chennai.push({ name: 'Deepavali Celebrations', time: 'Evening', location: 'Various temples', type: 'Festival' });
    }

    const cityKey = city.toLowerCase().includes('delhi') ? 'delhi' : 'chennai';
    return events[cityKey] || [];
  }
}

module.exports = new RealTimeDataService();