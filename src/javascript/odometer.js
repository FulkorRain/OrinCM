const ROLL_MS = 1600;
const STAGGER_MS = 160;
const DIGITS = '0123456789';

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

function build(element) {
    const value = element.dataset.odometer;
    const strips = [];

    element.textContent = '';
    element.classList.add('odometer');
    element.setAttribute('role', 'img');
    element.setAttribute('aria-label', `Visitor count ${value}`);

    Array.from(value).forEach(character => {
        if (!DIGITS.includes(character)) {
            const separator = document.createElement('span');
            separator.className = 'odometer__separator';
            separator.setAttribute('aria-hidden', 'true');
            separator.textContent = character;
            element.appendChild(separator);
            return;
        }

        const cell = document.createElement('span');
        cell.className = 'odometer__digit';
        cell.setAttribute('aria-hidden', 'true');

        const strip = document.createElement('span');
        strip.className = 'odometer__strip';
        Array.from(DIGITS).forEach(digit => {
            const face = document.createElement('span');
            face.textContent = digit;
            strip.appendChild(face);
        });

        cell.appendChild(strip);
        element.appendChild(cell);
        strips.push({ strip, digit: Number(character) });
    });

    return strips;
}

function roll(strips) {
    strips.forEach(({ strip, digit }, index) => {
        if (!reducedMotion.matches) {
            strip.style.transition = `transform ${ROLL_MS + index * STAGGER_MS}ms cubic-bezier(0.2, 0.8, 0.2, 1)`;
        }
        strip.style.transform = `translateY(-${digit * 10}%)`;
    });
}

document.querySelectorAll('[data-odometer]').forEach(element => {
    const strips = build(element);
    if (reducedMotion.matches) {
        roll(strips);
        return;
    }
    requestAnimationFrame(() => requestAnimationFrame(() => roll(strips)));
});
