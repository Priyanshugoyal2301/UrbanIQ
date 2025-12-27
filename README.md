# UrbanIQ - AI-Powered Cultural Guide 🏙️

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Node.js](https://img.shields.io/badge/Node.js-18+-green.svg)](https://nodejs.org/)
[![React](https://img.shields.io/badge/React-18+-blue.svg)](https://reactjs.org/)
[![AI Powered](https://img.shields.io/badge/AI-Gemini%20Powered-orange.svg)](https://ai.google.dev/)

> Your intelligent companion for navigating Delhi and Tamil Nadu with real-time cultural insights, local knowledge, and AI-powered recommendations.

## 🌟 Features

### 🤖 AI-Powered Intelligence
- **Gemini AI Integration**: Context-aware conversations with cultural knowledge
- **Smart Slang Translation**: Decode local expressions with cultural context
- **Intelligent Recommendations**: Personalized suggestions based on preferences

### 🗺️ Real-Time Data & Maps
- **Live Weather Updates**: Current conditions and forecasts
- **Traffic Intelligence**: Real-time traffic data and route optimization
- **Interactive Maps**: Custom map integration with cultural landmarks
- **Transport Status**: Live metro, bus, and transport updates

### 🍛 Food & Culture Discovery
- **Restaurant Finder**: Live restaurant data with ratings and availability
- **Street Food Guide**: Authentic local cuisine recommendations
- **Cultural Events**: Real-time festival and event information
- **Local Etiquette**: Cultural sensitivity and local customs

### 🚇 Smart Commuting
- **Route Optimization**: Multi-modal transport planning
- **Live Traffic**: Real-time congestion and alternative routes
- **Metro Integration**: Delhi Metro and Chennai Metro live status
- **Cost Optimization**: Budget-friendly travel options

## 🏗️ Architecture

```
UrbanIQ/
├── frontend/          # React.js frontend application
├── backend/           # Node.js/Express API server
├── .kiro/            # AI knowledge base and steering files
└── docs/             # Documentation and guides
```

### Tech Stack

**Frontend:**
- React 18+ with Hooks
- Styled Components for styling
- React Query for data fetching
- React Router for navigation
- Lucide React for icons

**Backend:**
- Node.js with Express
- Gemini AI API integration
- Real-time data services
- RESTful API architecture
- Winston logging

**AI & Data:**
- Google Gemini AI for conversations
- Cultural knowledge base (RAG)
- Real-time weather API integration
- Google Maps integration
- Live transport data

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager
- API keys for external services

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/Priyanshugoyal2301/UrbanIQ.git
cd UrbanIQ
```

2. **Install dependencies**
```bash
# Install root dependencies
npm install

# Install backend dependencies
cd backend && npm install

# Install frontend dependencies
cd ../frontend && npm install
```

3. **Environment Setup**
```bash
# Copy environment template
cp backend/.env.example backend/.env
```

4. **Configure API Keys**
Edit `backend/.env` with your API keys:
```env
# Required: Gemini AI API Key
GEMINI_API_KEY=your_gemini_api_key_here

# Optional: For enhanced features
GOOGLE_MAPS_API_KEY=your_google_maps_api_key_here
OPENWEATHER_API_KEY=your_openweather_api_key_here
```

5. **Start the application**
```bash
# Start both backend and frontend
npm run dev

# Or start individually
npm run backend    # Backend on http://localhost:5001
npm run frontend   # Frontend on http://localhost:3001
```

## 📱 Usage

### 🏠 Home Dashboard
- Live city statistics and real-time data
- Quick access to all features
- Dynamic weather and traffic updates

### 💬 AI Chat Assistant
- Natural language conversations about local culture
- Ask about places, food, transport, or customs
- Context-aware responses with cultural sensitivity

### 🍜 Food Guide
- Search restaurants by cuisine, location, or budget
- Real-time availability and ratings
- Cultural context for local dishes
- Dietary preference filtering

### 🗣️ Slang Translator
- Translate local expressions and idioms
- Cultural context and usage examples
- Audio pronunciation guides
- Regional variations

### 🗺️ Tourist Guide
- Personalized itinerary creation
- Cultural site recommendations
- Local etiquette and customs
- Historical context and significance

### 🚊 Commute Helper
- Multi-modal route planning
- Real-time traffic and transport updates
- Cost and time optimization
- Cultural tips for using local transport

## 🌍 Supported Cities

### 🏛️ Delhi (National Capital Territory)
- **Coverage**: Complete Delhi NCR region
- **Languages**: Hindi, English, Punjabi
- **Transport**: Delhi Metro (12 lines, 390+ km)
- **Specialties**: Mughal heritage, street food, diverse culture

### 🏛️ Tamil Nadu
- **Coverage**: Chennai, Madurai, Coimbatore, Tiruchirappalli
- **Languages**: Tamil, English
- **Transport**: Chennai Metro, MTC buses, suburban trains
- **Specialties**: Dravidian culture, temples, classical arts

## 🔧 API Endpoints

### Core Endpoints
```
POST /api/chat              # AI chat conversations
POST /api/slang-translate   # Slang translation
POST /api/food-guide        # Restaurant recommendations
POST /api/tourist-guide     # Itinerary planning
POST /api/commute-help      # Route planning
```

### Real-time Data
```
GET /api/weather/:city      # Weather data
GET /api/traffic/:city      # Traffic information
GET /api/restaurants/:city  # Restaurant data
GET /api/events/:city       # Cultural events
```

## 🤝 Contributing

We welcome contributions! Please see our [Contributing Guide](CONTRIBUTING.md) for details.

### Development Workflow
1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Code Style
- Use ESLint and Prettier for code formatting
- Follow React best practices
- Write meaningful commit messages
- Add tests for new features

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Google Gemini AI** for intelligent conversations
- **Cultural Communities** for authentic local knowledge
- **Open Source Libraries** that make this project possible
- **Local Experts** who provided cultural insights

## 📞 Support

- 📧 Email: support@urbaniq.app
- 🐛 Issues: [GitHub Issues](https://github.com/Priyanshugoyal2301/UrbanIQ/issues)
- 💬 Discussions: [GitHub Discussions](https://github.com/Priyanshugoyal2301/UrbanIQ/discussions)

## 🗺️ Roadmap

- [ ] **Multi-language Support**: Add more regional languages
- [ ] **Offline Mode**: Essential features without internet
- [ ] **Mobile App**: React Native mobile application
- [ ] **More Cities**: Expand to Mumbai, Bangalore, Kolkata
- [ ] **AR Features**: Augmented reality for cultural sites
- [ ] **Community Features**: User reviews and recommendations

---

**Made with ❤️ for cultural exploration and local discovery**