const path = require('path');

const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
require('dotenv').config();
const { GoogleGenerativeAI } = require('@google/generative-ai');

const app = express();
const PORT = process.env.PORT || 5000;

// Initialize Gemini
// CAUTION: Ensure GEMINI_API_KEY is set in .env
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
// Use a specific version if the alias is not found
const model = genAI.getGenerativeModel({ model: "gemini-3-flash-preview" });
// gemini-2.5-flash-lite
// gemini-3-flash-preview

app.use(cors());
app.use(bodyParser.json());

// Serve Static Frontend Files
app.use(express.static(path.join(__dirname, 'dist')));

// API Endpoint to receive feeling
app.post('/api/feelings', async (req, res) => {
    const { feeling } = req.body;
    console.log(`User feeling: ${feeling}`);
    
    try {
        const prompt = `User feeling: "${feeling}"
        
        Act as a cynical, witty demotivational coach. 
        For every feeling or situation I share, respond with a single-line quote. 
        The format must be: [Theme Word]: [Cynical one-liner quote].
        Avoid being genuinely helpful or uplifting; instead, use dark humor and realistic pessimism.
        Examples:
        - "Hope: is the leading cause of failure."
        - "Ambition: The journey of a thousand miles sometimes ends very, very badly."
        - "Motivation: If a pretty poster and a cute saying are all it takes to motivate you, you probably have a very easy job. The kind robots will be doing soon."`;

        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();
        
        // Remove quotes if present
        const cleanText = text.replace(/^"|"$/g, '').trim();

        res.json({ message: cleanText });
    } catch (error) {
        console.error("Error generating content:", error);
        // Fallback responses if API fails
        const fallbacks = [
            "Error: Even the AI is too depressed to answer.",
            "Silence: The void is silent today.",
            "Failure: Connection failed, much like your ambitions."
        ];
        // Return 200 even on error to show the message easily on frontend, or use 500 and handle it.
        // The frontend looks like it handles errors generally, but maybe sticking to 200 with a fallback message is safer for "demotivation" logic.
        res.status(200).json({ message: fallbacks[Math.floor(Math.random() * fallbacks.length)] });
    }
});

// Handle React Routing (catch-all)
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
