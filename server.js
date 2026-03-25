const express = require('express');

const app = express();
const port = 8000;

// Test route 1
app.get('/', (req, res) => {
    res.send('Welcome to the Express server!');
});

// Test route 2
app.get('/about', (req, res) => {
    res.send('This is the about page.');
});

// Test route 3
app.get('/contact', (req, res) => {
    res.send('This is the contact page.');
});

// Start the server
app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});