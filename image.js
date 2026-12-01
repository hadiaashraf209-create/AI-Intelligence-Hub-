
const generateImageBtn = document.getElementById("generateImageBtn");
const imageOutput = document.getElementById("imageOutput");

generateImageBtn.addEventListener("click", async () => {

    const prompt = document.getElementById("imagePrompt").value.trim();
    const style = document.getElementById("imageStyle").value;

    if (!prompt) {
        imageOutput.textContent = "Please enter an image description first.";
        return;
    }

    generateImageBtn.disabled = true;
    generateImageBtn.textContent = "Generating Image...";
    imageOutput.textContent = "AI is creating your image. Please wait...";

    try {
        const response = await fetch("http://localhost:3000/api/generate-image", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                prompt: `${prompt}. Artistic style: ${style}`
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Image generation failed.");
        }

        if (!data.imageUrl) {
            throw new Error("No image was returned.");
        }

        imageOutput.innerHTML = "";

        const img = document.createElement("img");
        img.src = data.imageUrl;
        img.alt = prompt;
        img.style.maxWidth = "100%";
        img.style.borderRadius = "12px";
        img.style.marginTop = "15px";

        imageOutput.appendChild(img);

const downloadBtn = document.createElement("button");

downloadBtn.textContent = "Download Image";
downloadBtn.style.display = "block";
downloadBtn.style.marginTop = "15px";

downloadBtn.addEventListener("click", async () => {
    try {
        const imageResponse = await fetch(data.imageUrl);

        if (!imageResponse.ok) {
            throw new Error("Download failed");
        }

        const blob = await imageResponse.blob();
        const imageUrl = URL.createObjectURL(blob);

        const link = document.createElement("a");
        link.href = imageUrl;
        link.download = "AI-Generated-Image.png";
        link.click();

        URL.revokeObjectURL(imageUrl);

    } catch (error) {
        alert("Download failed. Please try again.");
        console.error(error);
    }
});

imageOutput.appendChild(downloadBtn);

    } catch (error) {
        imageOutput.textContent = error.message;
        console.error("Image Error:", error);

    } finally {
        generateImageBtn.disabled = false;
        generateImageBtn.textContent = "Generate Image";
    }
});
