import { stateManager } from './managers/state-manager.js';
import { isEffectsEnabled } from './managers/targets.js';

const MIN_LEVEL = 3;
const CHANCE_PER_LEVEL = 0.07;
const MAX_CHANCE = 0.8;
const CHECK_MIN_MS = 3000;
const CHECK_MAX_MS = 6000;
const SPOOKY_MS = 10400;

const skull = document.getElementById('deerSkull');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const normalSrc = skull.getAttribute('src');
const spookySrc = `${import.meta.env.BASE_URL}video/deerskull_spooky.gif`;

function chance() {
    const level = stateManager.getIntensity();
    if (level < MIN_LEVEL) return 0;
    return Math.min(MAX_CHANCE, (level - MIN_LEVEL + 1) * CHANCE_PER_LEVEL);
}

function scheduleCheck() {
    setTimeout(check, CHECK_MIN_MS + Math.random() * (CHECK_MAX_MS - CHECK_MIN_MS));
}

function check() {
    if (!skull.isConnected) return;
    if (isEffectsEnabled() && !reducedMotion.matches && Math.random() < chance()) {
        skull.src = spookySrc;
        setTimeout(() => {
            skull.setAttribute('src', normalSrc);
            scheduleCheck();
        }, SPOOKY_MS);
        return;
    }
    scheduleCheck();
}

scheduleCheck();
