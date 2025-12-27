const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const http = require('http');
const socketIo = require('socket.io');
require('dotenv').config();

const culturalService = require('./services/culturalService');
const aiService = require('./services/aiService');
const realTimeDataService = require('./services/realTimeDataService');
const locationService = require('./services/locationService');
const logger = require('./utils/logger');

const app = express();
const server = http.createServer(app);
const io = socketIo(server, {
  cors: {
    origin: process.env.FRONTEND_URL || 'http://localhost:3000',
    methods: ['GET', 'POST']
  }
});

const PORT = process.env.PORT || 5000;

// Security middleware
app.use(helmet());
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true
}));

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per windowMs
});
app.use(limiter);

app.use(express.json({ limit: '10mb' }));

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Cultural guide endpoints
app.post('/api/translate-slang', async (req, res) => {
  try {
    const { text, city } = req.body;
    
    if (!text || !city) {
      return res.status(400).json({ error: 'Text and city are required' });
    }

    const culturalContext = culturalService.getSlangContext(city);
    const response = await aiService.translateSlang(text, city, culturalContext);
    
    res.json({ translation: response, city });
  } catch (error) {
    logger.error('Slang translation error:', error);
    res.status(500).json({ error: 'Translation failed' });
  }
});

app.post('/api/food-recommendations', async (req, res) => {
  try {
    const { preferences, city, area, lat, lng } = req.body;
    
    if (!city) {
      return res.status(400).json({ error: 'City is required' });
    }

    const foodContext = culturalService.getFoodContext(city);
    const recommendations = await aiService.getFoodRecommendations(preferences, city, area, foodContext);
    
    // Get nearby restaurants if location provided
    let nearbyRestaurants = [];
    if (lat && lng) {
      const cuisine = preferences?.mealType || 'restaurant';
      nearbyRestaurants = await realTimeDataService.getNearbyRestaurants(lat, lng, cuisine, city);
    }
    
    res.json({ 
      recommendations, 
      nearbyRestaurants,
      city, 
      area 
    });
  } catch (error) {
    logger.error('Food recommendation error:', error);
    res.status(500).json({ error: 'Recommendation failed' });
  }
});

app.post('/api/tourist-guide', async (req, res) => {
  try {
    const { query, city, duration, interests, lat, lng } = req.body;
    
    if (!query || !city) {
      return res.status(400).json({ error: 'Query and city are required' });
    }

    const touristContext = culturalService.getTouristContext(city);
    const itinerary = await aiService.createItinerary(query, city, duration, interests, touristContext);
    
    // Get nearby attractions if location provided
    let nearbyAttractions = [];
    let currentEvents = [];
    if (lat && lng) {
      nearbyAttractions = await locationService.getNearbyAttractions(lat, lng, city);
    }
    currentEvents = await realTimeDataService.getCurrentEvents(city);
    
    res.json({ 
      itinerary, 
      nearbyAttractions,
      currentEvents,
      city 
    });
  } catch (error) {
    logger.error('Tourist guide error:', error);
    res.status(500).json({ error: 'Itinerary creation failed' });
  }
});

app.post('/api/commute-help', async (req, res) => {
  try {
    const { from, to, city, time, preferences } = req.body;
    
    if (!from || !to || !city) {
      return res.status(400).json({ error: 'From, to, and city are required' });
    }

    const transportContext = culturalService.getTransportContext(city);
    const commuteAdvice = await aiService.getCommuteAdvice(from, to, city, time, preferences, transportContext);
    
    // Get real-time traffic and transport data
    const trafficData = await realTimeDataService.getTrafficData(from, to, city);
    const transportStatus = await realTimeDataService.getTransportStatus(city);
    
    res.json({ 
      advice: commuteAdvice, 
      trafficData,
      transportStatus,
      city 
    });
  } catch (error) {
    logger.error('Commute help error:', error);
    res.status(500).json({ error: 'Commute advice failed' });
  }
});

app.post('/api/chat', async (req, res) => {
  try {
    const { message, city, context } = req.body;
    
    if (!message) {
      return res.status(400).json({ error: 'Message is required' });
    }

    const culturalContext = culturalService.getFullContext(city);
    const response = await aiService.chatWithContext(message, city, context, culturalContext);
    
    res.json({ response, city });
  } catch (error) {
    logger.error('Chat error:', error);
    res.status(500).json({ error: 'Chat failed' });
  }
});

// Real-time data endpoints
app.get('/api/weather/:city', async (req, res) => {
  try {
    const { city } = req.params;
    const { lat, lng } = req.query;
    
    const weatherData = await realTimeDataService.getWeatherData(
      city, 
      parseFloat(lat) || 28.6139, 
      parseFloat(lng) || 77.2090
    );
    
    res.json(weatherData);
  } catch (error) {
    logger.error('Weather data error:', error);
    res.status(500).json({ error: 'Weather data unavailable' });
  }
});

app.post('/api/geocode', async (req, res) => {
  try {
    const { address, city } = req.body;
    
    if (!address || !city) {
      return res.status(400).json({ error: 'Address and city are required' });
    }
    
    const location = await locationService.geocodeAddress(address, city);
    res.json(location);
  } catch (error) {
    logger.error('Geocoding error:', error);
    res.status(500).json({ error: 'Geocoding failed' });
  }
});

app.get('/api/popular-areas/:city', async (req, res) => {
  try {
    const { city } = req.params;
    const areas = locationService.getPopularAreas(city);
    res.json(areas);
  } catch (error) {
    logger.error('Popular areas error:', error);
    res.status(500).json({ error: 'Unable to fetch popular areas' });
  }
});

app.get('/api/transport-status/:city', async (req, res) => {
  try {
    const { city } = req.params;
    const status = await realTimeDataService.getTransportStatus(city);
    res.json(status);
  } catch (error) {
    logger.error('Transport status error:', error);
    res.status(500).json({ error: 'Transport status unavailable' });
  }
});

// Socket.IO for real-time updates
io.on('connection', (socket) => {
  logger.info('User connected:', socket.id);
  
  socket.on('join-city', (city) => {
    socket.join(city);
    logger.info(`User ${socket.id} joined ${city} room`);
  });
  
  socket.on('request-live-data', async (data) => {
    try {
      const { city, lat, lng, type } = data;
      
      let responseData = {};
      
      if (type === 'weather' || type === 'all') {
        responseData.weather = await realTimeDataService.getWeatherData(city, lat, lng);
      }
      
      if (type === 'transport' || type === 'all') {
        responseData.transport = await realTimeDataService.getTransportStatus(city);
      }
      
      if (type === 'events' || type === 'all') {
        responseData.events = await realTimeDataService.getCurrentEvents(city);
      }
      
      socket.emit('live-data-update', responseData);
    } catch (error) {
      logger.error('Live data error:', error);
      socket.emit('live-data-error', { error: 'Unable to fetch live data' });
    }
  });
  
  socket.on('disconnect', () => {
    logger.info('User disconnected:', socket.id);
  });
});

// Broadcast live updates every 5 minutes
setInterval(async () => {
  try {
    const cities = ['delhi', 'chennai'];
    
    for (const city of cities) {
      const weatherData = await realTimeDataService.getWeatherData(city, 
        city === 'delhi' ? 28.6139 : 13.0827, 
        city === 'delhi' ? 77.2090 : 80.2707
      );
      const transportStatus = await realTimeDataService.getTransportStatus(city);
      
      io.to(city).emit('live-data-update', {
        weather: weatherData,
        transport: transportStatus,
        timestamp: new Date().toISOString()
      });
    }
  } catch (error) {
    logger.error('Broadcast update error:', error);
  }
}, 5 * 60 * 1000); // 5 minutes

// Error handling middleware
app.use((error, req, res, next) => {
  logger.error('Unhandled error:', error);
  res.status(500).json({ error: 'Internal server error' });
});

server.listen(PORT, () => {
  logger.info(`Cultural Guide API server running on port ${PORT}`);
});

module.exports = app;