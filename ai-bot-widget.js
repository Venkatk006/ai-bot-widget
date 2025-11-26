 (() => {
    // ================================
    // CONFIGURATION
    // ================================
    const CONFIG = window.AI_BOT_CONFIG || {
        serverUrl: "http://localhost:3000/api/chat",
        botName: "Eva",
        accentColor: "#4A90E2",
    };

    // ================================
    // STYLES (injected)
    // ================================
    const css = `
    #eva-chat-bubble {
        position: fixed;
        bottom: 25px;
        right: 25px;
        width: 60px;
        height: 60px;
        background: ${CONFIG.accentColor};
        border-radius: 50%;
        cursor: pointer;
        box-shadow: 0 4px 10px rgba(0,0,0,0.3);
        display: flex;
        align-items: center;
        justify-content: center;
        color: white;
        font-size: 28px;
        z-index: 999999;
    }

    #eva-chat-window {
        position: fixed;
        bottom: 100px;
        right: 25px;
        width: 350px;
        height: 450px;
        background: white;
        border-radius: 15px;
        box-shadow: 0 4px 25px rgba(0,0,0,0.3);
        display: none;
        flex-direction: column;
        overflow: hidden;
        z-index: 999999;
    }

    #eva-header {
        background: ${CONFIG.accentColor};
        padding: 15px;
        color: white;
        font-size: 18px;
        font-weight: bold;
        text-align: center;
    }

    #eva-messages {
        flex: 1;
        padding: 12px;
        overflow-y: auto;
        font-family: Arial;
        background: #f7f7f7;
    }

    .eva-msg {
        margin-bottom: 12px;
        padding: 10px;
        border-radius: 10px;
        max-width: 80%;
        line-height: 1.4em;
    }

    .eva-user {
        background: #DCF8C6;
        margin-left: auto;
    }

    .eva-bot {
        background: #ffffff;
        border: 1px solid #ddd;
    }

    #eva-input-box {
        display: flex;
        border-top: 1px solid #ddd;
    }

    #eva-input {
        flex: 1;
        padding: 10px;
        border: none;
        outline: none;
    }

    #eva-send {
        width: 70px;
        background: ${CONFIG.accentColor};
        border: none;
        color: white;
        cursor: pointer;
    }`;

    const style = document.createElement("style");
    style.innerHTML = css;
    document.head.appendChild(style);

    // ================================
    // CREATE UI ELEMENTS
    // ================================
    const bubble = document.createElement("div");
    bubble.id = "eva-chat-bubble";
    bubble.innerHTML = "💬";

    const chatWindow = document.createElement("div");
    chatWindow.id = "eva-chat-window";

    chatWindow.innerHTML = `
        <div id="eva-header">${CONFIG.botName}</div>
        <div id="eva-messages"></div>
        <div id="eva-input-box">
            <input id="eva-input" type="text" placeholder="Type a message...">
            <button id="eva-send">Send</button>
        </div>
    `;

    document.body.appendChild(bubble);
    document.body.appendChild(chatWindow);

    // ================================
    // CHAT TOGGLE
    // ================================
    bubble.onclick = () => {
        chatWindow.style.display = chatWindow.style.display === "flex" ? "none" : "flex";
        chatWindow.style.flexDirection = "column";
    };

    // ================================
    // MESSAGE SEND LOGIC
    // ================================
    const messagesDiv = document.getElementById("eva-messages");
    const input = document.getElementById("eva-input");
    const sendBtn = document.getElementById("eva-send");

    function appendMessage(text, from) {
        const msg = document.createElement("div");
        msg.className = "eva-msg " + (from === "user" ? "eva-user" : "eva-bot");
        msg.textContent = text;
        messagesDiv.appendChild(msg);
        messagesDiv.scrollTop = messagesDiv.scrollHeight;
    }

    async function sendMessage() {
        const text = input.value.trim();
        if (!text) return;

        appendMessage(text, "user");
        input.value = "";

        try {
            const res = await fetch(CONFIG.serverUrl, {
                method: "POST",
                headers: {"Content-Type": "application/json"},
                body: JSON.stringify({ message: text })
            });

            const data = await res.json();
            appendMessage(data.reply || "No response", "bot");

        } catch (err) {
            appendMessage("Error connecting to server.", "bot");
        }
    }

    sendBtn.onclick = sendMessage;
    input.addEventListener("keypress", e => {
        if (e.key === "Enter") sendMessage();
    });
})();
