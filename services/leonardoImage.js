const fs = require('fs');
const path = require('path');
const axios = require('axios');

const LEONARDO_API_KEY = process.env.LEONARDO_API_KEY;
const PUBLIC_DIR = path.join(__dirname, '..', 'public');

// Ensure public folder exists
if (!fs.existsSync(PUBLIC_DIR)) fs.mkdirSync(PUBLIC_DIR);

/**
 * Generate image using Leonardo AI
 * @param {string} prompt - Image description
 * @param {string} filename - Output filename (e.g. image_123.webp)
 * @returns {string} - Public URL path to saved image
 */
exports.generateImageFromPrompt = async (prompt, filename) => {
  try {
    const response = await axios.post(
      'https://cloud.leonardo.ai/api/rest/v1/generate',
      {
        prompt,
        width: 512,
        height: 512,
        num_images: 1,
        format: 'webp',
        model: 'photoreal-v1' // You can change this to 'alchemy-v2', 'anime-v1', etc.
      },
      {
        headers: {
          Authorization: `Bearer ${LEONARDO_API_KEY}`,
          'Content-Type': 'application/json'
        },
        responseType: 'json'
      }
    );

    const imageUrl = response.data?.images?.[0]?.url;
    if (!imageUrl) throw new Error('No image URL returned');

    // Download image from Leonardo's CDN
    const imageResponse = await axios.get(imageUrl, {
      responseType: 'arraybuffer'
    });

    const imagePath = path.join(PUBLIC_DIR, filename);
    fs.writeFileSync(imagePath, Buffer.from(imageResponse.data));

    console.log(`✅ Leonardo image saved: ${filename}`);
    return `/public/${filename}`;
  } catch (err) {
    console.error('❌ Leonardo AI error:', err.message);
    throw err;
  }
};