const GLYPHS = '0123456789#%§¥░▒▓';
const LENGTH = 7;
const TICK_MS = 120;

function scramble() {
    document.querySelectorAll('.glitch-number').forEach(element => {
        element.textContent = Array.from({ length: LENGTH },
            () => GLYPHS[Math.floor(Math.random() * GLYPHS.length)]).join('');
    });
}

setInterval(scramble, TICK_MS);
