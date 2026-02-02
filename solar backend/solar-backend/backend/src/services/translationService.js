const axios = require('axios');

// Language mapping to HuggingFace models
const MODEL_MAPPING = {
  // Indonesian ↔ Sundanese
  'id-su': 'Helsinki-NLP/opus-mt-id-su',
  'su-id': 'Helsinki-NLP/opus-mt-su-id',
  // Indonesian ↔ Javanese
  'id-jv': 'Helsinki-NLP/opus-mt-id-jv',
  'jv-id': 'Helsinki-NLP/opus-mt-jv-id'
};

/**
 * Translate text using HuggingFace Inference API
 * This function can be easily replaced with Google Translate or other services
 * by modifying only this function
 */
const translateWithHuggingFace = async (text, fromLang, toLang) => {
  try {
    // Create language pair key
    const langPair = `${fromLang}-${toLang}`;
    
    // Check if we support this language pair
    if (!MODEL_MAPPING[langPair]) {
      // Return original text if language pair is unsupported
      console.log(`Unsupported language pair: ${langPair}. Returning original text.`);
      return text;
    }
    
    // Get the model name for this language pair
    const modelName = MODEL_MAPPING[langPair];
    
    // Call HuggingFace Inference API
    const response = await axios.post(
      `https://api-inference.huggingface.co/models/${modelName}`,
      { inputs: text },
      {
        headers: {
          'Content-Type': 'application/json'
        },
        timeout: 30000 // 30 second timeout
      }
    );
    
    // Extract translation from response
    if (response.data && Array.isArray(response.data) && response.data.length > 0) {
      const result = response.data[0];
      if (result.translation_text) {
        return result.translation_text;
      }
    }
    
    // Fallback to original text if translation failed
    console.warn(`Translation failed for "${text}". Returning original text.`);
    return text;
  } catch (error) {
    // Log error but don't crash - return original text
    console.error(`Translation error: ${error.message}`);
    return text;
  }
};

module.exports = {
  translateWithHuggingFace
};