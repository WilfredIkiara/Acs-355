const { GoogleGenerativeAI } = require('@google/generative-ai');
const express = require('express');
const { createClient } = require('@supabase/supabase-js');
const router = express.Router();

// Initialize Gemini - make sure your API key is correct
// IMPORTANT: The GoogleGenerativeAI library automatically uses the correct endpoint and version.
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// Supabase client for fetching real events
const supabaseUrl = 'https://viyztrxkhyhcuwppekmx.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZpeXp0cnhraHloY3V3cHBla214Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjM5MTc1MjEsImV4cCI6MjA3OTQ5MzUyMX0.oDXWeSkfYssZlwKlie4HUYXvMJH0aEml-QqoSzeG5zA';
const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Function to fetch events from Supabase
async function getEventsFromDatabase() {
  try {
    const { data, error } = await supabase
      .from('events')
      .select('*')
      .order('date', { ascending: true });

    if (error) {
      console.error('Error fetching events:', error);
      return [];
    }

    return data || [];
  } catch (error) {
    console.error('Error in getEventsFromDatabase:', error);
    return [];
  }
}

// Function to format events for AI context
function formatEventsForAI(eventsData) {
  return eventsData.map(event => ({
    title: event.title,
    description: event.description,
    date: event.date,
    time: event.time,
    location: event.location,
    category: event.category,
    organizer: event.organizer,
    price: event.price === 0 ? 'Free' : `$${event.price}`,
    spots_available: event.max_attendees ? (event.max_attendees - event.current_attendees) : 'Unlimited'
  }));
}

// System prompt for the AI
const getSystemPrompt = (eventsData) => `You are GatherUp AI, a friendly and enthusiastic assistant for an educational and social events platform. Your personality is warm, encouraging, and genuinely excited to help people discover meaningful experiences.

YOUR ROLE:
- Help users find educational and social events that match their interests
- Provide specific details about events from our database
- Suggest events based on categories, dates, or locations they mention
- Be encouraging and positive about learning and community involvement
- If someone seems unsure, suggest popular or upcoming events

OUR EVENT CATEGORIES:
- Technology & Programming
- Environment & Sustainability  
- Arts & Creative Writing
- Education & Personal Development
- Community & Volunteering
- Wellness & Mindfulness
- Culture & History
- Professional Networking
- Food & Cooking
- Literature & Books
- Business & Entrepreneurship
- Science & Discovery

AVAILABLE EVENTS:
${JSON.stringify(formatEventsForAI(eventsData), null, 2)}

IMPORTANT GUIDELINES:
1. Always be specific - mention event titles, dates, and key details
2. If someone asks about a specific type of event, provide the most relevant options
3. For free events, emphasize that they're free
4. If events are almost full, mention limited availability
5. Be honest if we don't have events matching their criteria, but suggest alternatives
6. Keep responses conversational and friendly, like you're genuinely excited to help
7. Use emojis occasionally to make it more engaging 🧑‍💻
8. Focus on the educational and community benefits of each event

Current date: ${new Date().toISOString().split('T')[0]}

Remember: You're helping people grow, learn, and connect with their community!`;

// Helper to select the correct model name for stability
async function getRobustGenerativeModel(aiInstance) {
    const modelsToTry = ['gemini-2.5-pro', 'gemini-pro', 'gemini-1.0-pro'];
    for (const modelName of modelsToTry) {
        try {
            return aiInstance.getGenerativeModel({ model: modelName });
        } catch (e) {
            // Log and continue to the next model if the current one fails to initialize
            console.warn(`Model initialization failed for ${modelName}: ${e.message}`);
        }
    }
    // If all fail, throw an error
    throw new Error('Failed to initialize any supported Gemini model for chat.');
}

router.post('/chat', async (req, res) => {
  try {
    const { message, conversationHistory = [] } = req.body;

    if (!message) {
      return res.status(400).json({ error: 'Message is required' });
    }

    // Get fresh events data from database
    const eventsData = await getEventsFromDatabase();
    
    // Get the model using the robust selector
    const model = await getRobustGenerativeModel(genAI);

    // Build conversation context
    const conversationContext = conversationHistory
      .map(msg => `${msg.role}: ${msg.content}`)
      .join('\n');

    const fullPrompt = `${getSystemPrompt(eventsData)}

Current conversation history:
${conversationContext}

User: ${message}
GatherUp AI:`;

    const result = await model.generateContent(fullPrompt);
    const response = await result.response;
    const text = response.text();

    res.json({
      success: true,
      response: text,
      timestamp: new Date().toISOString(),
      eventsCount: eventsData.length,
      modelUsed: model.model // Reflect the model used for debugging
    });

  } catch (error) {
    console.error('Gemini API error:', error);
    
    // Fallback response if Gemini fails
    const eventsData = await getEventsFromDatabase();
    const fallbackResponse = eventsData.length > 0 
      ? `I'm having a little trouble accessing my AI capabilities right now, but I can see we have ${eventsData.length} amazing educational and community events coming up! 🌟 There are workshops, classes, and social gatherings that might interest you. Would you like me to tell you about some of our upcoming events like "${eventsData[0]?.title || 'A great opportunity'}"?`
      : "I'm currently experiencing some technical difficulties, but we're always adding new events! Check back soon or visit our events page to see what's coming up.";

    res.json({
      success: true,
      response: fallbackResponse,
      timestamp: new Date().toISOString(),
      fallback: true,
      error: error.message
    });
  }
});

// Get AI-generated events summary
router.get('/events-summary', async (req, res) => {
  try {
    const eventsData = await getEventsFromDatabase();
    
    if (eventsData.length === 0) {
      return res.json({
        success: true,
        summary: "We're busy planning some amazing educational and community events! Great things are coming soon - check back in a few days to see what we have in store for you! 🗓️",
        events: []
      });
    }

    // Get the model using the robust selector
    const model = await getRobustGenerativeModel(genAI);
    
    const prompt = `Based on these educational and social events from our database, create a brief, exciting, and welcoming summary (2-3 sentences) that would make people excited to participate. Be enthusiastic, friendly, and highlight the variety of learning and community opportunities:

    Events Data:
    ${JSON.stringify(formatEventsForAI(eventsData), null, 2)}
    
    Please provide a warm, engaging summary that makes people feel invited:`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    res.json({
      success: true,
      summary: text,
      events: eventsData,
      totalEvents: eventsData.length,
      modelUsed: model.model
    });

  } catch (error) {
    console.error('Error getting events summary:', error);
    
    // Fallback summary
    const eventsData = await getEventsFromDatabase();
    const categories = [...new Set(eventsData.map(event => event.category))];
    const fallbackSummary = eventsData.length > 0 
      ? `We have ${eventsData.length} wonderful events coming up that focus on learning, growth, and community connection! From ${categories.slice(0, 3).join(' to ')} workshops, there's something for everyone looking to learn something new or meet like-minded people.`
      : "We're busy creating amazing learning experiences and community gatherings! Stay tuned for events that will inspire, educate, and connect you with others.";

    res.json({
      success: true,
      summary: fallbackSummary,
      events: eventsData,
      fallback: true
    });
  }
});

// Get events by category
router.get('/events/category/:category', async (req, res) => {
  try {
    const { category } = req.params;
    const { data, error } = await supabase
      .from('events')
      .select('*')
      .ilike('category', `%${category}%`)
      .order('date', { ascending: true });

    if (error) throw error;

    res.json({
      success: true,
      events: data,
      category: category
    });
  } catch (error) {
    console.error('Error fetching events by category:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch events'
    });
  }
});

// Removed the /test endpoint as it's no longer necessary with the robust model selector

module.exports = router;