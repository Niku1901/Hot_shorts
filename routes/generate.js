const express = require('express');
const fs = require('fs');
const path = require('path');
const router = express.Router();
const { generateEditorialCard } = require('../services/gemini');

router.post('/generate-card', async (req, res) => {
  try {
    const { summary } = req.body;
    const result = await generateEditorialCard(summary);

    // Save to public folder
    const filename = `card_${Date.now()}.txt`;
    const filepath = path.join(__dirname, '..', 'public', filename);
    fs.writeFileSync(filepath, result);

    res.json({ message: 'Card generated', file: filename, content: result });
  } catch (err) {
    console.error("❌ Error generating card:", err);
    res.status(500).json({ error: 'Failed to generate editorial card' });
  }
});

module.exports = router;