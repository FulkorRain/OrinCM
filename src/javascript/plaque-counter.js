import { stateManager } from "./managers/state-manager.js";
import { closeMobileInspect } from "./managers/mobile-inspect.js";

const ROOT_SELECTOR = '.plaque';
const COUNTER_ID = 'counter-value';
const CAPTION_ID = 'plaque-caption';
const WINDOW_SELECTOR = '.plaque__window';
const COUNTER_SELECTOR = '.counter';
const FACE_SELECTOR = '.plaque__face';
const WORD_SELECTOR = '.counter__word';
const LETTER_SELECTOR = '.counter__letter';
const MEM_SELECTOR = '.counter__letter--mem';
const TAV_SELECTOR = '.counter__letter--tav';
const GHOST_SELECTOR = '.counter__ghost';

const STORAGE_KEY = 'plaque-counter-number';

const EVICT_AT_DIGITS = 3;

const LEAD_INTACT = 'Deceased';
const LEAD_EVICTED = 'Water';
const MAX_DIGITS = 3;
const OVERFLOW_NUMBER = '999';
const CAPTION_FIT_CHARS = 32;
const CAPTION_MIN_SCALE = 0.6;

const SHUDDER_MS = 450;
const FALL_MS = 900;
const DIGITS_DELAY_MS = 650;
const CAPTION_DELAY_MS = 800;
const FLICKER_MS = 500;

const REDIRECT_URL = './final-page.html';

const STATUE_IMAGE_ID = 'statue-img';
const STATUE_GIF_URL = `${import.meta.env.BASE_URL}video/statue_melt.gif`;
const STATUE_GIF_DURATION_MS = 19250;
const STATUE_GIF_LOAD_LIMIT_MS = 10000;
const PLAQUE_ANIMATION_MS = Math.max(SHUDDER_MS + FALL_MS, DIGITS_DELAY_MS + FLICKER_MS, CAPTION_DELAY_MS + FLICKER_MS);

const ONES = [
    'zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine',
    'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen',
    'seventeen', 'eighteen', 'nineteen',
];
const TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
const SCALES = ['', 'thousand', 'million', 'billion', 'trillion'];

function threeDigitsToWords(n) {
    const parts = [];
    const hundreds = Math.floor(n / 100);
    const rest = n % 100;

    if (hundreds > 0) parts.push(ONES[hundreds] + ' hundred');

    if (rest > 0) {
        if (rest < 20) {
            parts.push(ONES[rest]);
        } else {
            const tens = TENS[Math.floor(rest / 10)];
            const ones = rest % 10;
            parts.push(ones > 0 ? tens + '-' + ONES[ones] : tens);
        }
    }
    return parts.join(' ');
}

function numberToWords(digits) {
    const clean = digits.replace(/^0+(?=\d)/, '');
    if (clean === '' || clean === '0') return ONES[0];

    const groups = [];
    for (let end = clean.length; end > 0; end -= 3) {
        groups.unshift(parseInt(clean.slice(Math.max(0, end - 3), end), 10));
    }

    const words = [];
    groups.forEach((group, i) => {
        if (group === 0) return;
        const scale = SCALES[groups.length - 1 - i];
        words.push(threeDigitsToWords(group) + (scale ? ' ' + scale : ''));
    });

    return words.join(' ');
}

function buildCaption(digits, evicted) {
    const words = numberToWords(digits);
    const years = words === 'one' ? 'year' : 'years';
    const lead = evicted ? LEAD_EVICTED : LEAD_INTACT;
    return `${lead} for ${words} ${years}`;
}

function loadSavedNumber() {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        return /^\d{1,2}$/.test(saved) ? saved : null;
    } catch (e) {
        return null;
    }
}

function saveNumber(digits) {
    try { localStorage.setItem(STORAGE_KEY, digits === '' ? '0' : digits); } catch (e) { }
}

function clearSavedNumber() {
    try { localStorage.removeItem(STORAGE_KEY); } catch (e) { }
}

function wait(milliseconds) {
    return new Promise((resolve) => setTimeout(resolve, milliseconds));
}

async function preloadStatueGif() {
    try {
        const response = await fetch(STATUE_GIF_URL);
        if (!response.ok) throw new Error(`status ${response.status}`);
        return URL.createObjectURL(await response.blob());
    } catch (error) {
        console.warn('plaque-counter: the statue GIF could not be preloaded.', error);
        return STATUE_GIF_URL;
    }
}

async function startStatueGif(statueGifReady) {
    const statueImage = document.getElementById(STATUE_IMAGE_ID);
    if (!statueImage) return false;
    const gifSource = await statueGifReady;

    const gifLoaded = new Promise((resolve) => {
        statueImage.addEventListener('load', () => resolve(true), { once: true });
        statueImage.addEventListener('error', () => resolve(false), { once: true });
    });

    statueImage.removeAttribute('srcset');
    statueImage.src = gifSource;

    return gifLoaded;
}

function startPlaque(root) {
    const windowElement = root.querySelector(WINDOW_SELECTOR);
    const counter = root.querySelector(COUNTER_SELECTOR);
    const face = root.querySelector(FACE_SELECTOR);
    const word = root.querySelector(WORD_SELECTOR);
    const mem = root.querySelector(MEM_SELECTOR);
    const tav = root.querySelector(TAV_SELECTOR);
    const caption = document.getElementById(CAPTION_ID);

    if (!windowElement || !counter || !face || !word || !mem || !tav || !caption) {
        console.warn('plaque-counter: an element is missing from the HTML, so the script did not start.');
        return;
    }

    let locked = false;
    let lockedDigits = '';
    let captionTimer = null;
    let ready = false;
    let evicted = false;

    const statueGifReady = preloadStatueGif();

    function snapshotAttributes(element) {
        const attributes = {};
        for (const a of element.attributes) attributes[a.name] = a.value;
        return attributes;
    }

    const wordAttributes = snapshotAttributes(word);
    const memAttributes = snapshotAttributes(mem);
    const tavAttributes = snapshotAttributes(tav);
    const memText = mem.textContent;
    const tavText = tav.textContent;

    function restoreAttributes(element, expected) {
        let changed = false;
        for (const a of [...element.attributes]) {
            if (!(a.name in expected)) {
                element.removeAttribute(a.name);
                changed = true;
            }
        }
        for (const [name, value] of Object.entries(expected)) {
            if (element.getAttribute(name) !== value) {
                element.setAttribute(name, value);
                changed = true;
            }
        }
        return changed;
    }

    function guardPlaque() {
        let fixed = false;

        face.querySelectorAll(WINDOW_SELECTOR).forEach((n) => {
            if (n !== windowElement) {
                n.remove();
                fixed = true;
            }
        });
        if (windowElement.parentNode !== face) {
            face.insertBefore(windowElement, caption.parentNode === face ? caption : null);
            fixed = true;
        }

        windowElement.querySelectorAll(COUNTER_SELECTOR).forEach((n) => {
            if (n !== counter) {
                n.remove();
                fixed = true;
            }
        });
        if (counter.parentNode !== windowElement) {
            windowElement.appendChild(counter);
            fixed = true;
        }

        counter.querySelectorAll(WORD_SELECTOR).forEach((n) => {
            if (n !== word) {
                n.remove();
                fixed = true;
            }
        });
        if (counter.firstElementChild !== word) {
            counter.prepend(word);
            fixed = true;
        }

        windowElement.querySelectorAll(LETTER_SELECTOR).forEach((n) => {
            if (n !== mem && n !== tav) {
                n.remove();
                fixed = true;
            }
        });
        if (word.children.length !== 2 || word.children[0] !== mem || word.children[1] !== tav) {
            word.replaceChildren(mem, tav);
            fixed = true;
        }

        if (restoreAttributes(word, wordAttributes)) fixed = true;
        if (restoreAttributes(mem, memAttributes)) fixed = true;
        if (restoreAttributes(tav, tavAttributes)) fixed = true;
        if (mem.textContent !== memText) {
            mem.textContent = memText;
            fixed = true;
        }
        if (tav.textContent !== tavText) {
            tav.textContent = tavText;
            fixed = true;
        }

        if (counter.classList.contains('is-evicted') !== evicted) {
            counter.classList.toggle('is-evicted', evicted);
            fixed = true;
        }

        if (fixed) {
            observer.takeRecords();
            faceObserver.takeRecords();
        }
    }

    function getValueElement() {
        return document.getElementById(COUNTER_ID);
    }

    function readDigits() {
        const element = getValueElement();
        const text = element ? element.textContent : '';
        const digits = text.replace(/\D/g, '');

        if (digits.length > MAX_DIGITS) {
            element.textContent = OVERFLOW_NUMBER;
            observer.takeRecords();
            return OVERFLOW_NUMBER;
        }
        return digits;
    }

    function setCaption(text) {
        if (caption.textContent !== text) caption.textContent = text;
        const scale = Math.max(CAPTION_MIN_SCALE, Math.min(1, CAPTION_FIT_CHARS / text.length));
        caption.style.setProperty('--caption-scale', scale.toFixed(3));
    }

    function stopAnimations() {
        clearTimeout(captionTimer);
        captionTimer = null;
        windowElement.getAnimations({ subtree: true }).forEach((a) => a.cancel());
        caption.getAnimations().forEach((a) => a.cancel());
        face.querySelectorAll(GHOST_SELECTOR).forEach((g) => g.remove());
    }

    function blink(pattern, onValues, offValues) {
        return pattern.map(([offset, isOn]) => ({
            offset,
            ...(isOn ? onValues : offValues),
            easing: 'steps(1, end)',
        }));
    }

    function swapCaptionLater(text, delay) {
        captionTimer = setTimeout(() => {
            setCaption(text);
            caption.animate(
                blink([[0, 0], [0.2, 1], [0.35, 0], [0.5, 1], [0.6, 0], [0.75, 1]], { opacity: 1 }, { opacity: 0 }),
                { duration: FLICKER_MS }
            );
        }, delay);
    }

    function flickerDigitsIn(delay) {
        const element = getValueElement();
        if (!element) return;
        const style = getComputedStyle(element);
        const on = { color: style.color, textShadow: style.textShadow };
        const off = { color: 'transparent', textShadow: 'none' };
        const frames = blink([[0, 0], [0.3, 1], [0.45, 0], [0.6, 1], [0.7, 0], [0.85, 1]], on, off);
        frames.push({ offset: 1, ...on });
        element.animate(frames, { duration: FLICKER_MS, delay, fill: 'backwards' });
    }

    function playKickOut(captionText) {
        counter.classList.add('is-evicted');

        const cell = mem.getBoundingClientRect().width;
        const counterBox = counter.getBoundingClientRect();
        const faceBox = face.getBoundingClientRect();

        const ghost = tav.cloneNode(true);
        ghost.classList.add('counter__ghost');
        ghost.style.left = counterBox.left - faceBox.left + 'px';
        ghost.style.top = counterBox.top - faceBox.top + 'px';
        face.appendChild(ghost);

        const total = SHUDDER_MS + FALL_MS;
        const fallStart = SHUDDER_MS / total;
        ghost.animate(
            [
                { offset: 0, transform: 'translate(0, 0) rotate(0deg)', opacity: 1 },
                { offset: fallStart * 0.15, transform: 'translate(-3px, 1px) rotate(-2deg)' },
                { offset: fallStart * 0.3, transform: 'translate(3px, -1px) rotate(2deg)' },
                { offset: fallStart * 0.45, transform: 'translate(-4px, 2px) rotate(-3deg)' },
                { offset: fallStart * 0.6, transform: 'translate(4px, -2px) rotate(3deg)' },
                { offset: fallStart * 0.8, transform: 'translate(-2px, 0) rotate(-1deg)' },
                {
                    offset: fallStart,
                    transform: 'translate(0, 0) rotate(0deg)',
                    opacity: 1,
                    easing: 'cubic-bezier(0.5, 0, 0.9, 0.6)',
                },
                {
                    offset: 1,
                    transform: `translate(${-cell * 1.7}px, ${cell * 2.4}px) rotate(-80deg)`,
                    opacity: 0,
                },
            ],
            { duration: total, fill: 'forwards' }
        ).onfinish = () => ghost.remove();

        windowElement.animate(
            [
                { transform: 'translate(0, 0)', filter: 'brightness(1)' },
                { transform: 'translate(-2px, 1px)', filter: 'brightness(0.6)', offset: 0.2 },
                { transform: 'translate(3px, -1px)', filter: 'brightness(1)', offset: 0.4 },
                { transform: 'translate(-3px, 0)', filter: 'brightness(0.5)', offset: 0.6 },
                { transform: 'translate(2px, 1px)', filter: 'brightness(0.9)', offset: 0.8 },
                { transform: 'translate(0, 0)', filter: 'brightness(1)' },
            ],
            { duration: SHUDDER_MS }
        );

        mem.animate(
            [{ transform: `translateX(${cell}px)` }, { transform: 'translateX(0)' }],
            { duration: FALL_MS * 0.6, delay: SHUDDER_MS, easing: 'ease-out', fill: 'backwards' }
        );

        flickerDigitsIn(DIGITS_DELAY_MS);
        swapCaptionLater(captionText, CAPTION_DELAY_MS);
    }

    async function playEnding(captionText) {
        const gifStarted = await Promise.race([
            startStatueGif(statueGifReady),
            wait(STATUE_GIF_LOAD_LIMIT_MS).then(() => false),
        ]);

        if (gifStarted) {
            await wait(Math.max(0, STATUE_GIF_DURATION_MS - PLAQUE_ANIMATION_MS));
        }

        evicted = true;
        playKickOut(captionText);

        await wait(PLAQUE_ANIMATION_MS);
        window.location.href = REDIRECT_URL;
    }

    function update() {
        guardPlaque();

        if (locked) {
            const element = getValueElement();
            if (element && element.textContent !== lockedDigits) {
                element.textContent = lockedDigits;
                observer.takeRecords();
            }
            return;
        }

        const digits = readDigits();

        if (digits.length < EVICT_AT_DIGITS) {
            setCaption(buildCaption(digits, false));
            if (ready) saveNumber(digits);
            return;
        }

        const captionText = buildCaption(digits, true);
        locked = true;
        lockedDigits = digits;
        clearSavedNumber();
        stopAnimations();

        closeMobileInspect();
        stateManager.cure();
        playEnding(captionText);
    }

    const savedNumber = loadSavedNumber();
    const startElement = getValueElement();
    if (savedNumber !== null && startElement) startElement.textContent = savedNumber;

    const observer = new MutationObserver(update);
    observer.observe(windowElement, { childList: true, characterData: true, attributes: true, subtree: true });

    const faceObserver = new MutationObserver(guardPlaque);
    faceObserver.observe(face, { childList: true });

    update();
    ready = true;
}

const startedPlaques = new WeakSet();

function findPlaques() {
    document.querySelectorAll(ROOT_SELECTOR).forEach((root) => {
        if (startedPlaques.has(root)) return;
        startedPlaques.add(root);
        startPlaque(root);
    });
}

const pageObserver = new MutationObserver(findPlaques);
pageObserver.observe(document.documentElement, { childList: true, subtree: true });

window.addEventListener('pageshow', (event) => {
    if (event.persisted) window.location.reload();
});

findPlaques();