const fs = require('fs');
const path = require('path');

class CulturalService {
  constructor() {
    this.culturalData = this.loadCulturalData();
  }

  loadCulturalData() {
    // In a real implementation, this would load from the .kiro/steering files
    // For now, we'll embed the key cultural data directly
    return {
      delhi: {
        slang: {
          'theekha': { meaning: 'Okay/Got it', context: 'Street vendors, casual conversation', example: 'Bhaiya, 50 rupees theekha?' },
          'jugaad': { meaning: 'Creative solution/hack', context: 'Problem-solving', example: 'Metro band hai, koi jugaad karo' },
          'funda': { meaning: 'Concept/idea', context: 'Explaining something', example: 'Yeh traffic ka funda samjho' },
          'bindaas': { meaning: 'Carefree/awesome', context: 'Describing attitude', example: 'Bindaas jao, koi tension nahi' },
          'ghanta': { meaning: 'Nothing/nonsense', context: 'Dismissive', example: 'Ghanta milega parking yahaan' },
          'bhai': { meaning: 'Brother (respectful)', context: 'Addressing males', example: 'Bhaiya, Red Fort kaise jaana hai?' },
          'didi': { meaning: 'Sister (respectful)', context: 'Addressing females', example: 'Didi, yeh metro station kahan hai?' }
        },
        food: [
          { name: 'Chole Bhature', description: 'Spicy chickpeas with fried bread', areas: ['Chandni Chowk', 'Karol Bagh'], price: '₹80-150', spice: 'Medium-High' },
          { name: 'Golgappa/Pani Puri', description: 'Crispy shells with spiced water', areas: ['Everywhere'], price: '₹30-60', spice: 'High' },
          { name: 'Aloo Chaat', description: 'Spiced potato snack', areas: ['Connaught Place', 'Lajpat Nagar'], price: '₹40-80', spice: 'Medium' },
          { name: 'Paranthe Wali Gali', description: 'Stuffed flatbreads', areas: ['Old Delhi'], price: '₹100-200', spice: 'Medium' }
        ],
        attractions: [
          { name: 'Red Fort', significance: 'Mughal architecture, UNESCO site', bestTime: 'Morning/Evening', fee: '₹35', duration: '2-3 hours' },
          { name: 'Humayun\'s Tomb', significance: 'Mughal tomb, garden complex', bestTime: 'Morning', fee: '₹30', duration: '1-2 hours' },
          { name: 'India Gate', significance: 'War memorial', bestTime: 'Evening', fee: 'Free', duration: '1 hour' }
        ],
        transport: {
          metro: { lines: 12, coverage: '390+ km', ridership: '8+ million daily', peakHours: '8-10 AM, 6-8 PM' },
          traffic: { heavyAreas: ['ITO', 'Dhaula Kuan', 'Ashram Chowk'], rushHours: '8-10 AM, 6-9 PM' }
        }
      },
      tamilnadu: {
        slang: {
          'aama': { meaning: 'Yes/Okay', context: 'Casual agreement', example: 'Coffee venum? Aama!' },
          'illa': { meaning: 'No/Not there', context: 'Negative response', example: 'Ticket illa, bro' },
          'semma': { meaning: 'Awesome/Great', context: 'Appreciation', example: 'Idli semma taste!' },
          'vera level': { meaning: 'Next level/Amazing', context: 'Excitement', example: 'Antha temple vera level!' },
          'mokka': { meaning: 'Boring/Bad', context: 'Disappointment', example: 'Traffic mokka da' },
          'thala': { meaning: 'Boss/Leader', context: 'Respect/admiration', example: 'Thala, best route sollunga' },
          'machan': { meaning: 'Friend/Buddy', context: 'Casual address', example: 'Machi, Marina Beach polama?' }
        },
        food: [
          { name: 'Idli-Sambar', description: 'Steamed rice cakes with lentil curry', areas: ['Everywhere'], price: '₹30-80', spice: 'Mild-Medium' },
          { name: 'Masala Dosa', description: 'Crispy crepe with potato filling', areas: ['Udupi restaurants'], price: '₹60-120', spice: 'Medium' },
          { name: 'Filter Coffee', description: 'Strong South Indian coffee', areas: ['Coffee shops'], price: '₹15-50', spice: 'N/A' },
          { name: 'Chettinad Chicken', description: 'Spicy chicken curry', areas: ['Chettinad restaurants'], price: '₹200-400', spice: 'Very High' }
        ],
        attractions: [
          { name: 'Meenakshi Temple, Madurai', significance: 'Dravidian architecture masterpiece', bestTime: 'Early morning', fee: 'Free', duration: '2-3 hours' },
          { name: 'Marina Beach, Chennai', significance: 'Urban beach', bestTime: 'Evening', fee: 'Free', duration: '1-2 hours' },
          { name: 'Shore Temple, Mahabalipuram', significance: 'Ancient rock-cut temple', bestTime: 'Sunrise/Sunset', fee: '₹40', duration: '1-2 hours' }
        ],
        transport: {
          metro: { lines: 2, coverage: '54 km', ridership: '9-10 million monthly', peakHours: '8-10 AM, 6-8 PM' },
          traffic: { heavyAreas: ['Anna Salai', 'OMR', 'GST Road'], rushHours: '8-10 AM, 6-9 PM' }
        }
      }
    };
  }

  getSlangContext(city) {
    const cityKey = city.toLowerCase().replace(/\s+/g, '');
    const cityData = this.culturalData[cityKey] || this.culturalData.delhi;
    
    return {
      slang: this.formatSlangData(cityData.slang)
    };
  }

  getFoodContext(city) {
    const cityKey = city.toLowerCase().replace(/\s+/g, '');
    const cityData = this.culturalData[cityKey] || this.culturalData.delhi;
    
    return {
      food: this.formatFoodData(cityData.food),
      areas: this.getFoodAreas(cityData.food)
    };
  }

  getTouristContext(city) {
    const cityKey = city.toLowerCase().replace(/\s+/g, '');
    const cityData = this.culturalData[cityKey] || this.culturalData.delhi;
    
    return {
      attractions: this.formatAttractionData(cityData.attractions),
      etiquette: this.getCulturalEtiquette(cityKey)
    };
  }

  getTransportContext(city) {
    const cityKey = city.toLowerCase().replace(/\s+/g, '');
    const cityData = this.culturalData[cityKey] || this.culturalData.delhi;
    
    return {
      metro: this.formatTransportData(cityData.transport.metro),
      traffic: this.formatTrafficData(cityData.transport.traffic),
      options: this.getTransportOptions(cityKey),
      safety: this.getSafetyTips(cityKey)
    };
  }

  getFullContext(city) {
    const cityKey = city.toLowerCase().replace(/\s+/g, '');
    const cityData = this.culturalData[cityKey] || this.culturalData.delhi;
    
    return `
CULTURAL CONTEXT FOR ${city.toUpperCase()}:

SLANG & EXPRESSIONS:
${this.formatSlangData(cityData.slang)}

FOOD & CUISINE:
${this.formatFoodData(cityData.food)}

TOURIST ATTRACTIONS:
${this.formatAttractionData(cityData.attractions)}

TRANSPORTATION:
${this.formatTransportData(cityData.transport.metro)}
${this.formatTrafficData(cityData.transport.traffic)}

CULTURAL ETIQUETTE:
${this.getCulturalEtiquette(cityKey)}
    `;
  }

  formatSlangData(slangObj) {
    return Object.entries(slangObj)
      .map(([term, data]) => `${term}: ${data.meaning} (${data.context}) - Example: "${data.example}"`)
      .join('\n');
  }

  formatFoodData(foodArray) {
    return foodArray
      .map(food => `${food.name}: ${food.description} | Areas: ${food.areas.join(', ')} | Price: ${food.price} | Spice: ${food.spice}`)
      .join('\n');
  }

  formatAttractionData(attractionsArray) {
    return attractionsArray
      .map(attr => `${attr.name}: ${attr.significance} | Best time: ${attr.bestTime} | Fee: ${attr.fee} | Duration: ${attr.duration}`)
      .join('\n');
  }

  formatTransportData(transportObj) {
    return `Metro System: ${transportObj.lines} lines, ${transportObj.coverage} coverage, ${transportObj.ridership} ridership, Peak hours: ${transportObj.peakHours}`;
  }

  formatTrafficData(trafficObj) {
    return `Heavy traffic areas: ${trafficObj.heavyAreas.join(', ')} | Rush hours: ${trafficObj.rushHours}`;
  }

  getFoodAreas(foodArray) {
    const areas = new Set();
    foodArray.forEach(food => food.areas.forEach(area => areas.add(area)));
    return `Popular food areas: ${Array.from(areas).join(', ')}`;
  }

  getCulturalEtiquette(cityKey) {
    const etiquette = {
      delhi: [
        'Remove shoes at religious sites',
        'Dress modestly at temples/mosques',
        'Bargaining expected at markets',
        'Respect queue systems at metro stations'
      ],
      tamilnadu: [
        'Remove shoes before entering temples',
        'Dress conservatively (cover shoulders/legs)',
        'Learn basic Tamil greetings: "Vanakkam" (Hello)',
        'Respect local customs during festivals'
      ]
    };
    
    return (etiquette[cityKey] || etiquette.delhi).join('\n');
  }

  getTransportOptions(cityKey) {
    const options = {
      delhi: 'Metro (₹10-60), Auto-rickshaw (₹30-200), Uber/Ola (₹50-500), DTC Bus (₹5-25)',
      tamilnadu: 'Metro (₹10-50), Suburban Train (₹5-25), MTC Bus (₹5-30), Auto-rickshaw (₹30-200), Uber/Ola (₹50-400)'
    };
    
    return options[cityKey] || options.delhi;
  }

  getSafetyTips(cityKey) {
    const tips = {
      delhi: 'Keep belongings secure in crowded areas, Use official taxi services at night, Emergency: Police (100), Tourist Helpline (1363)',
      tamilnadu: 'Chennai is generally safe for tourists, Avoid isolated beaches after dark, Emergency: Police (100), Tourist Helpline (1363)'
    };
    
    return tips[cityKey] || tips.delhi;
  }
}

module.exports = new CulturalService();