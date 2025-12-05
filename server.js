const express = require('express');
const path = require('path');
const app = express();

// Environment Variables Configuration
// PORT: Port number provided by the PaaS environment (Render)
// If not provided (local development), defaults to 3000
const port = process.env.PORT || 3000;

// Serve static files from the 'public' directory
app.use(express.static(path.join(__dirname, 'public')));

// Fallback to index.html for any other requests (useful for SPA behavior, though strictly static here)
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
