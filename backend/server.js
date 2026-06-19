require('dotenv').config({ override: true });
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
const PORT = 3000;
const path = require('path');

// Middleware
app.use(cors()); // Allow cross-origin requests from frontend
app.use(express.json()); // Parse JSON bodies

// Serve static frontend files
app.use(express.static(path.join(__dirname, '../frontend')));

// MongoDB Connection
const MONGODB_URI = process.env.MONGODB_URI;

mongoose.connect(MONGODB_URI)
  .then(() => console.log('Connected to MongoDB at', MONGODB_URI))
  .catch((err) => console.error('MongoDB connection error:', err));

// Import Model
const TextEntry = require('./models/TextEntry');

// API Routes

// 1. POST route to save text
app.post('/api/texts', async (req, res) => {
  try {
    const { text } = req.body;
    
    if (!text) {
      return res.status(400).json({ error: 'Text is required' });
    }

    // Create a new document using the Mongoose model
    const newEntry = new TextEntry({ text: text });
    
    // Save it to the database
    const savedEntry = await newEntry.save();
    
    res.status(201).json({ message: 'Text saved successfully', data: savedEntry });
  } catch (error) {
    console.error('Error saving text:', error);
    res.status(500).json({ error: 'Failed to save text to database' });
  }
});

// 2. GET route to retrieve all saved texts
app.get('/api/texts', async (req, res) => {
  try {
    // Find all documents in the 'textentries' collection, sort by newest first
    const texts = await TextEntry.find().sort({ createdAt: -1 });
    res.json(texts);
  } catch (error) {
    console.error('Error fetching texts:', error);
    res.status(500).json({ error: 'Failed to fetch texts from database' });
  }
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
