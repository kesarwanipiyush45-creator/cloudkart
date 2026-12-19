const express = require('express');
const cors = require('cors');
const db = require('./db');

const app = express()
app.use(express.json());
app.use(cors());
app.use((req, res, next) => {
    console.log('Request received:', req.method, req.url);
    next();
});
const productsRoutes = require('./products');

console.log('Products routes loaded');

app.use('/api/products', productsRoutes);
app.get('/', (req, res) => {
    res.send('Welcome to CloudKart Backend!');
});

const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});