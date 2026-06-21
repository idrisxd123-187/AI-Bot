// bot.js - ملف البوت الرئيسي

class AIBot {
    constructor() {
        this.name = "AI Bot";
        this.active = true;
        this.init();
    }

    init() {
        console.log("🤖 تم تشغيل AI Bot");
        this.createBotUI();
        this.setupListeners();
    }

    createBotUI() {
        const botContainer = document.createElement("div");
        botContainer.id = "ai-bot-container";
        botContainer.style.cssText = `
            position: fixed;
            bottom: 20px;
            right: 20px;
            width: 350px;
            height: 450px;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            border-radius: 15px;
            box-shadow: 0 5px 40px rgba(0,0,0,0.3);
            display: flex;
            flex-direction: column;
            font-family: Arial, sans-serif;
            z-index: 9999;
        `;

        botContainer.innerHTML = `
            <div style="background: rgba(0,0,0,0.2); padding: 15px; border-radius: 15px 15px 0 0; color: white; font-weight: bold;">
                🤖 AI Bot Assistant
            </div>
            <div id="bot-messages" style="flex: 1; overflow-y: auto; padding: 15px; background: white; color: #333;">
                <div style="color: #999; text-align: center; margin-top: 20px;">
                    مرحباً! كيف يمكنني مساعدتك؟
                </div>
            </div>
            <div style="padding: 10px; background: rgba(0,0,0,0.1); display: flex; gap: 5px;">
                <input id="bot-input" type="text" placeholder="اكتب رسالتك..." 
                    style="flex: 1; padding: 10px; border: none; border-radius: 5px; outline: none;">
                <button id="bot-send" style="padding: 10px 15px; background: #667eea; color: white; border: none; border-radius: 5px; cursor: pointer; font-weight: bold;">
                    إرسال
                </button>
            </div>
        `;

        document.body.appendChild(botContainer);
    }

    setupListeners() {
        const sendBtn = document.getElementById("bot-send");
        const input = document.getElementById("bot-input");

        sendBtn.addEventListener("click", () => this.sendMessage());
        input.addEventListener("keypress", (e) => {
            if (e.key === "Enter") this.sendMessage();
        });
    }

    sendMessage() {
        const input = document.getElementById("bot-input");
        const messagesDiv = document.getElementById("bot-messages");
        const message = input.value.trim();

        if (!message) return;

        // رسالة المستخدم
        const userMsg = document.createElement("div");
        userMsg.style.cssText = "margin: 10px 0; text-align: right; color: #667eea; font-weight: bold;";
        userMsg.textContent = "أنت: " + message;
        messagesDiv.appendChild(userMsg);

        // رد البوت
        setTimeout(() => {
            const botMsg = document.createElement("div");
            botMsg.style.cssText = "margin: 10px 0; text-align: left; color: #764ba2; font-weight: bold;";
            botMsg.textContent = "🤖 البوت: " + this.generateResponse(message);
            messagesDiv.appendChild(botMsg);
            messagesDiv.scrollTop = messagesDiv.scrollHeight;
        }, 500);

        input.value = "";
    }

    generateResponse(message) {
        const responses = {
            "مرحبا": "👋 مرحباً بك! كيف حالك؟",
            "كيفك": "😊 تمام التمام، شكراً للسؤال!",
            "ساعدني": "✋ بكل سعادة! في ماذا تحتاج؟",
            "وداعا": "👋 وداعاً! رائق قضاء الوقت معك",
        };

        for (let key in responses) {
            if (message.includes(key)) return responses[key];
        }

        return "🤔 معذرة، لم أفهم السؤال. حاول مرة أخرى!";
    }
}

// تشغيل البوت
const bot = new AIBot();
