const { translateWithHuggingFace } = require('../services/translationService');

// @desc    Translate text between languages
// @route   POST /api/translate
// @access  Public
const translateText = async (req, res) => {
  try {
    const { text, from, to } = req.body;

    // Validate input
    if (!text || !from || !to) {
      return res.status(400).json({ 
        message: 'Text, from language, and to language are required' 
      });
    }

    // Perform translation
    const translation = await translateWithHuggingFace(text, from, to);

    res.json({ translation });
  } catch (error) {
    console.error('Translation error:', error);
    res.status(500).json({ 
      message: 'Server error during translation',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};

module.exports = {
  translateText
};