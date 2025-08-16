let prompt = document.querySelector(".prompt");
let container = document.querySelector(".container");
let chatContainer = document.querySelector(".chat-container");
let btn = document.querySelector(".btn");
let userMessage = null;

const Api_url = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash-latest:generateContent?key=AIzaSyBL8RqGesT7jg-x8fWP4znFu3KR40c5ljk';

function createChatBox(html, className) {
    const div = document.createElement("div");
    div.classList.add(className);
    div.innerHTML = html;
    return div;
}

async function generateApiResponse(aiChatBox) {
    const textElement = aiChatBox.querySelector(".text");
    try {
        const response = await fetch(Api_url, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                contents: [{
                    "role": "user",
                    "parts": [{ text: `${userMessage}` }]
                }]
            })
        });

        if (!response.ok) {
            throw new Error('Network response was not ok');
        }

        const data = await response.json();
        const apiResponse = data?.candidates[0].content.parts[0].text.trim();
        textElement.innerText = apiResponse;
    } catch (error) {
        console.error(error);
        textElement.innerText = "Sorry, I couldn't get a response. Please try again.";
    } finally {
        aiChatBox.querySelector(".loading").style.display = "none";
    }
}

function showLoading() {
    const html = `
        <div class="img-container">
            <img src="ai.png" alt="">
        </div>
        <div class="text"></div>
        <img src="loading.gif" alt="" height="50" class="loading">
    `;
    let aiChatBox = createChatBox(html, "ai-chat-box");
    chatContainer.appendChild(aiChatBox);
    generateApiResponse(aiChatBox);
}

btn.addEventListener("click", () => {
    userMessage = prompt.value.trim(); // Trim whitespace
    if (userMessage === "") {
        container.style.display = "flex"; // Show prompt area if input is empty
    } else {
        container.style.display = "none"; // Hide prompt area if input is not empty
        const html = `
            <div class="img-container">
                <img src="user.png" alt="">
            </div>
            <div class="text"></div>
        `;
        let userChatBox = createChatBox(html, "user-chat-box");
        userChatBox.querySelector(".text").innerText = userMessage;
        chatContainer.appendChild(userChatBox);
        prompt.value = ""; // Clear input field
        showLoading(); // Show loading immediately
    }
});