const express = require('express');
const cors = require('cors');
require('dotenv').config();
console.log("✅ Loaded .env:", process.env.GEMINI_API_KEY ? "Key found" : "Missing key");
const app = express();
app.use(cors());
app.use(express.json());

const generateRoute = require('./routes/generate');
app.use('/api', generateRoute);

const PORT = process.env.PORT || 5000;
try {
  app.listen(PORT, () => {
    console.log(`Hot_Shorts backend running on port ${PORT}`);
  });
} catch (err) {
  console.error("❌ Server failed to start:", err);
}