const GLYPHS = '#%§¥░▒▓@&?*!|/\\~^<>=+';
const TICK_MS = 90;
const WORD_COUNTS = [5, 7, 4, 6];

const button = document.querySelector('.guestbook-btn');
const page = document.getElementById('guestbook-content');
const text = page.querySelector('.guestbook-text');

function randomWord() {
    const length = 2 + Math.floor(Math.random() * 7);
    return Array.from({ length }, () => GLYPHS[Math.floor(Math.random() * GLYPHS.length)]).join('');
}

function scramble() {
    if (page.style.display === 'none') return;
    text.textContent = WORD_COUNTS
        .map(count => Array.from({ length: count }, randomWord).join(' '))
        .join('\n');
}

function open() {
    document.querySelectorAll('.content-page').forEach(other => {
        other.style.display = 'none';
    });
    page.style.display = 'block';
    scramble();
}

button.addEventListener('click', open);
button.addEventListener('keydown', event => {
    if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        open();
    }
});

setInterval(scramble, TICK_MS);
