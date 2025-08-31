const fs = require('fs');
const path = require('path');
const { generateEditorialCard } = require('../services/gemini');
// const { generateImageFromPrompt } = require('../services/replicateImage'); // Replace if switching to HuggingFace/Stability
const { generateImageFromPrompt } = require('../services/stabilityImage');
// const { generateImageFromPrompt } = require('../services/leonardoImage');

const publicDir = path.join(__dirname, '..', 'public');
if (!fs.existsSync(publicDir)) fs.mkdirSync(publicDir);

exports.generateCard = async (req, res) => {
  try {
    const { summary } = req.body;
    if (!summary) return res.status(400).json({ error: 'Missing summary' });

    const result = await generateEditorialCard(summary);
    const filename = `card_${Date.now()}.txt`;
    fs.writeFileSync(path.join(publicDir, filename), result);

    res.json({ message: 'Card generated', file: filename, url: `/public/${filename}`, content: result });
  } catch (err) {
    console.error('❌ Gemini error:', err);
    res.status(500).json({ error: 'Failed to generate editorial card' });
  }
};

exports.generateImageFromFile = async (req, res) => {
  try {
    const { filename } = req.body;
    if (!filename) return res.status(400).json({ error: 'Missing filename' });

    const filepath = path.join(publicDir, filename);
    if (!fs.existsSync(filepath)) return res.status(404).json({ error: 'File not found' });

    const raw = fs.readFileSync(filepath, 'utf-8');
    const match = raw.match(/```json\r?\n([\s\S]*?)```/);
    if (!match) return res.status(400).json({ error: 'No JSON block found in file' });

    let parsed;
    try {
      parsed = JSON.parse(match[1].replace(/[\u0000-\u001F]+/g, ' ').trim());
    } catch (err) {
      console.error('❌ JSON parse error:', err.message);
      return res.status(400).json({ error: 'Malformed JSON in file' });
    }

    const imagePrompt = parsed.image_description;
    if (!imagePrompt) return res.status(400).json({ error: 'Missing image_description' });

    const trimmed = imagePrompt.slice(0, 1000).trim();
    const imageFilename = `image_${Date.now()}.webp`;
    const imageUrl = await generateImageFromPrompt(trimmed, imageFilename);

    res.json({
      message: 'Image generated from file',
      filename,
      prompt: trimmed,
      imageUrl
    });
  } catch (err) {
    console.error('❌ Stability AI error:', err);
    res.status(500).json({ error: 'Failed to generate image' });
  }
};

exports.listCards = (req, res) => {
  fs.readdir(publicDir, (err, files) => {
    if (err) return res.status(500).json({ error: 'Failed to read public folder' });

    const txtFiles = files.filter(file => file.endsWith('.txt'));
    res.json({ files: txtFiles });
  });
};

exports.getCard = (req, res) => {
  const filepath = path.join(publicDir, req.params.filename);
  if (!fs.existsSync(filepath)) return res.status(404).json({ error: 'File not found' });

  const content = fs.readFileSync(filepath, 'utf-8');
  res.json({ filename: req.params.filename, content });
};

exports.deleteCard = (req, res) => {
  const filepath = path.join(publicDir, req.params.filename);
  if (!fs.existsSync(filepath)) return res.status(404).json({ error: 'File not found' });

  fs.unlinkSync(filepath);
  res.json({ message: 'File deleted successfully' });
};

exports.listImages = (req, res) => {
  fs.readdir(publicDir, (err, files) => {
    if (err) return res.status(500).json({ error: 'Failed to read public folder' });

    const imageFiles = files.filter(file => file.endsWith('.webp'));
    res.json({ images: imageFiles });
  });
};