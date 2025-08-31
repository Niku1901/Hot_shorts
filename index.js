const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const app = express();

// ✅ Log environment key status
console.log("🔑 GEMINI_API_KEY:", process.env.GEMINI_API_KEY ? "✅ Found" : "❌ Missing");
console.log("🔑 OPENAI_API_KEY:", process.env.OPENAI_API_KEY ? "✅ Found" : "❌ Missing");

// ✅ Middleware
app.use(cors());
app.use(express.json());

// ✅ Serve static files (e.g. card_*.txt or generated images)
app.use('/public', express.static(path.join(__dirname, 'public')));

// ✅ Routes
const generateRoute = require('./routes/generate');
app.use('/api', generateRoute);

// ✅ Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Hot_Shorts backend running on port ${PORT}`);
});
