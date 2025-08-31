const express = require('express');
const router = express.Router();
const {
  generateCard,
  generateImageFromFile,
  listCards,
  getCard,
  deleteCard,
  listImages
} = require('../controllers/generateController');

router.post('/generate-card', generateCard);
router.post('/generate-image-from-file', generateImageFromFile);
router.get('/cards', listCards);
router.get('/card/:filename', getCard);
router.delete('/card/:filename', deleteCard);
router.get('/images', listImages);


module.exports = router;