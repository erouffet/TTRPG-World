// Importing modules
const express = require('express');
const nunjucks = require('nunjucks');
const path = require('node:path');

const app = express();

nunjucks.configure(path.join(__dirname, 'views'), {
    autoescape: true,
    express: app
});

app.get('/', (req, res) => {
  res.render('pages/homepage.njk');
});

// Server setup
app.listen(8000, () => {
    console.log("server running on http://localhost:8000/")
})
