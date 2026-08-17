const express = require('express');
const productRoutes = require('./routes/productRoutes');
const logger = require('./middlewares/logger');

const app = express();

app.use(express.json());

app.use(logger);

app.use(productRoutes);

app.get('/', (req, res) => {
  res.send('Welcome to Products API');
});

module.exports = app;