const chatBox = document.getElementById('chat-box');
const userInput = document.getElementById('user-input');
const sendBtn = document.getElementById('send-btn');
const apiKeyModal = document.getElementById('api-key-modal');
const apiKeyInput = document.getElementById('api-key-input');
const saveApiKeyBtn = document.getElementById('save-api-key-btn');
const chatContainer = document.getElementById('chat-container');

let API_KEY = '';

saveApiKeyBtn.addEventListener('click', () => {
    const key = apiKeyInput.value.trim();
    if (key) {
        API_KEY = key;
        apiKeyModal.classList.add('hidden');
        chatContainer.classList.remove('hidden');
        userInput.disabled = false;
        sendBtn.disabled = false;
    } else {
        alert('Por favor, insira uma chave de API válida.');
    }
});

sendBtn.addEventListener('click', sendMessage);
userInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        sendMessage();
    }
});

function sendMessage() {
    const userMessage = userInput.value.trim();
    if (userMessage === '') return;

    appendMessage('user', userMessage);
    userInput.value = '';

    getGeminiResponse(userMessage);
}

function appendMessage(sender, message) {
    const messageElement = document.createElement('div');
    messageElement.classList.add('message', `${sender}-message`);
    messageElement.innerText = message;
    chatBox.appendChild(messageElement);
    chatBox.scrollTop = chatBox.scrollHeight;
}

async function getGeminiResponse(userMessage) {
    appendMessage('bot', 'Digitando...');
    try {
        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${API_KEY}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                "contents": [{
                    "parts": [{
                        "text": `Você é uma médica virtual. Responda à seguinte pergunta do usuário de forma informativa e cuidadosa, mas sempre lembre ao usuário de consultar um profissional de saúde real para conselhos médicos. Pergunta: "${userMessage}"`
                    }]
                }]
            })
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.error.message || 'A resposta da rede não foi boa.');
        }

        const data = await response.json();
        const botMessage = data.candidates[0].content.parts[0].text;

        const typingMessage = chatBox.querySelector('.bot-message:last-child');
        chatBox.removeChild(typingMessage);

        appendMessage('bot', botMessage);

    } catch (error) {
        console.error('Erro ao buscar resposta do Gemini:', error);
        const typingMessage = chatBox.querySelector('.bot-message:last-child');
        chatBox.removeChild(typingMessage);
        appendMessage('bot', `Desculpe, ocorreu um erro: ${error.message}. Verifique sua chave de API e a consulta.`);
    }
}
