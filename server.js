const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Set EJS as template engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Serve static files
app.use(express.static(path.join(__dirname, 'public')));

// Working hours middleware
const workingHoursMiddleware = (req, res, next) => {
  const now = new Date();
  const day = now.getDay(); // 0 = Sunday, 1 = Monday, ..., 6 = Saturday
  const hour = now.getHours();
  
  // Check if it's Monday to Friday (1-5) and between 9-17
  const isWorkingDay = day >= 1 && day <= 5;
  const isWorkingHour = hour >= 9 && hour < 17;
  
  if (isWorkingDay && isWorkingHour) {
    next();
  } else {
    res.status(503).render('closed', {
      title: 'Service Unavailable',
      currentTime: now.toLocaleString(),
      message: 'Our services are only available during working hours (Monday to Friday, 9 AM to 5 PM).'
    });
  }
};

// Apply working hours middleware to all routes
app.use(workingHoursMiddleware);

// Routes
app.get('/', (req, res) => {
  res.render('home', { title: 'Home', currentPage: 'home' });
});

app.get('/services', (req, res) => {
  res.render('services', { title: 'Our Services', currentPage: 'services' });
});

app.get('/contact', (req, res) => {
  res.render('contact', { title: 'Contact Us', currentPage: 'contact' });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});