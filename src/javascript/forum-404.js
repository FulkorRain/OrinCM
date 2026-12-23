import { stateManager, EVENT_INFECTION_CURED, EVENT_INTENSITY_CHANGED } from "./managers/state-manager.js";
import {randomBetween} from './managers/effect-helpers.js';

const MIN_INTENSITY = 5;
const CORRUPT_SRC = "../../../images/corrupt-bulletin.png";
const FLICKER_MIN_DELAY = 3000;
const FLICKER_MAX_DELAY = 9000;
const CORRUPT_HOLD_TIME = 400;

const bulletin = document.querySelector(".error-image");
const normalSrc = bulletin ? bulletin.getAttribute("src") : null;
let flickerTimer = null;

if (bulletin) {
    const preload = new Image();
    preload.src = CORRUPT_SRC;
}

function showCorrupt() {
    try {
        bulletin.src = CORRUPT_SRC;
    } catch (error) {
        console.error("flicker error (showCorrupt)", error);
    }

    flickerTimer = setTimeout(showNormal, CORRUPT_HOLD_TIME);
}

function showNormal () {
    try {
        bulletin.src = normalSrc;
    } catch (error) {
        console.error("flicker error (shownormal)", error);
    }

    flickerTimer = setTimeout(showCorrupt, randomBetween(FLICKER_MIN_DELAY, FLICKER_MAX_DELAY));
}

function startFlicker() {
    if (!bulletin || flickerTimer !== null) return;
    flickerTimer = setTimeout(showCorrupt, randomBetween(FLICKER_MIN_DELAY, FLICKER_MAX_DELAY));
}

function stopFlicker() {
    clearTimeout(flickerTimer);
    flickerTimer = null;
    if (bulletin && normalSrc) bulletin.src = normalSrc;
}

function updateFlicker() {
    if (!bulletin) return;
    if (stateManager.getIntensity() >= MIN_INTENSITY) {
        startFlicker();
    } else {
        stopFlicker();
    }
}

updateFlicker();
document.addEventListener(EVENT_INFECTION_CURED, updateFlicker);
document.addEventListener(EVENT_INTENSITY_CHANGED, updateFlicker);
window.addEventListener("beforeunload", stopFlicker);

function cameFromThisSite() {
    if (!document.referrer) return false;

    try {
        const referrerOrigin = new URL(document.referrer).origin;
        const sameSite = referrerOrigin === window.location.origin;
        return sameSite && window.history.length> 1;
    } catch (error) {
        return false;
    }
}

const backLink = document.getElementById("backLink");

if (backLink && cameFromThisSite()) {
    backLink.addEventListener("click",function(e) {
        e.preventDefault();
        window.history.back();
    })
}