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

const FETCH_TIMEOUT_MS = 3500;
const MIN_DIGITS = 5;

function readCount(data) {
    if (typeof data === 'number') return data;
    if (typeof data === 'string' && /^\s*\d+\s*$/.test(data)) return Number(data);
    if (data && typeof data === 'object') {
        for (const key of ['count', 'visits', 'visitCount', 'total', 'value']) {
            if (Number.isFinite(Number(data[key]))) return Number(data[key]);
        }
    }
    return null;
}

async function fetchCount(url, storageKey) {
    let counted = false;
    try {
        counted = localStorage.getItem(storageKey) === '1';
    } catch (error) {
        counted = false;
    }

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);
    try {
        const response = await fetch(url, { method: counted ? 'GET' : 'POST', signal: controller.signal });
        if (!response.ok) return null;
        const text = await response.text();
        let data = text;
        try {
            data = JSON.parse(text);
        } catch (error) {
            data = text;
        }
        const count = readCount(data);
        if (count === null || count < 0) return null;
        if (!counted) {
            try {
                localStorage.setItem(storageKey, '1');
            } catch (error) {
                counted = false;
            }
        }
        return count;
    } catch (error) {
        return null;
    } finally {
        clearTimeout(timer);
    }
}

async function start(element) {
    const url = element.dataset.visitUrl;
    if (url) {
        const count = await fetchCount(url, element.dataset.visitKey || 'visit_counted');
        if (count !== null) {
            element.dataset.odometer = String(Math.floor(count)).padStart(MIN_DIGITS, '0');
        }
    }

    const strips = build(element);
    if (reducedMotion.matches) {
        roll(strips);
        return;
    }
    requestAnimationFrame(() => requestAnimationFrame(() => roll(strips)));
}

document.querySelectorAll('[data-odometer]').forEach(start);
