const Tesseract = require('tesseract.js');
const fs = require('fs');

/**
 * Extract text from image using OCR (Tesseract.js)
 */
const extractImageText = async (filePath) => {
  try {
    const result = await Tesseract.recognize(filePath, 'eng', {
      logger: m => console.log('OCR Progress:', m.progress)
    });

    return result.data.text;
  } catch (error) {
    throw new Error(`Image OCR error: ${error.message}`);
  }
};

module.exports = {
  extractImageText
};
