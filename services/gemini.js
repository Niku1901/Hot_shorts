const axios = require('axios');
require('dotenv').config();

async function generateEditorialCard(summary) {
  const prompt = `
Create a stylized editorial image card based on the following article:

**ARTICLE INPUT:**  
${summary}

---

🎨 Visual Concept:
Design a cartoon-style editorial card with the following elements:

1. Headline (Top Center):  
Generate a punchy, three-word headline that hooks attention and reflects the article’s theme. Use bold serif typography.

2. Backdrop:  
Use a clean, off-white textured “newsprint” background with faint column lines and subtle ink smudges to evoke a newspaper editorial page.

3. Characters (Centerpiece):  
Create fresh, exaggerated cartoon caricatures of the key figures mentioned in the article.  
Style: Bold outlines, expressive faces, playful exaggeration.

4. Action Highlights (Mid-Lower Section):  
Include 2–3 visual bullet points showing dramatic or symbolic actions from the article.  
Use emojis to enhance clarity and tone.

5. Summary (Below Headline):  
Write a one-sentence summary in editorial tone — playful yet informative.

6. Social Icons (Bottom-Right Corner):  
Vertically stack high-contrast icons for ❤️ Like, ⬇️ Download, 💬 WhatsApp, 📸 Instagram.

---

🧭 Tone & Style:  
Editorial cartoon meets viral content.  
Playful, dramatic, and visually punchy.  
Suitable for Gen Z news cards and Sunday op-ed vibes.

---

🧩 Output Format:  
Respond only with a JSON block inside triple backticks.  
Do not include any explanation or markdown outside the JSON.  
Use the following keys:

- "image_description": A detailed prompt for an AI image generator.
- "visual_elements": An array of key visual components.
- "tone_and_style": A short description of the overall tone and aesthetic.
`;

  try {
    const response = await axios.post(
      'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent',
      {
        contents: [{ parts: [{ text: prompt }] }]
      },
      {
        headers: {
          'Content-Type': 'application/json',
          'X-goog-api-key': process.env.GEMINI_API_KEY
        }
      }
    );

    const text = response.data.candidates?.[0]?.content?.parts?.[0]?.text || '';
    console.log("✅ Gemini response:", text);
    return text;
  } catch (error) {
    console.error("❌ Gemini API error:", error.response?.data || error.message);
    return "⚠️ Failed to generate editorial card. Please check your API key or try again later.";
  }
}

module.exports = { generateEditorialCard };
