
const researchBtn = document.getElementById("researchBtn");
const copyResearchBtn = document.getElementById("copyResearchBtn");

researchBtn.addEventListener("click", async () => {

    const topic = document.getElementById("researchPrompt").value.trim();
    const researchType = document.getElementById("researchType").value;
    const output = document.getElementById("researchOutput");

    if (!topic) {
        output.textContent = "Please enter a research topic first.";
        return;
    }

    output.textContent = "Gemma is researching...";
    copyResearchBtn.disabled = true;

    try {
        const response = await fetch("http://localhost:3000/api/chat", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                message: `Act as a professional research assistant.
Task: ${researchType}
Topic: ${topic}

Provide:
1. Introduction
2. Detailed explanation
3. Important findings
4. Key points
5. Conclusion

Use clear headings and beginner-friendly language.
Do not invent facts or sources.`
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Research failed");
        }

        output.textContent = data.reply;
        copyResearchBtn.disabled = false;

    } catch (error) {
        output.textContent = "Research failed. Please check backend and Ollama.";
        console.error(error);
    }
});

copyResearchBtn.addEventListener("click", async () => {
    const output = document.getElementById("researchOutput");

    try {
        await navigator.clipboard.writeText(output.textContent);
        copyResearchBtn.textContent = "Copied!";
    } catch (error) {
        alert("Unable to copy research.");
    }
});
