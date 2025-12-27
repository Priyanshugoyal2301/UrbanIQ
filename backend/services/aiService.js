const { GoogleGenerativeAI } = require('@google/generative-ai');
const logger = require('../utils/logger');

class AIService {
  constructor() {
    this.genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    this.model = this.genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
  }

  async translateSlang(text, city, culturalContext) {
    // Fallback response if API fails
    if (!process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY === 'your_gemini_api_key_here') {
      return this.getFallbackSlangResponse(text, city);
    }

    const prompt = `You are a cultural guide expert for ${city}. Using the cultural context below, translate and explain the local slang or expressions in the given text.

Cultural Context for ${city}:
${culturalContext.slang}

User Input: "${text}"

Please provide:
1. Translation to standard English
2. Cultural context and meaning
3. Usage examples if relevant
4. Any cultural nuances

Respond in a friendly, informative tone as if you're a local guide.`;

    try {
      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      return response.text();
    } catch (error) {
      logger.error('Gemini API error in translateSlang:', error);
      return this.getFallbackSlangResponse(text, city);
    }
  }

  getFallbackSlangResponse(text, city) {
    const responses = {
      delhi: {
        'theekha': '✅ **"Theekha"** means **"Okay/Got it"**\n\n🗣️ **Usage**: Commonly used by street vendors and in casual conversations\n\n📝 **Example**: "Bhaiya, 50 rupees theekha?" (Brother, 50 rupees okay?)\n\n🏛️ **Cultural Context**: This is classic Delhi slang that shows agreement or understanding. Very common in Old Delhi markets!',
        'jugaad': '🔧 **"Jugaad"** means **"Creative solution/hack"**\n\n🗣️ **Usage**: When you need to find an innovative way to solve a problem\n\n📝 **Example**: "Metro band hai, koi jugaad karo" (Metro is closed, find some creative solution)\n\n🏛️ **Cultural Context**: This word represents the Delhi spirit of finding solutions with limited resources!',
        'bindaas': '😎 **"Bindaas"** means **"Carefree/awesome"**\n\n🗣️ **Usage**: Describing a carefree attitude or something cool\n\n📝 **Example**: "Bindaas jao, koi tension nahi" (Go carefree, no tension)\n\n🏛️ **Cultural Context**: Popular among Delhi youth, represents a relaxed, confident attitude!'
      },
      tamilnadu: {
        'semma': '🌟 **"Semma"** means **"Awesome/Great"**\n\n🗣️ **Usage**: Expressing appreciation or excitement\n\n📝 **Example**: "Idli semma taste!" (The idli tastes awesome!)\n\n🏛️ **Cultural Context**: Very popular Tamil slang, especially among young people in Chennai!',
        'aama': '✅ **"Aama"** means **"Yes/Okay"**\n\n🗣️ **Usage**: Casual agreement in conversations\n\n📝 **Example**: "Coffee venum? Aama!" (Want coffee? Yes!)\n\n🏛️ **Cultural Context**: Simple but essential Tamil word for everyday conversations!'
      }
    };

    const cityKey = city.toLowerCase().replace(/\s+/g, '');
    const cityResponses = responses[cityKey] || responses.delhi;
    
    // Check if the text contains any known slang
    for (const [slang, response] of Object.entries(cityResponses)) {
      if (text.toLowerCase().includes(slang)) {
        return response;
      }
    }

    return `🗣️ **Translation for "${text}"**\n\nI'd love to help translate this ${city} expression! While I don't have the specific translation for this phrase in my current knowledge base, here are some tips:\n\n• This appears to be local ${city} slang\n• Try asking a local for the exact meaning\n• Context is very important for slang translation\n\n💡 **Tip**: Try some common ${city} expressions like ${cityKey === 'delhi' ? '"theekha", "jugaad", or "bindaas"' : '"semma", "aama", or "vera level"'}!`;
  }

  async getFoodRecommendations(preferences, city, area, foodContext) {
    // Fallback response if API fails
    if (!process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY === 'your_gemini_api_key_here') {
      return this.getFallbackFoodResponse(preferences, city, area);
    }

    const preferencesText = preferences ? 
      `User preferences: ${JSON.stringify(preferences)}` : 
      'No specific preferences mentioned';

    const areaText = area ? `Specific area: ${area}` : 'Any area in the city';

    const prompt = `You are a local food expert for ${city}. Using the food knowledge below, recommend authentic local dishes based on the user's preferences.

Food Context for ${city}:
${foodContext.food}
${foodContext.areas}

${preferencesText}
${areaText}

Please provide:
1. 3-5 specific food recommendations with descriptions
2. Best areas/vendors to find each dish
3. Price ranges and spice levels
4. Cultural significance or interesting facts
5. Any dietary considerations

Be enthusiastic and knowledgeable like a local foodie guide!`;

    try {
      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      return response.text();
    } catch (error) {
      logger.error('Gemini API error in getFoodRecommendations:', error);
      return this.getFallbackFoodResponse(preferences, city, area);
    }
  }

  getFallbackFoodResponse(preferences, city, area) {
    const cityKey = city.toLowerCase().replace(/\s+/g, '');
    
    if (cityKey === 'delhi') {
      return `🍛 **Delhi Food Recommendations** ${area ? `in ${area}` : ''}

🥘 **Chole Bhature** - ₹80-150
📍 Best at: Chandni Chowk, Karol Bagh
🌶️ Spice Level: Medium-High
💡 Must-try spicy chickpeas with fluffy fried bread!

🥟 **Golgappa/Pani Puri** - ₹30-60  
📍 Available: Everywhere
🌶️ Spice Level: High
💡 Crispy shells filled with spiced water - Delhi's favorite snack!

🥔 **Aloo Chaat** - ₹40-80
📍 Best at: Connaught Place, Lajpat Nagar  
🌶️ Spice Level: Medium
💡 Spiced potato snack perfect for evening cravings!

🥞 **Paranthe Wali Gali** - ₹100-200
📍 Location: Old Delhi
🌶️ Spice Level: Medium
💡 Famous stuffed flatbreads from the historic lane!

🍨 **Kulfi** - ₹20-50
📍 Available: Street corners everywhere
🌶️ Spice Level: Sweet
💡 Traditional ice cream to beat Delhi heat!

${preferences?.budget === 'low' ? '💰 **Budget Tip**: Focus on street food like Golgappa and Aloo Chaat!' : ''}
${preferences?.spiceLevel === 'mild' ? '🌶️ **Mild Options**: Try Kulfi, Butter Chicken, or ask for less spice!' : ''}`;
    } else {
      return `🍛 **Tamil Nadu Food Recommendations** ${area ? `in ${area}` : ''}

🥘 **Idli-Sambar** - ₹30-80
📍 Available: Everywhere
🌶️ Spice Level: Mild-Medium  
💡 Steamed rice cakes with lentil curry - perfect breakfast!

🥞 **Masala Dosa** - ₹60-120
📍 Best at: Udupi restaurants
🌶️ Spice Level: Medium
💡 Crispy crepe with spiced potato filling!

☕ **Filter Coffee** - ₹15-50
📍 Available: Coffee shops everywhere
🌶️ Spice Level: N/A
💡 Strong South Indian coffee - a cultural experience!

🍛 **Chettinad Chicken** - ₹200-400
📍 Best at: Chettinad restaurants  
🌶️ Spice Level: Very High
💡 Fiery chicken curry from Chettinad region!

🥣 **Pongal** - ₹40-80
📍 Available: Morning stalls
🌶️ Spice Level: Mild
💡 Comforting rice and lentil dish!

${preferences?.budget === 'low' ? '💰 **Budget Tip**: Try Idli-Sambar and Filter Coffee for authentic taste!' : ''}
${preferences?.spiceLevel === 'mild' ? '🌶️ **Mild Options**: Stick to Idli, Dosa, and Pongal!' : ''}`;
    }
  }

  async createItinerary(query, city, duration, interests, touristContext) {
    const durationText = duration ? `Duration: ${duration}` : 'Flexible timing';
    const interestsText = interests ? `Interests: ${interests.join(', ')}` : 'General sightseeing';

    const prompt = `You are an expert cultural guide for ${city}. Create a detailed itinerary based on the user's request.

Tourist Context for ${city}:
${touristContext.attractions}
${touristContext.etiquette}

User Query: "${query}"
${durationText}
${interestsText}

Please provide:
1. Detailed day-by-day itinerary
2. Cultural significance of each location
3. Practical tips (timing, entry fees, dress code)
4. Local etiquette and customs to observe
5. Transportation suggestions between locations
6. Estimated costs and time requirements

Make it culturally rich and practically useful!`;

    try {
      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      return response.text();
    } catch (error) {
      logger.error('Gemini API error in createItinerary:', error);
      throw new Error('AI itinerary service unavailable');
    }
  }

  async getCommuteAdvice(from, to, city, time, preferences, transportContext) {
    const timeText = time ? `Travel time: ${time}` : 'Flexible timing';
    const preferencesText = preferences ? 
      `Preferences: ${JSON.stringify(preferences)}` : 
      'No specific preferences';

    const prompt = `You are a local commuting expert for ${city}. Provide detailed travel advice for getting from one location to another.

Transport Context for ${city}:
${transportContext.metro}
${transportContext.traffic}
${transportContext.options}
${transportContext.safety}

Journey: From "${from}" to "${to}"
${timeText}
${preferencesText}

Please provide:
1. Best route options with step-by-step directions
2. Multiple transport mode combinations
3. Time estimates and costs for each option
4. Traffic considerations and peak hour advice
5. Safety tips and cultural notes
6. Alternative routes if primary is congested

Be practical and consider local conditions!`;

    try {
      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      return response.text();
    } catch (error) {
      logger.error('Gemini API error in getCommuteAdvice:', error);
      throw new Error('AI commute service unavailable');
    }
  }

  async chatWithContext(message, city, context, culturalContext) {
    // Fallback response if API fails
    if (!process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY === 'your_gemini_api_key_here') {
      return this.getFallbackChatResponse(message, city);
    }

    const cityContext = city ? `Focus on ${city}` : 'General cultural guidance';
    const conversationContext = context ? 
      `Previous conversation context: ${JSON.stringify(context)}` : 
      'New conversation';

    const prompt = `You are a knowledgeable cultural guide assistant for Delhi and Tamil Nadu. Use the cultural knowledge below to provide helpful, accurate, and culturally sensitive responses.

Cultural Knowledge:
${culturalContext}

${cityContext}
${conversationContext}

User Message: "${message}"

Guidelines:
- Be friendly and conversational like a local guide
- Provide accurate information based on the cultural context
- Include practical tips and cultural insights
- Respect local customs and traditions
- If you don't know something specific, say so honestly
- Suggest related topics that might be helpful

Respond naturally and helpfully!`;

    try {
      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      return response.text();
    } catch (error) {
      logger.error('Gemini API error in chatWithContext:', error);
      return this.getFallbackChatResponse(message, city);
    }
  }

  getFallbackChatResponse(message, city) {
    const lowerMessage = message.toLowerCase();
    
    // Food-related queries
    if (lowerMessage.includes('food') || lowerMessage.includes('eat') || lowerMessage.includes('restaurant')) {
      if (city === 'delhi') {
        return `🍛 **Delhi Food Culture**\n\nDelhi is a food paradise! Here are some must-tries:\n\n• **Street Food**: Golgappa, Chole Bhature, Aloo Chaat\n• **Areas**: Chandni Chowk (Old Delhi), Connaught Place, Khan Market\n• **Specialties**: Paranthe Wali Gali, Jama Masjid kebabs\n• **Price Range**: ₹30-500 depending on venue\n\n💡 **Tip**: Always try street food from busy stalls - high turnover means fresh food!`;
      } else {
        return `🍛 **Tamil Nadu Food Culture**\n\nTamil Nadu offers incredible South Indian cuisine:\n\n• **Breakfast**: Idli-Sambar, Masala Dosa, Pongal\n• **Beverages**: Filter Coffee (a must!)\n• **Specialties**: Chettinad Chicken, Kothu Parotta\n• **Regional**: Each city has unique dishes\n\n💡 **Tip**: Don't miss authentic filter coffee - it's an art form here!`;
      }
    }
    
    // Transport queries
    if (lowerMessage.includes('metro') || lowerMessage.includes('transport') || lowerMessage.includes('travel')) {
      if (city === 'delhi') {
        return `🚇 **Delhi Transport Guide**\n\n**Delhi Metro**: 12 lines, 390+ km coverage\n• **Peak Hours**: 8-10 AM, 6-8 PM (avoid if possible)\n• **Cost**: ₹10-60 per journey\n• **Key Stations**: Rajiv Chowk, Kashmere Gate, New Delhi\n\n**Other Options**:\n• Auto-rickshaw: ₹30-200\n• Uber/Ola: ₹50-500\n• DTC Bus: ₹5-25\n\n💡 **Tip**: Get a Metro card for convenience!`;
      } else {
        return `🚇 **Tamil Nadu Transport Guide**\n\n**Chennai Metro**: 2 lines, 54 km coverage\n• **Peak Hours**: 8-10 AM, 6-8 PM\n• **Cost**: ₹10-50 per journey\n\n**Suburban Trains**: Extensive network\n• **Routes**: Beach-Tambaram, Central-Arakkonam\n• **Cost**: ₹5-25\n\n**Other Options**:\n• MTC Bus: ₹5-30\n• Auto-rickshaw: ₹30-200\n\n💡 **Tip**: Suburban trains are very economical for longer distances!`;
      }
    }
    
    // Slang queries
    if (lowerMessage.includes('slang') || lowerMessage.includes('language') || lowerMessage.includes('mean')) {
      if (city === 'delhi') {
        return `🗣️ **Delhi Slang Guide**\n\nCommon expressions you'll hear:\n\n• **"Theekha"** = Okay/Got it\n• **"Jugaad"** = Creative solution\n• **"Bindaas"** = Carefree/awesome\n• **"Bhaiya/Didi"** = Brother/Sister (respectful)\n• **"Ghanta"** = Nothing/nonsense\n\n💡 **Tip**: Delhi people love their Hinglish mix!`;
      } else {
        return `🗣️ **Tamil Slang Guide**\n\nPopular Tamil expressions:\n\n• **"Aama"** = Yes/Okay\n• **"Semma"** = Awesome/Great\n• **"Vera Level"** = Next level/Amazing\n• **"Machan/Machi"** = Friend/Buddy\n• **"Mokka"** = Boring/Bad\n\n💡 **Tip**: Tamil has beautiful expressions for every emotion!`;
      }
    }
    
    // General greeting
    return `🙏 **Welcome to your Cultural Guide!**\n\nI'm here to help you navigate ${city || 'Delhi and Tamil Nadu'} like a local!\n\n**Ask me about**:\n• 🗣️ Local slang and expressions\n• 🍛 Food recommendations\n• 🏛️ Tourist attractions\n• 🚇 Transportation tips\n• 🎭 Cultural customs\n\n**Popular questions**:\n• "What does 'theekha' mean?"\n• "Best street food in Old Delhi?"\n• "How to use Delhi Metro?"\n• "What to wear at temples?"\n\nWhat would you like to know?`;
  }
}

module.exports = new AIService();