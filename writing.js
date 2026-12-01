
const generateBtn = document.getElementById("generateBtn");
const copyBtn = document.getElementById("copyBtn");

const writingType = document.getElementById("writingType");
const writingTone = document.getElementById("writingTone");
const writingPrompt = document.getElementById("writingPrompt");
const writingOutput = document.getElementById("writingOutput");

generateBtn.addEventListener("click", async () => {

    const prompt = writingPrompt.value.trim();

    if (!prompt) {
        writingOutput.textContent = "Please enter your topic or ideas first.";
        return;
    }

    generateBtn.disabled = true;
    generateBtn.textContent = "Generating...";
    writingOutput.textContent = "Gemma AI is writing your content...";

    try {
        const message = `Act as a professional writing assistant.

Create a ${writingType.value} in a ${writingTone.value} tone.

User's instructions:
${prompt}

Write high-quality, clear and useful content.`;

        const response = await fetch("http://localhost:3000/api/chat", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ message })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "AI request failed");
        }

        writingOutput.textContent = data.reply;

    } catch (error) {
        writingOutput.textContent = "AI connection failed. Please check your backend and Ollama.";
        console.error(error);
    }

    generateBtn.disabled = false;
    generateBtn.textContent = "Generate with AI ↗";
});

copyBtn.addEventListener("click", async () => {
    const content = writingOutput.textContent;

    try {
        await navigator.clipboard.writeText(content);
        copyBtn.textContent = "Copied!";
        setTimeout(() => {
            copyBtn.textContent = "Copy Content";
        }, 1500);
    } catch (error) {
        copyBtn.textContent = "Copy failed";
    }
});

const rewriteBtn = document.getElementById("rewriteBtn");

rewriteBtn.addEventListener("click", async () => {

    const text = writingPrompt.value.trim();

    if (!text) {
        writingOutput.textContent = "Please enter some text to improve first.";
        return;
    }

    rewriteBtn.disabled = true;
    rewriteBtn.textContent = "Improving...";

    writingOutput.textContent = "Gemma AI is improving your writing...";

    try {
        const message = `Rewrite and improve the following text.
Fix grammar, spelling and sentence structure.
Keep the original meaning and make it clear.

Text:
${text}`;

        const response = await fetch("http://localhost:3000/api/chat", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ message })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "AI request failed");
        }

        writingOutput.textContent = data.reply;

    } catch (error) {
        writingOutput.textContent = "Could not improve text. Please check your AI connection.";
        console.error(error);
    }

    rewriteBtn.disabled = false;
    rewriteBtn.textContent = "Rewrite & Improve ✦";
});
