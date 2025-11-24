// const express = require('express');
// const { createClient } = require('@supabase/supabase-js');
// const cors = require('cors');
// require('dotenv').config();

// const app = express();
// const port = process.env.PORT || 3000;

// // Middleware
// app.use(cors());
// app.use(express.json());

// // Supabase configuration
// const supabaseUrl = 'https://viyztrxkhyhcuwppekmx.supabase.co';
// const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZpeXp0cnhraHloY3V3cHBla214Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjM5MTc1MjEsImV4cCI6MjA3OTQ5MzUyMX0.oDXWeSkfYssZlwKlie4HUYXvMJH0aEml-QqoSzeG5zA';
// const supabase = createClient(supabaseUrl, supabaseAnonKey);

// // Import Gemini routes
// const geminiRoutes = require('./routes/geminiChat');
// app.use('/api/ai', geminiRoutes);

// // Test route
// app.get('/', (req, res) => {
//   res.json({ message: 'EventFinder API is running!' });
// });

// // Events API endpoints
// app.get('/api/events', async (req, res) => {
//   try {
//     const { data, error } = await supabase.from('events').select('*');
//     if (error) throw error;
//     res.json({ success: true, events: data });
//   } catch (err) {
//     res.status(500).json({ success: false, error: err.message });
//   }
// });

// app.get('/api/events/:id', async (req, res) => {
//   try {
//     const { id } = req.params;
//     const { data, error } = await supabase.from('events').select('*').eq('id', id).single();
//     if (error) throw error;
//     res.json({ success: true, event: data });
//   } catch (err) {
//     res.status(500).json({ success: false, error: err.message });
//   }
// });

// // Users API endpoints
// app.get('/api/users', async (req, res) => {
//   try {
//     const { data, error } = await supabase.from('profiles').select('*');
//     if (error) throw error;
//     res.json({ success: true, users: data });
//   } catch (err) {
//     res.status(500).json({ success: false, error: err.message });
//   }
// });

// app.get('/api/users/:id', async (req, res) => {
//   try {
//     const { id } = req.params;
//     const { data, error } = await supabase.from('profiles').select('*').eq('id', id).single();
//     if (error) throw error;
//     res.json({ success: true, user: data });
//   } catch (err) {
//     res.status(500).json({ success: false, error: err.message });
//   }
// });

// // Blog posts API endpoints
// app.get('/api/blog-posts', async (req, res) => {
//   try {
//     const { data, error } = await supabase
//       .from('blog_posts')
//       .select('*')
//       .order('published_at', { ascending: false });

//     if (error) throw error;
//     res.json({ success: true, posts: data });
//   } catch (err) {
//     res.status(500).json({ success: false, error: err.message });
//   }
// });

// app.get('/api/blog-posts/:id', async (req, res) => {
//   try {
//     const { id } = req.params;
//     const { data, error } = await supabase
//       .from('blog_posts')
//       .select('*')
//       .eq('id', id)
//       .single();

//     if (error) throw error;
//     res.json({ success: true, post: data });
//   } catch (err) {
//     res.status(500).json({ success: false, error: err.message });
//   }
// });

// app.get('/api/events/featured', async (req, res) => {
//   try {
//     const { data, error } = await supabase
//       .from('events')
//       .select('*')
//       .gte('date', new Date().toISOString().split('T')[0]) // Only future events
//       .order('date', { ascending: true })
//       .limit(6);

//     if (error) throw error;
    
//     console.log('Featured events fetched:', data?.length || 0);
//     res.json({ success: true, events: data || [] });
    
//   } catch (err) {
//     console.error('Error fetching featured events:', err);
//     res.status(500).json({ 
//       success: false, 
//       error: err.message,
//       events: [] // Return empty array on error
//     });
//   }
// });

// app.listen(port, () => {
//   console.log(`Server running on port ${port}`);
// });


const express = require('express');
const { createClient } = require('@supabase/supabase-js');
const cors = require('cors');
require('dotenv').config();

const app = express();
const port = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Supabase configuration
const supabaseUrl = 'https://viyztrxkhyhcuwppekmx.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZpeXp0cnhraHloY3V3cHBla214Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjM5MTc1MjEsImV4cCI6MjA3OTQ5MzUyMX0.oDXWeSkfYssZlwKlie4HUYXvMJH0aEml-QqoSzeG5zA';
const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Import Gemini routes
const geminiRoutes = require('./routes/geminiChat');
app.use('/api/ai', geminiRoutes);

// Test route
app.get('/', (req, res) => {
  res.json({ message: 'EventFinder API is running!' });
});

// Events API endpoints
app.get('/api/events', async (req, res) => {
  try {
    const { data, error } = await supabase.from('events').select('*');
    if (error) throw error;
    res.json({ success: true, events: data });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.get('/api/events/featured', async (req, res) => {
  try {
    console.log('Fetching ALL events for testing...');

    // Get all events to verify they exist
    const { data, error } = await supabase
      .from('events')
      .select('*')
      .order('date', { ascending: true });

    if (error) {
      console.error('Supabase error:', error);
      throw error;
    }

    console.log(`Found ${data?.length || 0} total events`);
    console.log('Event dates:', data?.map(event => event.date));
    
    res.json({
      success: true,
      events: data || [],
      total: data?.length || 0
    });

  } catch (err) {
    console.error('Error in /api/events/featured:', err);
    res.status(500).json({
      success: false,
      error: err.message,
      events: []
    });
  }
});

app.get('/api/events/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { data, error } = await supabase.from('events').select('*').eq('id', id).single();
    if (error) throw error;
    res.json({ success: true, event: data });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// Blog posts API endpoints
app.get('/api/blog-posts', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('blog_posts')
      .select('*')
      .order('published_at', { ascending: false });

    if (error) throw error;
    res.json({ success: true, posts: data });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.get('/api/blog-posts/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { data, error } = await supabase
      .from('blog_posts')
      .select('*')
      .eq('id', id)
      .single();

    if (error) throw error;
    res.json({ success: true, post: data });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});
// Add this to your server.js after the existing blog posts endpoints
app.get('/api/blog-posts/recent', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('blog_posts')
      .select('*')
      .order('published_at', { ascending: false })
      .limit(10);

    if (error) throw error;
    res.json({ success: true, posts: data });
  } catch (err) {
    console.error('Error fetching recent posts:', err);
    res.status(500).json({ 
      success: false, 
      error: err.message,
      posts: []
    });
  }
});
// Add to server.js after existing endpoints

// User registration endpoint
app.post('/api/auth/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Input validation
    if (!name || !email || !password) {
      return res.status(400).json({ 
        success: false, 
        error: 'Name, email, and password are required' 
      });
    }

    if (password.length < 6) {
      return res.status(400).json({ 
        success: false, 
        error: 'Password must be at least 6 characters' 
      });
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ 
        success: false, 
        error: 'Please provide a valid email address' 
      });
    }

    // Check if user already exists
    const { data: existingUser, error: checkError } = await supabase
      .from('profiles')
      .select('id')
      .eq('email', email)
      .single();

    if (existingUser) {
      return res.status(400).json({ 
        success: false, 
        error: 'User with this email already exists' 
      });
    }

    // Create user in Supabase Auth
    const { data: authData, error: authError } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          name: name
        }
      }
    });

    if (authError) {
      throw authError;
    }

    res.json({ 
      success: true, 
      message: 'User registered successfully. Please check your email for verification.',
      user: {
        id: authData.user.id,
        email: authData.user.email,
        name: name
      }
    });

  } catch (err) {
    console.error('Registration error:', err);
    res.status(500).json({ 
      success: false, 
      error: err.message 
    });
  }
});

// Get current user profile
app.get('/api/auth/profile', async (req, res) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader) {
      return res.status(401).json({ success: false, error: 'No authorization header' });
    }

    const token = authHeader.replace('Bearer ', '');
    const { data: { user }, error: authError } = await supabase.auth.getUser(token);

    if (authError || !user) {
      return res.status(401).json({ success: false, error: 'Invalid token' });
    }

    const { data: profile, error: profileError } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', user.id)
      .single();

    if (profileError) {
      throw profileError;
    }

    res.json({ success: true, profile });

  } catch (err) {
    console.error('Profile fetch error:', err);
    res.status(500).json({ success: false, error: err.message });
  }
});

// Update user profile
app.put('/api/auth/profile', async (req, res) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader) {
      return res.status(401).json({ success: false, error: 'No authorization header' });
    }

    const token = authHeader.replace('Bearer ', '');
    const { data: { user }, error: authError } = await supabase.auth.getUser(token);

    if (authError || !user) {
      return res.status(401).json({ success: false, error: 'Invalid token' });
    }

    const { name } = req.body;

    const { data: profile, error: updateError } = await supabase
      .from('profiles')
      .update({ 
        name: name,
        updated_at: new Date().toISOString()
      })
      .eq('id', user.id)
      .select()
      .single();

    if (updateError) {
      throw updateError;
    }

    res.json({ success: true, profile });

  } catch (err) {
    console.error('Profile update error:', err);
    res.status(500).json({ success: false, error: err.message });
  }
});
// Users API endpoints
app.get('/api/users', async (req, res) => {
  try {
    const { data, error } = await supabase.from('profiles').select('*');
    if (error) throw error;
    res.json({ success: true, users: data });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.get('/api/users/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { data, error } = await supabase.from('profiles').select('*').eq('id', id).single();
    if (error) throw error;
    res.json({ success: true, user: data });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'OK',
    message: 'Server is running',
    timestamp: new Date().toISOString()
  });
});

// --- CORRECTED 404 HANDLER ---
// Use app.use() without a path or with a simple '/' to catch all unhandled routes.
app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: `Route not found: ${req.originalUrl}`,
    availableRoutes: [
      'GET /',
      'GET /api/health',
      'GET /api/events',
      'GET /api/events/featured',
      'GET /api/events/:id',
      'GET /api/blog-posts',
      'GET /api/blog-posts/:id',
      'GET /api/users',
      'GET /api/users/:id',
      'POST /api/ai/chat',
      'GET /api/ai/events-summary'
    ]
  });
});

// --- Optional: Global Error Handler (Recommended Express Best Practice) ---
// This handles errors thrown by any route handler above.
app.use((err, req, res, next) => {
    console.error(err.stack); // Log the error stack for debugging
    res.status(500).json({
        success: false,
        error: 'Internal Server Error',
        message: err.message
    });
});


app.listen(port, () => {
  console.log(`🚀 Server running on port ${port}`);
  console.log(`📊 Available routes:`);
  console.log(`   GET  /api/health - Health check`);
  console.log(`   GET  /api/events - All events`);
  console.log(`   GET  /api/events/featured - Featured events`);
  console.log(`   GET  /api/events/:id - Single event`);
  console.log(`   GET  /api/blog-posts - All blog posts`);
  console.log(`   GET  /api/blog-posts/:id - Single blog post`);
  console.log(`   GET  /api/users - All users`);
  console.log(`   GET  /api/users/:id - Single user`);
  console.log(`   POST /api/ai/chat - AI chat endpoint`);
  console.log(`   GET  /api/ai/events-summary - AI events summary`);
});