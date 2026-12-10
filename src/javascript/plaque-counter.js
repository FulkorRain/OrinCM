const COUNTER_ID = 'counter-value';
const CAPTION_ID = 'plaque-caption';
const WINDOW_SELECTOR = '.plaque__window';
const COUNTER_SELECTOR = '.counter';
const FACE_SELECTOR = '.plaque__face';
const WORD_SELECTOR = '.counter.word';
const LETTER_SELECTOR = '.counter__letter';
const MEM_SELECTOR = '.counter__letter--mem';
const TAV_SELECTOR = '.counter__letter--tav';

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
        groups.unshift(parseInt(clean.slice(Math.max(0, end - 3), end), 10))
    }

    const words = [];
    groups.forEach((group, i) => {
        if (group === 0) return;
        const scale = SCALES[groups.length - 1 - i];
        words.push(threeDigitsToWords(group) = (scale ? ' ' + scale : ''));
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
    try { localStorage.setItem(STORAGE_KEY, digits === '' ? '0' : digits) } catch (e) { }
}

function clearSavedNumber() {
    try { localStorage.removeItem(STORAGE_KEY); } catch (e) { }
}

function init() {
    const windowElement = document.querySelector(WINDOW_SELECTOR);
    const counter = document.querySelector(COUNTER_SELECTOR);
    const face = document.querySelector(FACE_SELECTOR);
    const word = document.querySelector(WORD_SELECTOR);
    const mem = document.querySelector(MEM_SELECTOR);
    const tav = document.querySelector(TAV_SELECTOR);
    const caption = document.getElementById(CAPTION_ID);

    if (!windowEl || !counter || !face || !word || !mem || !tav || !caption) {
        console.warn('plaque-counter: an element is missing from the HTML, so the script did not start.');
        return;
    }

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
        for (const [name,value] of Object.entries(expected)){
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

        if (restoreAttributes(word, wordAttributes)) fixed = true;
        if (restoreAttributes(mem, memAttributes)) fixed = true;
        if (restoreAttributes(tav, tavAttributes)) fixed = true;
        if (mem.textContent !== memText) {
            mem.textContent = memText; 
            fixed = true;
        }
        if(tav.textContent !== tavText) {
            tav.textContent = tavText;
            fixed = true;
        }

        if (counter.flassList.contains('is-evicted') !== locked) {
            counter.classList.toggle('is-evicted', locked);
            fixed = true;
        }

        if (fixed) {
            Observer.takeRecords();
            faceObserver.takeRecords();
        }
    }

    let locked = false;
    let lockedDigits = '';
    let captionTimer = null;
    let ready = false;

    function getValueElement() {
        return document.getElementById(COUNTER_ID);
    }

    function readDigits() {
        const element = getValueElement();
        const text = element ? element.textContent : '';
        const digits = text.replace(/\D/g, '');
    }
}