
const chatForm = document.getElementById("chatForm");
const userInput = document.getElementById("userInput");
const chatMessages = document.getElementById("chatMessages");
const newChatBtn = document.getElementById("newChatBtn");
const clearChatBtn = document.getElementById("clearChatBtn");
const chatHistoryList = document.getElementById("chatHistoryList");

const STORAGE_KEY = "aiHubMultipleChats";

let chats = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
let activeChatId = null;

function saveChats() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(chats));
}

function createNewChat() {
    const chat = {
        id: Date.now().toString(),
        title: "New Chat",
        messages: [
            {
                text: "Hello! Welcome to AI Intelligence Hub. How can I help you?",
                type: "ai-message"
            }
        ]
    };

    chats.unshift(chat);
    activeChatId = chat.id;
    saveChats();
    renderChat();
}

function renderChat() {
    const chat = chats.find(c => c.id === activeChatId);
    chatMessages.innerHTML = "";

    if (chat) {
        chat.messages.forEach(msg => {
            addMessage(msg.text, msg.type);
        });
    }

    renderHistory();
}

function renderHistory() {
    chatHistoryList.innerHTML = "";

    chats.forEach(chat => {
        const button = document.createElement("button");
        button.textContent = chat.title;
        button.classList.add("history-item");

        if (chat.id === activeChatId) {
            button.classList.add("active");
        }

        button.addEventListener("click", () => {
            activeChatId = chat.id;
            renderChat();
        });

        chatHistoryList.appendChild(button);
    });
}

function addMessage(text, type) {
    const element = document.createElement("div");
    element.classList.add("message", type);
    element.textContent = text;
    chatMessages.appendChild(element);
    chatMessages.scrollTop = chatMessages.scrollHeight;
    return element;
}

function saveMessage(text, type) {
    const chat = chats.find(c => c.id === activeChatId);
    if (!chat) return;

    chat.messages.push({ text, type });

    if (type === "user-message" && chat.title === "New Chat") {
        chat.title = text.slice(0, 25);
    }

    saveChats();
    renderHistory();
}

function openOrCreateChat() {
    if (chats.length === 0) {
        createNewChat();
    } else {
        activeChatId = chats[0].id;
        renderChat();
    }
}

newChatBtn.addEventListener("click", createNewChat);

clearChatBtn.addEventListener("click", () => {
    const chat = chats.find(c => c.id === activeChatId);
    if (!chat) return;

    chat.messages = [];
    saveChats();
    renderChat();
});

chatForm.addEventListener("submit", async event => {
    event.preventDefault();

    const message = userInput.value.trim();
    if (!message) return;

    if (!activeChatId) createNewChat();

    addMessage(message, "user-message");
    saveMessage(message, "user-message");
    userInput.value = "";

    const loading = addMessage("Gemma is thinking...", "ai-message");
loading.classList.add("typing-indicator");

    try {
        const response = await fetch("http://localhost:3000/api/chat", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ message })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "AI connection failed");
        }

        loading.textContent = data.reply;
        saveMessage(data.reply, "ai-message");

    } catch (error) {
        loading.textContent = "AI connection failed. Please check your backend.";
        saveMessage(loading.textContent, "ai-message");
        console.error(error);
    }

    chatMessages.scrollTop = chatMessages.scrollHeight;
});

openOrCreateChat();
