# UrbanIQ Setup Guide 🚀

This guide will help you set up UrbanIQ locally for development or deployment.

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js 18+**: [Download from nodejs.org](https://nodejs.org/)
- **npm 8+**: Comes with Node.js
- **Git**: [Download from git-scm.com](https://git-scm.com/)

### API Keys Required

To use all features, you'll need these API keys:

1. **Google Gemini AI API Key** (Required)
   - Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
   - Create a new API key
   - Copy the key for later use

2. **Google Maps API Key** (Optional - for enhanced maps)
   - Go to [Google Cloud Console](https://console.cloud.google.com/)
   - Enable Maps JavaScript API and Places API
   - Create credentials and copy the API key

3. **OpenWeather API Key** (Optional - for weather data)
   - Sign up at [OpenWeatherMap](https://openweathermap.org/api)
   - Get your free API key

## 🛠️ Installation Steps

### 1. Clone the Repository

```bash
git clone https://github.com/Priyanshugoyal2301/UrbanIQ.git
cd UrbanIQ
```

### 2. Install Dependencies

```bash
# Install all dependencies (root, backend, frontend)
npm run install-all
```

### 3. Environment Configuration

```bash
# Copy the environment template
cp backend/.env.example backend/.env
```

Edit `backend/.env` with your API keys:

```env
# Gemini AI Configuration (REQUIRED)
GEMINI_API_KEY=your_gemini_api_key_here

# Google Maps & Places API (OPTIONAL)
GOOGLE_MAPS_API_KEY=your_google_maps_api_key_here

# Weather API (OPTIONAL)
OPENWEATHER_API_KEY=your_openweather_api_key_here

# Server Configuration
PORT=5001
NODE_ENV=development
LOG_LEVEL=info

# Frontend URL (for CORS)
FRONTEND_URL=http://localhost:3001

# Rate Limiting
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
```

### 4. Start the Application

```bash
# Start both backend and frontend
npm run dev
```

This will start:
- Backend server on `http://localhost:5001`
- Frontend application on `http://localhost:3001`

### 5. Verify Installation

Open your browser and navigate to `http://localhost:3001`. You should see the UrbanIQ homepage with:
- Live dashboard with city statistics
- Navigation to different features
- AI chat functionality

## 🔧 Development Setup

### Individual Services

Start services individually for development:

```bash
# Backend only
npm run backend

# Frontend only
npm run frontend
```

### Environment Variables

| Variable | Description | Required | Default |
|----------|-------------|----------|---------|
| `GEMINI_API_KEY` | Google Gemini AI API key | Yes | - |
| `GOOGLE_MAPS_API_KEY` | Google Maps API key | No | - |
| `OPENWEATHER_API_KEY` | OpenWeather API key | No | - |
| `PORT` | Backend server port | No | 5001 |
| `NODE_ENV` | Environment mode | No | development |
| `LOG_LEVEL` | Logging level | No | info |

### Project Structure

```
UrbanIQ/
├── backend/                 # Node.js API server
│   ├── services/           # Business logic services
│   ├── utils/              # Utility functions
│   ├── logs/               # Application logs
│   ├── .env                # Environment variables
│   ├── .env.example        # Environment template
│   ├── package.json        # Backend dependencies
│   └── server.js           # Main server file
├── frontend/               # React application
│   ├── src/
│   │   ├── components/     # Reusable components
│   │   ├── pages/          # Page components
│   │   ├── config/         # Configuration
│   │   └── styles/         # Styling
│   ├── public/             # Static assets
│   └── package.json        # Frontend dependencies
├── .kiro/                  # AI knowledge base
│   └── steering/           # Cultural context files
├── docs/                   # Documentation
├── .gitignore              # Git ignore rules
├── package.json            # Root package configuration
└── README.md               # Project documentation
```

## 🚀 Deployment

### Production Build

```bash
# Build frontend for production
npm run build
```

### Environment Setup for Production

1. Set `NODE_ENV=production` in your environment
2. Use production API keys
3. Configure proper CORS settings
4. Set up SSL certificates
5. Use a process manager like PM2

### Docker Deployment (Optional)

Create `Dockerfile` for containerized deployment:

```dockerfile
FROM node:18-alpine

WORKDIR /app

# Copy package files
COPY package*.json ./
COPY backend/package*.json ./backend/
COPY frontend/package*.json ./frontend/

# Install dependencies
RUN npm run install-all

# Copy source code
COPY . .

# Build frontend
RUN npm run build

EXPOSE 5001

CMD ["npm", "run", "backend"]
```

## 🧪 Testing

### Run Tests

```bash
# Run all tests
npm test

# Run backend tests only
cd backend && npm test

# Run frontend tests only
cd frontend && npm test
```

### Manual Testing Checklist

- [ ] AI chat responds with cultural context
- [ ] Slang translator works for both cities
- [ ] Food guide shows restaurant recommendations
- [ ] Tourist guide creates itineraries
- [ ] Commute helper provides route suggestions
- [ ] Maps integration works (if API key provided)
- [ ] Weather data displays (if API key provided)
- [ ] Responsive design on mobile devices

## 🐛 Troubleshooting

### Common Issues

**Port Already in Use**
```bash
# Kill processes on ports 3001 and 5001
npx kill-port 3001 5001
```

**Missing Dependencies**
```bash
# Reinstall all dependencies
npm run clean
npm run install-all
```

**API Key Issues**
- Verify API keys are correctly set in `backend/.env`
- Check API key permissions and quotas
- Ensure no extra spaces in environment variables

**Build Errors**
```bash
# Clear npm cache
npm cache clean --force

# Remove node_modules and reinstall
rm -rf node_modules backend/node_modules frontend/node_modules
npm run install-all
```

### Getting Help

- Check [GitHub Issues](https://github.com/Priyanshugoyal2301/UrbanIQ/issues)
- Join our [Discord community](https://discord.gg/urbaniq)
- Email: support@urbaniq.app

## 📝 Next Steps

After successful setup:

1. **Explore Features**: Try all the different modules
2. **Add API Keys**: Get optional API keys for enhanced features
3. **Customize**: Modify cultural content for your needs
4. **Contribute**: Help improve the project
5. **Deploy**: Set up production deployment

Happy coding! 🎉