import { stateManager, EVENT_INTENSITY_CHANGED } from './managers/state-manager.js';
import { isEffectsEnabled } from './managers/targets.js';
import { HIGH_INFECTION, AMBER_GLITCH_LEVEL } from './scare-settings.js';
import './glitch-number.js';

const HOLD_MIN_MS = 2200;
const HOLD_MAX_MS = 4500;
const FLICKERS = 5;
const FLICKER_MS = 80;

const frontLink = document.querySelector('.nav-links-left .sidebar-btn');
const floodTitle = frontLink.textContent;
const mallTitle = document.querySelector('#mall-opening-content h1').textContent;
const swapping = Array.from(document.querySelectorAll('.timeline-text'),
    element => ({ element, original: element.textContent }));
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

let glitching = false;
let altByDefault = false;
let showingAlt = false;
let timer = null;

function showFrontPage(mall) {
    const target = mall ? 'mall-opening-content' : 'home-content';
    const previous = frontLink.dataset.target;
    if (previous === target) return;

    const reading = document.getElementById(previous).style.display !== 'none';
    frontLink.dataset.target = target;
    frontLink.textContent = mall ? mallTitle : floodTitle;
    if (reading) frontLink.click();
}

function showObituaries(mall) {
    document.querySelectorAll('.obit-marge').forEach(part => { part.hidden = mall; });
    document.querySelectorAll('.obit-victoria').forEach(part => { part.hidden = !mall; });
}

function showVersion(alt) {
    showingAlt = alt;
    swapping.forEach(({ element, original }) => {
        element.textContent = alt ? element.dataset.alt : original;
    });
}

function holdHeights() {
    swapping.forEach(({ element }) => {
        element.style.minHeight = '';
        element.style.minHeight = `${element.offsetHeight}px`;
    });
}

function flicker(left) {
    if (!showingAlt && !altByDefault) holdHeights();
    showVersion(!showingAlt);
    const more = left > 1;
    swapping.forEach(({ element }) => element.classList.toggle('timeline-glitch', more));
    if (more) timer = setTimeout(flicker, FLICKER_MS, left - 1);
    else waitForFlicker();
}

function waitForFlicker() {
    const hold = HOLD_MIN_MS + Math.random() * (HOLD_MAX_MS - HOLD_MIN_MS);
    const burst = altByDefault ? (reducedMotion.matches ? 2 : FLICKERS - 1) : (reducedMotion.matches ? 1 : FLICKERS);
    timer = setTimeout(() => flicker(burst), hold);
}

function setGlitching(on, alt) {
    if (on === glitching && alt === altByDefault) return;
    glitching = on;
    altByDefault = on && alt;
    clearTimeout(timer);
    if (on) {
        showVersion(altByDefault);
        if (altByDefault) holdHeights();
        waitForFlicker();
        return;
    }
    showVersion(false);
    swapping.forEach(({ element }) => {
        element.classList.remove('timeline-glitch');
        element.style.minHeight = '';
    });
}

function apply() {
    const level = isEffectsEnabled() ? stateManager.getIntensity() : 0;
    showFrontPage(level >= HIGH_INFECTION);
    showObituaries(level >= HIGH_INFECTION);
    setGlitching(level >= AMBER_GLITCH_LEVEL, level >= HIGH_INFECTION);
}

document.addEventListener(EVENT_INTENSITY_CHANGED, apply);

window.addEventListener('pageshow', apply);

apply();
