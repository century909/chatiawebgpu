import { pipeline } from "https://cdn.jsdelivr.net/npm/@xenova/transformers@2";

let generator;
let characterName;
let characterBackground;
let selectedModel;

const models = {
    'ultra-small': 'Xenova/distilgpt2',
            'medium': 'Xenova/gpt2',
    'larger': 'Xenova/Qwen1.5-0.5B-Chat'
};

document.getElementById('start-chat').addEventListener('click', async () => {
    characterName = document.getElementById('character-name').value.trim();
    characterBackground = document.getElementById('character-background').value.trim();
    selectedModel = document.getElementById('model-select').value;

    if (!characterName || !characterBackground) {
        alert('Por favor, completa tanto el nombre como los antecedentes del personaje.');
        return;
    }

    // Hide setup, show chat
    document.querySelector('.setup-section').style.display = 'none';
    document.getElementById('chat-section').style.display = 'block';
    document.getElementById('loading-section').style.display = 'block';

    // Load model
    const modelId = models[selectedModel];
    try {
        generator = await pipeline('text-generation', modelId, {
            progress_callback: (progress) => {
                if (progress.status === 'progress') {
                    const percent = Math.round((progress.loaded / progress.total) * 100);
                    document.getElementById('progress-fill').style.width = percent + '%';
                    document.getElementById('progress-text').textContent = percent + '%';
                }
            }
        });
        document.getElementById('loading-section').style.display = 'none';
        addMessage('Sistema', '¡Modelo cargado exitosamente. Ahora puedes chatear con tu personaje!');
    } catch (error) {
        console.error('Error loading model:', error);
        document.getElementById('loading-section').style.display = 'none';
        addMessage('Sistema', 'Error al cargar el modelo. Por favor, inténtalo de nuevo.');
    }
});

document.getElementById('send-message').addEventListener('click', async () => {
    const userMessage = document.getElementById('user-message').value.trim();
    if (!userMessage) return;

    addMessage('Tú', userMessage);
    document.getElementById('user-message').value = '';

    if (!generator) {
        addMessage(characterName, 'El modelo aún no se ha cargado.');
        return;
    }

    // Create prompt
    const prompt = `Eres ${characterName}. ${characterBackground}. Responde a: ${userMessage}`;

    try {
        const output = await generator(prompt, { max_new_tokens: 100, do_sample: true, temperature: 0.7 });
        const response = output[0].generated_text.replace(prompt, '').trim();
        addMessage(characterName, response);
    } catch (error) {
        console.error('Error generating response:', error);
        addMessage(characterName, 'Lo siento, encontré un error.');
    }
});

function addMessage(sender, message) {
    const messagesDiv = document.getElementById('chat-messages');
    const messageDiv = document.createElement('div');
    messageDiv.className = 'message ' + (sender === 'Tú' ? 'user-message' : 'character-message');
    messageDiv.innerHTML = `<strong>${sender}:</strong> ${message}`;
    messagesDiv.appendChild(messageDiv);
    messagesDiv.scrollTop = messagesDiv.scrollHeight;
}
