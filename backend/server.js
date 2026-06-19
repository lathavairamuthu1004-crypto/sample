require('dotenv').config({ override: true });
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
const PORT = 3000;
const path = require('path');

app.use(cors());
app.use(express.json());

app.use(express.static(path.join(__dirname, '../frontend')));


const MONGODB_URI = process.env.MONGODB_URI;

mongoose.connect(MONGODB_URI)
  .then(() => console.log('Connected to MongoDB at', MONGODB_URI))
  .catch((err) => console.error('MongoDB connection error:', err));


const TextEntry = require('./models/TextEntry');

app.post('/api/texts', async (req, res) => {
  try {
    const { text } = req.body;

    if (!text) {
      return res.status(400).json({ error: 'Text is required' });
    }

    const newEntry = new TextEntry({ text: text });

    const savedEntry = await newEntry.save();

    res.status(201).json({ message: 'Text saved successfully', data: savedEntry });
  } catch (error) {
    console.error('Error saving text:', error);
    res.status(500).json({ error: 'Failed to save text to database' });
  }
});

app.get('/api/texts', async (req, res) => {
  try {

    const texts = await TextEntry.find().sort({ createdAt: -1 });
    res.json(texts);
  } catch (error) {
    console.error('Error fetching texts:', error);
    res.status(500).json({ error: 'Failed to fetch texts from database' });
  }
});


app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
