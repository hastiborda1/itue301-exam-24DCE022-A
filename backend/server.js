require('dotenv').config();

const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const requestLogger = require('./middleware/requestLogger');
const authRoutes = require('./routes/authRoutes');
const hubRoutes = require('./routes/hubRoutes');
const parcelRoutes = require('./routes/parcelRoutes');
const Hub = require('./models/Hub');

require('./listeners/notificationListener');

const app = express();
app.use(cors());
app.use(express.json());
app.use(requestLogger);

app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/hubs', hubRoutes);
app.use('/api/v1/parcels', parcelRoutes);

app.use((req, res) => {
  res.status(404).json({ error: 'Route not found', path: req.originalUrl });
});

app.use((error, req, res, next) => {
  console.error(error);

  if (error.name === 'ValidationError') {
    return res.status(400).json({ error: error.message });
  }
  if (error.code === 11000) {
    return res.status(409).json({ error: 'Duplicate value already exists' });
  }
  if (error.name === 'CastError') {
    return res.status(400).json({ error: 'Invalid ID format' });
  }

  res.status(error.status || 500).json({ error: error.message || 'Internal server error' });
});

async function seedHubs() {
  const count = await Hub.countDocuments();
  if (count === 0) {
    await Hub.insertMany([
      { name: 'Central Hub', city: 'Mumbai', pincode: '400001', isOperational: true },
      { name: 'Tech City Hub', city: 'Bengaluru', pincode: '560001', isOperational: true },
      { name: 'Old Town Hub', city: 'Lucknow', pincode: '226001', isOperational: false }
    ]);
  }
}

async function start() {
  const mongoUri = process.env.MONGO_URI;
  if (!mongoUri) {
    throw new Error('MONGO_URI is missing in environment variables');
  }

  await mongoose.connect(mongoUri);
  await seedHubs();
  const port = process.env.PORT || 5000;
  app.listen(port, () => {
    console.log(`SwiftParcel backend running on http://localhost:${port}`);
  });
}

start().catch((error) => {
  console.error('Failed to start server:', error.message);
  process.exit(1);
});

module.exports = app;
