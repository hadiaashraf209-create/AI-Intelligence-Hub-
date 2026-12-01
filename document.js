
const documentFile = document.getElementById("documentFile");
const fileInfo = document.getElementById("fileInfo");
const documentTask = document.getElementById("documentTask");
const analyzeBtn = document.getElementById("analyzeBtn");
const documentOutput = document.getElementById("documentOutput");
const copyDocumentBtn = document.getElementById("copyDocumentBtn");

let documentText = "";

async function extractDocumentText(file) {
    const extension = file.name.split(".").pop().toLowerCase();

    if (["txt", "md", "csv", "json", "html"].includes(extension)) {
        return await file.text();
    }

    if (extension === "pdf") {
        const pdf = await pdfjsLib.getDocument({
            data: await file.arrayBuffer()
        }).promise;

        let text = "";

        for (let i = 1; i <= pdf.numPages; i++) {
            const page = await pdf.getPage(i);
            const content = await page.getTextContent();

            text += content.items.map(item => item.str).join(" ") + "\n";
        }

        return text;
    }

    if (extension === "docx") {
        const result = await mammoth.extractRawText({
            arrayBuffer: await file.arrayBuffer()
        });

        return result.value;
    }

    throw new Error("Unsupported file format.");
}

documentFile.addEventListener("change", async () => {
    const file = documentFile.files[0];

    if (!file) return;

    documentText = "";
    fileInfo.textContent = "Reading document...";

    if (file.size > 5 * 1024 * 1024) {
        fileInfo.textContent = "File too large. Maximum size is 5 MB.";
        documentFile.value = "";
        return;
    }

    try {
        documentText = await extractDocumentText(file);

        if (!documentText.trim()) {
            throw new Error("No readable text found in this document.");
        }

        fileInfo.textContent = `Selected: ${file.name} ✓`;

    } catch (error) {
        documentText = "";
        fileInfo.textContent = error.message;
        console.error(error);
    }
});

analyzeBtn.addEventListener("click", async () => {

    if (!documentText.trim()) {
        documentOutput.textContent = "Please upload a readable document first.";
        return;
    }

    analyzeBtn.disabled = true;
    analyzeBtn.textContent = "Analyzing...";
    documentOutput.textContent = "Gemma AI is analyzing your document...";

    try {
        const message = `Act as an expert document analysis assistant.

Task: ${documentTask.value}

Document Content:
${documentText.slice(0, 5000)}

Give an accurate, clear and well-organized response.
Use headings and bullet points where helpful.`;

        const response = await fetch("http://localhost:3000/api/chat", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ message })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Analysis failed");
        }

        documentOutput.textContent = data.reply;

    } catch (error) {
        documentOutput.textContent = "Analysis failed. Please check backend and Ollama.";
        console.error(error);

    } finally {
        analyzeBtn.disabled = false;
        analyzeBtn.textContent = "Analyze with AI ↗";
    }
});

copyDocumentBtn.addEventListener("click", async () => {
    try {
        await navigator.clipboard.writeText(documentOutput.textContent);
        copyDocumentBtn.textContent = "Copied!";

        setTimeout(() => {
            copyDocumentBtn.textContent = "Copy Result";
        }, 1500);

    } catch (error) {
        copyDocumentBtn.textContent = "Copy failed";
    }
});
