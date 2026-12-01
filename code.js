
const codeGenerateBtn = document.getElementById("codeGenerateBtn");
const copyCodeBtn = document.getElementById("copyCodeBtn");

const codeAction = document.getElementById("codeAction");
const programmingLanguage = document.getElementById("programmingLanguage");
const codePrompt = document.getElementById("codePrompt");
const codeOutput = document.getElementById("codeOutput");

codeGenerateBtn.addEventListener("click", async () => {

    const prompt = codePrompt.value.trim();

    if (!prompt) {
        codeOutput.textContent = "Please describe your coding task or paste your code first.";
        return;
    }

    codeGenerateBtn.disabled = true;
    codeGenerateBtn.textContent = "Working...";
    codeOutput.textContent = "Gemma AI is analyzing your request...";

    try {
        const message = `Act as an expert programming assistant.

Task: ${codeAction.value}
Programming Language: ${programmingLanguage.value}

User Request or Code:
${prompt}

Give an accurate, beginner-friendly answer.
When generating or correcting code, provide the complete code in a code block.
Explain important changes briefly.`;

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

        codeOutput.textContent = data.reply;

    } catch (error) {
        codeOutput.textContent = "AI connection failed. Please check your backend and Ollama.";
        console.error(error);
    }

    codeGenerateBtn.disabled = false;
    codeGenerateBtn.textContent = "Run AI Assistant ↗";
});

copyCodeBtn.addEventListener("click", async () => {

    const content = codeOutput.textContent;

    try {
        await navigator.clipboard.writeText(content);
        copyCodeBtn.textContent = "Copied!";

        setTimeout(() => {
            copyCodeBtn.textContent = "Copy Code";
        }, 1500);

    } catch (error) {
        copyCodeBtn.textContent = "Copy failed";
    }
});
