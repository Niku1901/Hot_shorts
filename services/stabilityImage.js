const fs = require('fs');
const path = require('path');
const axios = require('axios');
const FormData = require('form-data');

const STABILITY_API_KEY = process.env.STABILITY_API_KEY;

exports.generateImageFromPrompt = async (prompt, filename) => {
  const payload = {
    prompt,
    output_format: 'webp'
  };

  const response = await axios.postForm(
    'https://api.stability.ai/v2beta/stable-image/generate/ultra',
    axios.toFormData(payload, new FormData()),
    {
      validateStatus: undefined,
      responseType: 'arraybuffer',
      headers: {
        Authorization: `Bearer ${STABILITY_API_KEY}`,
        Accept: 'image/*'
      }
    }
  );

  if (response.status === 200) {
    const imagePath = path.join(__dirname, '..', 'public', filename);
    fs.writeFileSync(imagePath, Buffer.from(response.data));
    return `/public/${filename}`;
  } else {
    throw new Error(`${response.status}: ${response.data.toString()}`);
  }
};