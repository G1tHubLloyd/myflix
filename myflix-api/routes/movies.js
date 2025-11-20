const express = require('express');
const router = express.Router();

// Sample data stored in a JSON file so we can run the API without a DB
const movies = require('../data/movies.json');

// GET /movies - public endpoint (no JWT middleware)
router.get('/', (req, res) => {
    res.json(movies);
});

module.exports = router;
