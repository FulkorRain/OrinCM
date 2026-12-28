import { stateManager, EVENT_INTENSITY_CHANGED } from './managers/state-manager.js';
import { isEffectsEnabled } from './managers/targets.js';
import { HIGH_INFECTION } from './scare-settings.js';

const ROTTEN_SRC = {
    3: new URL('../assets/images/spooky_pumpkin_3_rotten.png', import.meta.url).href,
    4: new URL('../assets/images/spooky_pumpkin_4_rotten.png', import.meta.url).href,
};
const FLICKER_MIN_MS = 3500;
const FLICKER_MAX_MS = 8000;
const STEP_MIN_MS = 60;
const STEP_MAX_MS = 140;
const STEPS_MIN = 4;
const STEPS_MAX = 8;

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

function between(min, max) {
    return min + Math.random() * (max - min);
}

function isSpooky() {
    return isEffectsEnabled() && stateManager.getIntensity() >= HIGH_INFECTION;
}

function flicker(image) {
    const normal = image.dataset.normalSrc;
    const rotten = ROTTEN_SRC[image.dataset.rotten];
    const steps = Math.round(between(STEPS_MIN, STEPS_MAX));
    let step = 0;

    function tick() {
        step++;
        if (step > steps) {
            image.src = normal;
            schedule(image);
            return;
        }
        image.src = step % 2 === 1 ? rotten : normal;
        setTimeout(tick, between(STEP_MIN_MS, STEP_MAX_MS));
    }

    tick();
}

function schedule(image) {
    setTimeout(() => {
        if (isSpooky() && image.offsetParent !== null && !reducedMotion.matches) {
            flicker(image);
        } else {
            schedule(image);
        }
    }, between(FLICKER_MIN_MS, FLICKER_MAX_MS));
}

function apply() {
    const spooky = isSpooky();
    document.querySelectorAll('.spooky-pumpkin').forEach(image => {
        image.hidden = !spooky;
    });
    document.querySelectorAll('.whimsy-pumpkin').forEach(image => {
        image.hidden = spooky;
    });
}

document.querySelectorAll('.spooky-pumpkin[data-rotten]').forEach(image => {
    image.dataset.normalSrc = image.getAttribute('src');
    new Image().src = ROTTEN_SRC[image.dataset.rotten];
    schedule(image);
});

document.addEventListener(EVENT_INTENSITY_CHANGED, apply);
window.addEventListener('pageshow', apply);
apply();
