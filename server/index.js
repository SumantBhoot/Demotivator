const path = require("path");

const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
require("dotenv").config();
const { GoogleGenerativeAI } = require("@google/generative-ai");

const app = express();
const PORT = process.env.PORT || 5000;

// Initialize Gemini
// CAUTION: Ensure GEMINI_API_KEY is set in .env
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const modelNames = ["gemini-3-flash-preview", "gemini-2.5-flash", "gemini-2.5-flash-lite"];

const generateWithRetry = async (prompt) => {
  for (const modelName of modelNames) {
    try {
      const model = genAI.getGenerativeModel({ model: modelName });
      const result = await model.generateContent(prompt);
      const response = await result.response;
      return response.text();
    } catch (error) {
      console.warn(`Model ${modelName} failed, trying next...`);
      // Continue to next model
    }
  }
  throw new Error("All models failed");
};

app.use(cors());
app.use(bodyParser.json());

// Serve Static Frontend Files
app.use(express.static(path.join(__dirname, "dist")));

// API Endpoint to receive feeling
app.post("/api/feelings", async (req, res) => {
  const { feeling } = req.body;
  console.log(`User feeling: ${feeling}`);

  try {
    // const prompt = `User feeling: "${feeling}"

    // Act as a cynical, witty demotivational coach.
    // For every feeling or situation I share, respond with a single-line quote.
    // The format must be: [Theme Word]: [Cynical one-liner quote].
    // Avoid being genuinely helpful or uplifting; instead, use dark humor and realistic pessimism.
    // Examples:
    // - "Hope: is the leading cause of failure."
    // - "Ambition: The journey of a thousand miles sometimes ends very, very badly."
    // - "Motivation: If a pretty poster and a cute saying are all it takes to motivate you, you probably have a very easy job. The kind robots will be doing soon."`;

    const prompt = `User feeling: "${feeling}"
        Act as a dark humour, demotivational, pessimistic comedian.
        For every feeling or situation I share, respond with only 1 single-line quote.
        The format must be: [Theme Word]: [Roasting one-liner quote].
        Avoid being genuinely helpful or uplifting. Instead use dark roasting quotes.
        Keep quote word count 6-15.
        Examples:
        - "Hope: is the leading cause of failure."
        - "Effort: Trying is the first step towards failure."
        - "Ambition: The journey of a thousand miles sometimes ends very, very badly."
        - "Motivation: If a pretty poster and a cute saying are all it takes to motivate you, you probably have a very easy job. The kind robots will be doing soon."
        - "Conformity: It's the one who is different that gets left out in the cold."
        - "Stress: Worrying about everything is better than doing nothing about anything."
        - "Never Give Up: Never Stop trying to exceed your limits. We need entertainment."`;

    // Try generating content with retry logic
    const text = await generateWithRetry(prompt);

    // Remove quotes if present
    // let cleanText = text.replace(/^"|"$/g, '').trim();
    const cleanText = text.replace(/[^a-zA-Z0-9 :,.!?'-]/g, "").trim();
    res.json({ message: cleanText });
  } catch (error) {
    console.error("Error generating content:", error);
    // Fallback responses if API fails
    const fallbacks = [
      "Error: Even the AI is too depressed to answer.",
      "Silence: The void is silent today.",
      "Failure: Connection failed, much like your ambitions.",
    ];
    // Return 200 even on error to show the message easily on frontend, or use 500 and handle it.
    // The frontend looks like it handles errors generally, but maybe sticking to 200 with a fallback message is safer for "demotivation" logic.
    res
      .status(200)
      .json({
        message: fallbacks[Math.floor(Math.random() * fallbacks.length)],
      });
  }
});

// Handle React Routing (catch-all)
app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "dist", "index.html"));
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
