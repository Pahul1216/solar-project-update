// FIX for MongoDB DNS lookup errors
const dns = require('node:dns/promises');
dns.setServers(['1.1.1.1', '8.8.8.8']);

// Load environment variables FIRST
require('dotenv').config({ path: './.env' });

const express = require('express');
const cors = require('cors');
const axios = require('axios'); 
const path = require('path');
const validateEnv = require('./src/utils/validateEnv');
const connectDB = require('./src/config/db');

// Route Imports
const authRoutes = require('./src/routes/authRoutes');
const organizationRoutes = require('./src/routes/organizationRoutes');
const dashboardRoutes = require('./src/routes/dashboardRoutes');
const analyticsRoutes = require('./src/routes/analyticsRoutes');
const healthRoutes = require('./src/routes/healthRoutes');
const billingRoutes = require('./src/routes/billingRoutes');
const communityRoutes = require('./src/routes/communityRoutes');
const translateRoutes = require('./src/routes/translateRoutes');
const deviceRoutes = require('./src/routes/deviceRoutes');
const chatRoutes = require('./src/routes/chatRoutes');

// Initialize
validateEnv();
connectDB();
const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 1. Health route
app.get("/", (req, res) => {
  res.json({ message: "Solar Monitoring Dashboard API" });
});

// 2. WEATHER ROUTE (FIXED & UNIFIED)
// This handles both 'lon' and 'lng' to match your map component
app.get('/api/weather', async (req, res) => {
  const lat = req.query.lat;
  const lng = req.query.lng || req.query.lon;

  if (!lat || !lng) {
    return res.status(400).json({ error: "Latitude and Longitude are required" });
  }

  try {
    const weatherRes = await axios.get(`https://api.open-meteo.com/v1/forecast`, {
      params: {
        latitude: lat,
        longitude: lng,
        current_weather: true,
        hourly: 'temperature_2m,cloudcover,precipitation',
        timezone: 'auto'
      }
    });
    res.json(weatherRes.data);
  } catch (error) {
    console.error("Error fetching weather data:", error.message);
    res.status(500).json({ error: "Failed to fetch weather data" });
  }
});

// 3. API ROUTES
app.use('/api/auth', authRoutes);         
app.use('/api/devices', deviceRoutes);
app.use('/api/organizations', organizationRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/analytics', analyticsRoutes);
app.use('/api/health', healthRoutes);
app.use('/api/billing', billingRoutes);
app.use('/api/credits', billingRoutes);
app.use('/api/community', communityRoutes);
app.use('/api/chat', chatRoutes);
app.use('/api/translate', translateRoutes);

// 4. ERROR HANDLING
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: "Something went wrong!" });
});

// 5. START SERVER
const PORT = process.env.PORT || 5000;
const server = app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

// 6. SOCKET.IO SETUP
const { Server } = require('socket.io');
const io = new Server(server, {
  cors: {
    origin: process.env.FRONTEND_URL || 'http://localhost:5173', // Updated to match Vite port
    methods: ['GET', 'POST']
  }
});

io.on('connection', (socket) => {
  console.log('Client connected:', socket.id);
  socket.on('disconnect', () => {
    console.log('Client disconnected');
  });
});

app.set('io', io);

module.exports = app;