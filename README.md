# Working Hours Web Application

A Node.js/Express web application that is only accessible during business hours (Monday to Friday, 9 AM to 5 PM).

## Features

- **Three main pages**: Home, Our Services, Contact Us
- **Working hours middleware**: Automatically blocks access outside business hours
- **Responsive design**: Works on desktop and mobile devices
- **Professional styling**: Clean, modern CSS design
- **EJS templating**: Server-side rendering with reusable components

## Pages

1. **Home Page** (`/`): Welcome page with hero section and feature highlights
2. **Our Services** (`/services`): Detailed service offerings with descriptions
3. **Contact Us** (`/contact`): Contact information and contact form

## Installation

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the server:
   ```bash
   npm start
   ```
   
   Or for development with auto-restart:
   ```bash
   npm run dev
   ```

3. Open your browser and visit: `http://localhost:3000`

## Working Hours

The application is only accessible during:
- **Days**: Monday to Friday
- **Hours**: 9:00 AM to 5:00 PM

Outside these hours, visitors will see a "Service Unavailable" page with business hours information.

## Project Structure

```
├── server.js              # Main Express server
├── package.json           # Dependencies and scripts
├── views/                 # EJS templates
│   ├── partials/         # Reusable template parts
│   ├── home.ejs          # Home page
│   ├── services.ejs      # Services page
│   ├── contact.ejs       # Contact page
│   └── closed.ejs        # Closed hours page
└── public/               # Static files
    └── css/
        └── styles.css    # Main stylesheet
```

## Technologies Used

- **Node.js**: Runtime environment
- **Express.js**: Web framework
- **EJS**: Template engine
- **CSS3**: Styling with modern features
- **Responsive Design**: Mobile-friendly layout