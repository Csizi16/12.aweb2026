const messageBox = document.querySelector('#messageBox');
const messageButton = document.querySelector('#messageButton');

let messages = [];

window.addEventListener('DOMContentLoaded', uzikBetoltese);
messageButton.addEventListener('click', ujUzenet);

function ujUzenet() {
    if (messages.length === 0) return;
    const veletlen = Math.floor(Math.random() * messages.length);
    messageBox.textContent = messages[veletlen];
}

async function uzikBetoltese() {
    try {
        const res = await fetch('./uzik.csv');
        if (!res.ok) {
            throw new Error(`HTTP hiba! Státusz: ${res.status}`);
        }
        const text = await res.text();
        messages = text
            .split('\n')
            .map(sor => sor.trim())
            .filter(sor => sor.length > 0);
    } catch (error) {
        console.error('Hiba az üzenetek betöltésekor:', error);
        messageBox.textContent = 'Nem sikerült betölteni az üzeneteket!';
    }
}
