// Importing modules
const express = require('express');
const nunjucks = require('nunjucks');

const app = express();

// Import nunjucks 
nunjucks.configure('views/pages', {
    autoescape: true,
    express: app
});

app.get('/', (req, res) => {
  res.render('homepage.njk');
});

// Server setup
app.listen(3000, () => {
    console.log("server running on http://localhost:3000/")
})
