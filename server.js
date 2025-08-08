// server.js
const express = require('express');
const fs = require('fs');
const path = require('path');
const app = express();

app.use(express.json());

// File to store location data
const dataFile = path.join(__dirname, 'locations.json');

// Load existing locations if file exists
let locations = [];
if (fs.existsSync(dataFile)) {
  locations = JSON.parse(fs.readFileSync(dataFile));
}

// Save locations to file
function saveLocations() {
  fs.writeFileSync(dataFile, JSON.stringify(locations, null, 2));
}

// POST endpoint to save location
app.post('/save-location', (req, res) => {
  const { latitude, longitude, timestamp } = req.body;
  if (!latitude || !longitude) {
    return res.status(400).json({ error: 'Missing latitude or longitude' });
  }
  const entry = {
    latitude,
    longitude,
    timestamp: timestamp || Date.now()
  };
  locations.push(entry);
  saveLocations();
  res.json({ status: 'Location saved', entry });
});

// GET endpoint to fetch locations
app.get('/get-locations', (req, res) => {
  res.json(locations);
});

// Default route
app.get('/', (req, res) => {
  res.send('Location logger backend is running.');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
