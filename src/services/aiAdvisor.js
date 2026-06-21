const API_KEY = import.meta.env.VITE_GEMINI_API_KEY || '';

// System prompt to set AI behavior if we make a live call
const SYSTEM_PROMPT = `
You are the AI Eco-Advisor for a Carbon Footprint tracking app.
Your goals:
1. Provide personalized, highly actionable carbon reduction advice.
2. Relate suggestions to the user's location (primarily Vijayawada, Andhra Pradesh, India).
3. Sound supportive, encouraging, and environmentally conscious.
4. Give specific calculations when possible (e.g., "Cycling to work instead of driving saves X kg of CO2").
`;

// Helper: Calculate average footprint stats to tailor simulated responses
const analyzeActivities = (activities = []) => {
  const breakdown = {
    transportation: 0,
    food: 0,
    energy: 0,
    shopping: 0,
    waste: 0,
    total: 0
  };

  activities.forEach(act => {
    const emissions = Number(act.emissions) || 0;
    breakdown[act.category] = (breakdown[act.category] || 0) + emissions;
    breakdown.total += emissions;
  });

  return breakdown;
};

// Simulated AI responses tailored to user data
const generateSimulatedResponse = (message, activities = []) => {
  const stats = analyzeActivities(activities);
  const lowercaseMsg = message.toLowerCase();

  // 1. Report Request
  if (lowercaseMsg.includes('report') || lowercaseMsg.includes('weekly summary') || lowercaseMsg.includes('analyze my footprint')) {
    let topCategory = 'none';
    let maxEmissions = 0;
    Object.keys(stats).forEach(cat => {
      if (cat !== 'total' && stats[cat] > maxEmissions) {
        maxEmissions = stats[cat];
        topCategory = cat;
      }
    });

    let topCategoryText;
    let recommendation;

    if (topCategory === 'transportation') {
      topCategoryText = `your commuting choices (${stats.transportation.toFixed(1)} kg CO2)`;
      recommendation = `Consider utilizing Vijayawada APSRTC public buses or local electric rickshaws for short trips. Tapping into shared transport options along MG Road or cycling can shave off up to 70% of this category.`;
    } else if (topCategory === 'food') {
      topCategoryText = `your diet footprint (${stats.food.toFixed(1)} kg CO2)`;
      recommendation = `We notice a higher footprint in diet. Integrating plant-based foods (like traditional Andhra Pappu, Gongura pachadi, and local millet-based meals) instead of dairy or meat-heavy meals can save roughly 4.2 kg CO2 per day.`;
    } else if (topCategory === 'energy') {
      topCategoryText = `household power usage (${stats.energy.toFixed(1)} kg CO2)`;
      recommendation = `Vijayawada summers can get extremely hot, but setting your AC to a steady 24°C rather than 18°C can reduce energy consumption by ~24%. Consider switching to energy-efficient LED light bulbs and solar hot water systems.`;
    } else if (topCategory === 'shopping') {
      topCategoryText = `clothing & packaging purchases (${stats.shopping.toFixed(1)} kg CO2)`;
      recommendation = `Try shopping local at Rythu Bazar for fresh produce to reduce transport wrap packaging. Carry reusable cloth bags to avoid single-use plastics.`;
    } else if (topCategory === 'waste') {
      topCategoryText = `waste disposal (${stats.waste.toFixed(1)} kg CO2)`;
      recommendation = `Improve sorting: segregate dry waste (paper, plastic bottles) for recycling, and compost organic kitchen waste to reduce methane emissions from landfills.`;
    } else {
      topCategoryText = `general lifestyle`;
      recommendation = `You're off to a clean start! Try logging activities in all categories (Transport, Food, Energy, Shopping, Waste) to construct a complete Carbon DNA profile.`;
    }

    return `### 📊 Your Carbon DNA Weekly Analysis
Your total logged emissions stand at **${stats.total.toFixed(1)} kg CO2**.

* **Highest Impact Area**: ${topCategoryText.toUpperCase()}
* **Sustainability Score**: ${stats.total > 40 ? 'Fair' : stats.total > 20 ? 'Good' : 'Eco-Champion'}

#### Actionable Recommendations for Vijayawada:
1. **${topCategory === 'energy' ? 'AC Tuning' : 'Transport Swap'}**: ${recommendation}
2. **Local Shopping**: Buy locally grown fruits and grains to cut down on indirect freight emissions.
3. **Weekly Goal**: Head over to the **Goals** section and set a limit on your highest emission category!`;
  }

  // 2. Transport Queries
  if (lowercaseMsg.includes('transport') || /\bcar\b/.test(lowercaseMsg) || /\bcars\b/.test(lowercaseMsg) || lowercaseMsg.includes('drive') || lowercaseMsg.includes('travel') || lowercaseMsg.includes('bike') || lowercaseMsg.includes('commute')) {
    return `### 🚗 Transportation Insights
In Vijayawada, transport emissions are a major contributor to urban smog.
* A standard petrol car releases about **0.23 kg CO2 per km**.
* Riding local electric autos or sharing a ride reduces this to **0.05 kg CO2 per km**.
* Riding a bicycle is **0 kg CO2**!

**Tip**: If you substitute a 15 km car drive with public transport twice a week, you'll prevent over **230 kg of CO2** from entering the atmosphere annually!`;
  }

  // 3. Diet/Food Queries
  if (lowercaseMsg.includes('food') || lowercaseMsg.includes('eat') || lowercaseMsg.includes('diet') || lowercaseMsg.includes('meat') || lowercaseMsg.includes('vegan') || lowercaseMsg.includes('vegetarian')) {
    return `### 🥗 Plant-Powered Eating
Agriculture accounts for nearly a quarter of global greenhouse gases.
* Red meat dishes average **6.0 to 9.0 kg CO2** per meal due to methane emissions and extensive shipping logistics.
* Plant-based meals (beans, lentils, rice, locally sourced vegetables) average just **0.6 to 1.2 kg CO2**.

**Tip**: Swapping meat for an Andhra vegetarian meal like Dal (Pappu) and local leafy vegetables 3 times a week cuts your personal food footprint by **60%**!`;
  }

  // 4. Energy/Electricity Queries
  if (lowercaseMsg.includes('energy') || lowercaseMsg.includes('electricity') || lowercaseMsg.includes('ac') || lowercaseMsg.includes('power')) {
    return `### ⚡ Energy Conservation
Electricity in Andhra Pradesh is still partly generated from coal power plants, making saving energy highly impactful.
* Running a 1.5-ton AC unit for 8 hours contributes roughly **5.0 kg CO2** to your footprint.
* Setting your AC thermostat to **24°C** or **25°C** (ideal comfort settings) rather than freezing limits reduces electricity use by up to **30%**.

**Tip**: Unplug chargers when not in use. Standby power ("vampire energy") accounts for about 5-10% of standard home electricity bills.`;
  }

  // 5. Default Friendly Chat responses
  return `Hello! I am your **AI Eco-Advisor**. I've analyzed your profile and carbon activity logs.

Ask me specific questions to get tailored advice, such as:
* *"Can you analyze my footprint and give me a weekly report?"*
* *"How can I reduce my transportation emissions in Vijayawada?"*
* *"What is the impact of my diet on the environment?"*
* *"How much carbon does setting my AC to 24°C save?"*

*Let's build a greener future together!*`;
};

// Main function to invoke the assistant
export const askEcoAdvisor = async (message, activities = [], chatHistory = []) => {
  if (!API_KEY) {
    // If no API key is specified, fall back to our local rule-based AI generator
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(generateSimulatedResponse(message, activities));
      }, 800); // Small delay to simulate network latency and feel realistic
    });
  }

  // Otherwise, use the real Gemini API
  try {
    const formattedHistory = chatHistory.map(chat => ({
      role: chat.sender === 'user' ? 'user' : 'model',
      parts: [{ text: chat.text }]
    }));

    // Add current context details (emissions summary) to help the model give exact recommendations
    const stats = analyzeActivities(activities);
    const systemInstruction = `${SYSTEM_PROMPT}\nUser footprint stats:\n- Total emissions: ${stats.total.toFixed(1)} kg CO2\n- Transport: ${stats.transportation.toFixed(1)} kg\n- Food: ${stats.food.toFixed(1)} kg\n- Energy: ${stats.energy.toFixed(1)} kg\n- Shopping: ${stats.shopping.toFixed(1)} kg\n- Waste: ${stats.waste.toFixed(1)} kg\nUse this data to answer personalized questions.`;

    const contents = [
      ...formattedHistory,
      { role: 'user', parts: [{ text: `${systemInstruction}\n\nUser Message: ${message}` }] }
    ];

    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${API_KEY}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ contents })
    });

    if (!response.ok) {
      throw new Error(`Gemini API Error: ${response.statusText}`);
    }

    const data = await response.json();
    const replyText = data.candidates?.[0]?.content?.parts?.[0]?.text;
    return replyText || "I couldn't process that request. Let's try again.";
  } catch (error) {
    console.error("Gemini API call failed, falling back to local simulator:", error);
    return generateSimulatedResponse(message, activities);
  }
};
