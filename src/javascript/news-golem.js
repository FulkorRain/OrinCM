import { stateManager, EVENT_INTENSITY_CHANGED } from './managers/state-manager.js';
import { isEffectsEnabled } from './managers/targets.js';
import { HIGH_INFECTION } from './scare-settings.js';

const GOLEM_SRC = new URL('../assets/images/golem_stalker.png', import.meta.url).href;
const STORE_KEY = 'golem_news_golem';


const APPROACH = [
    { height: 0.13, feet: 0.57 },
    { height: 0.18, feet: 0.60 },
    { height: 0.25, feet: 0.64 },
    { height: 0.33, feet: 0.69 },
    { height: 0.43, feet: 0.74 },
    { height: 0.55, feet: 0.79 },
    { height: 0.70, feet: 0.84 },
];
const LEFT_EDGE = 0.07;
const RIGHT_EDGE = 0.47;
const MIN_MOVE = 0.12;
const MAX_TALL = 0.55;
const SHAPE = 215 / 452;

const header = document.querySelector('.header-container');
const banner = header.querySelector('img');
let golem = null;
let spot = null;

function readSpot() {
    try {
        const saved = JSON.parse(localStorage.getItem(STORE_KEY));
        return saved && Number.isInteger(saved.step) ? saved : null;
    } catch {
        return null;
    }
}

function saveSpot(value) {
    try {
        if (value) localStorage.setItem(STORE_KEY, JSON.stringify(value));
        else localStorage.removeItem(STORE_KEY);
    } catch (error) {
        console.warn('Could not save the golem position', error);
    }
}

function nextSpot(last) {
    const step = last ? Math.min(last.step + 1, APPROACH.length - 1) : 0;
    let x;
    do {
        x = LEFT_EDGE + Math.random() * (RIGHT_EDGE - LEFT_EDGE);
    } while (last && Math.abs(x - last.x) < MIN_MOVE);
    return { step, x };
}

function place() {
    if (!golem || !spot) return;
    const { height, feet } = APPROACH[spot.step];
    const size = Math.min(banner.offsetHeight, banner.offsetWidth * MAX_TALL) * height;
    const half = size * SHAPE / 2;
    golem.style.height = `${size}px`;
    golem.style.left = `${banner.offsetLeft + Math.max(half, banner.offsetWidth * spot.x)}px`;
    golem.style.top = `${banner.offsetTop + banner.offsetHeight * feet - size}px`;
}

function remove() {
    if (golem) golem.remove();
    golem = null;
}

function arrive() {
    if (!isEffectsEnabled()) return;
    const level = stateManager.getIntensity();
    if (level === 0) saveSpot(null);
    if (level < HIGH_INFECTION) {
        remove();
        return;
    }

    spot = nextSpot(readSpot());
    saveSpot(spot);

    if (!golem) {
        golem = document.createElement('img');
        golem.className = 'news-golem';
        golem.src = GOLEM_SRC;
        golem.alt = '';
        golem.setAttribute('aria-hidden', 'true');
        golem.setAttribute('data-no-effects', '');
        golem.addEventListener('click', event => event.stopPropagation());
        header.appendChild(golem);
    }
    golem.style.opacity = 0.75 + 0.25 * spot.step / (APPROACH.length - 1);
    place();
}

new ResizeObserver(place).observe(banner);

document.addEventListener(EVENT_INTENSITY_CHANGED, event => {
    if (event.detail.intensity !== 0) return;
    remove();
    saveSpot(null);
});

window.addEventListener('pageshow', event => {
    if (event.persisted) arrive();
});

arrive();
