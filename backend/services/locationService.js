const axios = require('axios');
const geolib = require('geolib');
const logger = require('../utils/logger');

class LocationService {
  constructor() {
    this.locationCache = new Map();
    this.cacheTimeout = 30 * 60 * 1000; // 30 minutes
    
    // Key locations with coordinates
    this.keyLocations = {
      delhi: {
        'red fort': { lat: 28.6562, lng: 77.2410, name: 'Red Fort' },
        'india gate': { lat: 28.6129, lng: 77.2295, name: 'India Gate' },
        'connaught place': { lat: 28.6315, lng: 77.2167, name: 'Connaught Place' },
        'chandni chowk': { lat: 28.6506, lng: 77.2334, name: 'Chandni Chowk' },
        'qutub minar': { lat: 28.5244, lng: 77.1855, name: 'Qutub Minar' },
        'lotus temple': { lat: 28.5535, lng: 77.2588, name: 'Lotus Temple' },
        'humayun tomb': { lat: 28.5933, lng: 77.2507, name: "Humayun's Tomb" },
        'rajiv chowk': { lat: 28.6328, lng: 77.2197, name: 'Rajiv Chowk Metro' },
        'new delhi railway station': { lat: 28.6431, lng: 77.2197, name: 'New Delhi Railway Station' },
        'igi airport': { lat: 28.5562, lng: 77.1000, name: 'IGI Airport Delhi' }
      },
      chennai: {
        'marina beach': { lat: 13.0475, lng: 80.2824, name: 'Marina Beach' },
        'fort st george': { lat: 13.0836, lng: 80.2889, name: 'Fort St. George' },
        'kapaleeshwarar temple': { lat: 13.0339, lng: 80.2619, name: 'Kapaleeshwarar Temple' },
        'chennai central': { lat: 13.0827, lng: 80.2707, name: 'Chennai Central Railway Station' },
        'chennai airport': { lat: 12.9941, lng: 80.1709, name: 'Chennai International Airport' },
        't nagar': { lat: 13.0418, lng: 80.2341, name: 'T. Nagar' },
        'mylapore': { lat: 13.0339, lng: 80.2619, name: 'Mylapore' },
        'express avenue': { lat: 13.0569, lng: 80.2511, name: 'Express Avenue Mall' },
        'besant nagar': { lat: 12.9988, lng: 80.2668, name: 'Besant Nagar' },
        'adyar': { lat: 13.0067, lng: 80.2206, name: 'Adyar' }
      }
    };
  }

  // Geocode address to coordinates
  async geocodeAddress(address, city) {
    const cacheKey = `geocode-${address}-${city}`;
    const cached = this.locationCache.get(cacheKey);
    
    if (cached && Date.now() - cached.timestamp < this.cacheTimeout) {
      return cached.data;
    }

    try {
      // First check if it's a known location
      const knownLocation = this.findKnownLocation(address, city);
      if (knownLocation) {
        return knownLocation;
      }

      // Use Google Geocoding API
      const apiKey = process.env.GOOGLE_MAPS_API_KEY;
      if (!apiKey) {
        return this.getFallbackLocation(address, city);
      }

      const response = await axios.get(
        `https://maps.googleapis.com/maps/api/geocode/json?address=${encodeURIComponent(address + ', ' + city)}&key=${apiKey}`
      );

      if (response.data.results && response.data.results.length > 0) {
        const result = response.data.results[0];
        const location = {
          lat: result.geometry.location.lat,
          lng: result.geometry.location.lng,
          name: result.formatted_address,
          placeId: result.place_id
        };

        this.locationCache.set(cacheKey, {
          data: location,
          timestamp: Date.now()
        });

        return location;
      }
    } catch (error) {
      logger.error('Geocoding error:', error);
    }

    return this.getFallbackLocation(address, city);
  }

  findKnownLocation(address, city) {
    const cityKey = city.toLowerCase().includes('delhi') ? 'delhi' : 'chennai';
    const locations = this.keyLocations[cityKey];
    
    const searchTerm = address.toLowerCase();
    for (const [key, location] of Object.entries(locations)) {
      if (searchTerm.includes(key) || key.includes(searchTerm)) {
        return location;
      }
    }
    
    return null;
  }

  getFallbackLocation(address, city) {
    const cityKey = city.toLowerCase().includes('delhi') ? 'delhi' : 'chennai';
    const defaultLocations = {
      delhi: { lat: 28.6139, lng: 77.2090, name: 'Central Delhi' },
      chennai: { lat: 13.0827, lng: 80.2707, name: 'Central Chennai' }
    };
    
    return defaultLocations[cityKey];
  }

  // Get nearby attractions
  async getNearbyAttractions(lat, lng, city, radius = 5000) {
    const cityKey = city.toLowerCase().includes('delhi') ? 'delhi' : 'chennai';
    const allLocations = this.keyLocations[cityKey];
    
    const userLocation = { latitude: lat, longitude: lng };
    const nearbyAttractions = [];

    for (const [key, location] of Object.entries(allLocations)) {
      const distance = geolib.getDistance(
        userLocation,
        { latitude: location.lat, longitude: location.lng }
      );

      if (distance <= radius) {
        nearbyAttractions.push({
          ...location,
          distance: distance,
          distanceText: this.formatDistance(distance),
          walkingTime: Math.round(distance / 80) // Rough walking time in minutes
        });
      }
    }

    // Sort by distance
    nearbyAttractions.sort((a, b) => a.distance - b.distance);
    
    return nearbyAttractions.slice(0, 10);
  }

  formatDistance(meters) {
    if (meters < 1000) {
      return `${meters}m`;
    } else {
      return `${(meters / 1000).toFixed(1)}km`;
    }
  }

  // Get route between two points
  async getRoute(fromLat, fromLng, toLat, toLng, mode = 'driving') {
    try {
      const apiKey = process.env.GOOGLE_MAPS_API_KEY;
      if (!apiKey) {
        return this.getFallbackRoute(fromLat, fromLng, toLat, toLng);
      }

      const response = await axios.get(
        `https://maps.googleapis.com/maps/api/directions/json?origin=${fromLat},${fromLng}&destination=${toLat},${toLng}&mode=${mode}&key=${apiKey}`
      );

      if (response.data.routes && response.data.routes.length > 0) {
        const route = response.data.routes[0];
        const leg = route.legs[0];
        
        return {
          distance: leg.distance.text,
          duration: leg.duration.text,
          steps: leg.steps.map(step => ({
            instruction: step.html_instructions.replace(/<[^>]*>/g, ''),
            distance: step.distance.text,
            duration: step.duration.text,
            startLocation: step.start_location,
            endLocation: step.end_location
          })),
          polyline: route.overview_polyline.points
        };
      }
    } catch (error) {
      logger.error('Route calculation error:', error);
    }

    return this.getFallbackRoute(fromLat, fromLng, toLat, toLng);
  }

  getFallbackRoute(fromLat, fromLng, toLat, toLng) {
    const distance = geolib.getDistance(
      { latitude: fromLat, longitude: fromLng },
      { latitude: toLat, longitude: toLng }
    );

    return {
      distance: this.formatDistance(distance),
      duration: `${Math.round(distance / 500)} mins`, // Rough estimate
      steps: [
        {
          instruction: 'Head towards destination',
          distance: this.formatDistance(distance),
          duration: `${Math.round(distance / 500)} mins`
        }
      ]
    };
  }

  // Get city bounds for map display
  getCityBounds(city) {
    const bounds = {
      delhi: {
        north: 28.8836,
        south: 28.4024,
        east: 77.3462,
        west: 76.8388,
        center: { lat: 28.6139, lng: 77.2090 }
      },
      chennai: {
        north: 13.2544,
        south: 12.7745,
        east: 80.3463,
        west: 80.0564,
        center: { lat: 13.0827, lng: 80.2707 }
      }
    };

    const cityKey = city.toLowerCase().includes('delhi') ? 'delhi' : 'chennai';
    return bounds[cityKey];
  }

  // Get popular areas for food/shopping
  getPopularAreas(city) {
    const areas = {
      delhi: [
        { name: 'Connaught Place', type: 'Shopping & Dining', lat: 28.6315, lng: 77.2167 },
        { name: 'Chandni Chowk', type: 'Street Food & Markets', lat: 28.6506, lng: 77.2334 },
        { name: 'Khan Market', type: 'Upscale Shopping', lat: 28.6007, lng: 77.2219 },
        { name: 'Karol Bagh', type: 'Shopping & Food', lat: 28.6519, lng: 77.1909 },
        { name: 'Lajpat Nagar', type: 'Street Food', lat: 28.5677, lng: 77.2436 },
        { name: 'Hauz Khas', type: 'Trendy Restaurants', lat: 28.5494, lng: 77.2001 }
      ],
      chennai: [
        { name: 'T. Nagar', type: 'Shopping & Dining', lat: 13.0418, lng: 80.2341 },
        { name: 'Mylapore', type: 'Traditional Food', lat: 13.0339, lng: 80.2619 },
        { name: 'Besant Nagar', type: 'Cafes & Beach', lat: 12.9988, lng: 80.2668 },
        { name: 'Express Avenue', type: 'Mall & Food Court', lat: 13.0569, lng: 80.2511 },
        { name: 'Marina Beach', type: 'Street Food', lat: 13.0475, lng: 80.2824 },
        { name: 'Adyar', type: 'South Indian Food', lat: 13.0067, lng: 80.2206 }
      ]
    };

    const cityKey = city.toLowerCase().includes('delhi') ? 'delhi' : 'chennai';
    return areas[cityKey];
  }
}

module.exports = new LocationService();