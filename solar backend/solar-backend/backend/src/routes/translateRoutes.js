const express = require('express');
const { translateText } = require('../controllers/translateController');

const router = express.Router();

// POST /api/translate - Translate text between languages
router.post('/translate', translateText);

module.exports = router;