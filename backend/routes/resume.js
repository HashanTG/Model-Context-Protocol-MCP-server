import express from "express";
import axios from "axios";
import dotenv from "dotenv";

dotenv.config();
const router = express.Router();

// Gemini API key from Google AI Studio
const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

router.post("/", async (req, res) => {
  const { question, resumeText } = req.body;

  try {
    const response = await axios.post(
      "https://generativelanguage.googleapis.com/v1/models/gemini-pro:generateContent?key=" + GEMINI_API_KEY,
      {
        contents: [{ parts: [{ text: `Resume: ${resumeText}\n\nQuestion: ${question}` }] }]
      }
    );

    const answer = response.data.candidates[0].content.parts[0].text;
    res.json({ answer });
  } catch (err) {
    res.status(500).json({ error: "Error connecting to Gemini API", details: err.message });
  }
});

export default router;
