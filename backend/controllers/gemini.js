const { GoogleGenerativeAI } = require('@google/generative-ai');
const express = require('express');
const router = express.Router();

// Initialize Gemini
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// Store events data (you'll replace this with your actual events data)
const eventsData = [
  { id: 1, title: "Tech Conference 2024", date: "2024-03-15", category: "technology", location: "New York" },
  { id: 2, title: "Music Festival", date: "2024-03-20", category: "music", location: "Los Angeles" },
  { id: 3, title: "Art Exhibition", date: "2024-03-25", category: "art", location: "Chicago" },
  { id: 4, title: "Startup Pitch Competition", date: "2024-04-01", category: "business", location: "San Francisco" },
  { id: 5, title: "Food & Wine Tasting", date: "2024-04-05", category: "food", location: "Miami" }
];

// System prompt for the AI
const systemPrompt = `You are GatherUp AI, a helpful assistant for an event discovery platform. Your role is to:

1. Help users find events based on their interests
2. Provide information about upcoming events
3. Suggest events similar to ones they've shown interest in
4. Answer questions about event details, dates, locations, and categories

Available events data:
${JSON.stringify(eventsData, null, 2)}

Always be friendly, helpful, and focus on helping users discover great events. If you don't have information about a specific event, be honest and suggest they check the main events page.`;

router.post('/chat', async (req, res) => {
  try {
    const { message, conversationHistory = [] } = req.body;

    if (!message) {
      return res.status(400).json({ error: 'Message is required' });
    }

    // Get the model
    const model = genAI.getGenerativeModel({ model: 'gemini-pro' });

    // Build conversation context
    const conversationContext = conversationHistory
      .map(msg => `${msg.role}: ${msg.content}`)
      .join('\n');

    const fullPrompt = `${systemPrompt}

Current conversation:
${conversationContext}
User: ${message}
GatherUp AI:`;

    const result = await model.generateContent(fullPrompt);
    const response = await result.response;
    const text = response.text();

    res.json({
      success: true,
      response: text,
      timestamp: new Date().toISOString()
    });

  } catch (error) {
    console.error('Gemini API error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to get response from AI',
      message: error.message
    });
  }
});

// Get latest events summary
router.get('/latest-events', async (req, res) => {
  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-pro' });
    
    const prompt = `Based on the following events data, provide a brief, friendly summary of the latest events that users might be interested in. Focus on variety and appeal:

    ${JSON.stringify(eventsData, null, 2)}
    
    Please provide a concise, engaging summary:`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    res.json({
      success: true,
      summary: text,
      events: eventsData
    });

  } catch (error) {
    console.error('Error getting latest events summary:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to generate events summary'
    });
  }
});

module.exports = router;