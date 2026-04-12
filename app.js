// Import required modules
const express = require('express');
const path = require('path');
const handlebars = require('hbs');
const cors = require('cors');

// Load environment variables FIRST
require('dotenv').config();

// Initialize MongoDB connection
require('./app_api/models/db');

// Load models BEFORE anything that uses them
require('./app_api/models/user');

// Passport must come AFTER models
const passport = require('passport');
require('./app_api/config/passport');

// Import route handlers
const indexRouter = require('./app_server/routes/index');
const travelRouter = require('./app_server/routes/travel');
const apiRoutes = require('./app_api/routes/index');

// Create Express app
const app = express();
const port = 3000;

// Configure view engine (Handlebars)
app.set('view engine', 'hbs');
app.set('views', path.join(__dirname, 'app_server', 'views'));

// Register partial views for Handlebars templates
handlebars.registerPartials(
  path.join(__dirname, 'app_server/views/partials')
);

// Test route to verify server is running
app.get('/test', (req, res) => {
  res.send('Express test route is working');
});

// Middleware configuration
// CORS enables Angular frontend (port 4200) to communicate with backend (port 3000)
app.use(cors());

// Parse incoming JSON requests (required for POST/PUT from Angular)
app.use(express.json());

// Parse URL-encoded data
app.use(express.urlencoded({ extended: true }));

// Serve static files from public directory
app.use(express.static(path.join(__dirname, 'public')));

// Initialize passport AFTER middleware
app.use(passport.initialize());

// Application routes
// Server-rendered pages
app.use('/', indexRouter);
app.use('/travel', travelRouter);

// API routes for CRUD operations (GET, POST, PUT, DELETE)
app.use('/api', apiRoutes);

// Start server
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});