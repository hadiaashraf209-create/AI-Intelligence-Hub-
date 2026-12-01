require("dotenv").config();

const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("AI Intelligence Hub Backend is Running!");
});

app.post("/api/chat", async (req, res) => {
    try {
        const { message } = req.body;

        const response = await fetch("http://localhost:11434/api/chat", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                model: "gemma3:4b",
                messages: [
                    { role: "user", content: message }
                ],
                stream: false
            })
        });

        const data = await response.json();

if (!response.ok) {
    console.log("Ollama Error:", data);
    return res.status(500).json({
        error: data.error || "Ollama request failed"
    });
}

if (!data.message || !data.message.content) {
    console.log("Unexpected Ollama Response:", data);
    return res.status(500).json({
        error: "Gemma returned an unexpected response"
    });
}

res.json({
    reply: data.message.content
});

    } catch (error) {
        console.error("AI Error:", error);
        res.status(500).json({
            error: "AI connection failed. Check Ollama."
        });
    }
});


app.post("/api/generate-image", async (req, res) => {
    try {
        const { prompt } = req.body;

        if (!prompt || !prompt.trim()) {
            return res.status(400).json({
                error: "Please enter an image prompt."
            });
        }

        const apiKey = process.env.POLLINATIONS_API_KEY;

        if (!apiKey) {
            return res.status(500).json({
                error: "Pollinations API key is missing in backend/.env"
            });
        }

        const response = await fetch(
            "https://gen.pollinations.ai/v1/images/generations",
            {
                method: "POST",
                headers: {
                    "Authorization": `Bearer ${apiKey}`,
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    model: "black-forest-labs/flux.1-schnell",
                    prompt: prompt,
                    n: 1,
                    response_format: "url"
                })
            }
        );

        const data = await response.json();

        if (!response.ok) {
            console.error("Pollinations Error:", data);

            return res.status(response.status).json({
                error: data.error?.message || data.error || "Image generation failed."
            });
        }

        const imageUrl = data.data?.[0]?.url;

        if (!imageUrl) {
            console.error("Unexpected Image Response:", data);

            return res.status(500).json({
                error: "No image URL returned by Pollinations."
            });
        }

        res.json({ imageUrl });

    } catch (error) {
        console.error("Image Error:", error);

        res.status(500).json({
            error: error.message || "Image generation connection failed."
        });
    }
});

app.listen(3000, () => {
    console.log("AI Backend running at http://localhost:3000");
});