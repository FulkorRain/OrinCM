import {randomBetween} from './managers/effect-helpers.js';
import {stateManager, EVENT_INFECTION_CURED, EVENT_INTENSITY_CHANGED} from './managers/state-manager.js';

const MIN_INTENSITY = 5;
const search = document.querySelector(".search-container");
const goButton = document.querySelector(".retro-button");
const originalButtonText = goButton ? goButton.textContent : "GO";
const FLICKER_MIN_DELAY = 3000;
const FLICKER_MAX_DELAY = 9000;
const CORRUPT_HOLD_TIME = 400;
let flickerTimer = null;

function showCorrupt() {
    try {
        search.classList.add("is-corrupt");
    } catch (error) {
        console.error("flicker error (showCorrupt)", error);
    }
    flickerTimer = setTimeout(showClean, CORRUPT_HOLD_TIME);
}

function showClean() {
    try {
        search.classList.remove("is-corrupt");
    } catch (error) {
        console.error("flicker error (showClean)", error);
    }

    flickerTimer = setTimeout(showCorrupt, randomBetween(FLICKER_MIN_DELAY, FLICKER_MAX_DELAY));
}

function startFlicker() {
    if (flickerTimer !== null) return;
    showCorrupt();
}

function stopFlicker() {
    clearTimeout(flickerTimer);
    flickerTimer = null;
    if (search) search.classList.remove("is-corrupt");
}

function updateSearchBlock() {
  if (!search) return;

  const blocked = stateManager.getIntensity() >= MIN_INTENSITY;

  search.classList.toggle("is-active", blocked);
  search.inert = blocked;
  if (goButton) {
    goButton.textContent = blocked ? "NO" : originalButtonText;
  }

  if (blocked) {
    startFlicker();
  } else {
    stopFlicker();
  }
}


updateSearchBlock();
document.addEventListener(EVENT_INFECTION_CURED, updateSearchBlock);
document.addEventListener(EVENT_INTENSITY_CHANGED, updateSearchBlock);
window.addEventListener("beforeunload", stopFlicker);