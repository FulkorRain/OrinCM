import { stateManager } from './managers/state-manager.js';
import { isEffectsEnabled } from './managers/targets.js';
import './glitch-number.js';

const EXITS_KEY = 'golem_mall_exits';
const FIRST_SCARE_URL = './404pages/diary-jumpscare-404.html?to=obituaries';
const SECOND_SCARE_URL = './404pages/jumpscare-404.html';
const PLAIN_404_URL = './404pages/diary-404.html';
const ARRIVAL_LEVEL = 1;
const SECOND_ARRIVE_LEVEL = 8;

let leaving = false;

const SOUND_ID = "mall-music";
const SOUND_VOLUME = 0.35;

function readExits() {
    try {
        return Number(localStorage.getItem(EXITS_KEY)) || 0;
    } catch {
        return 0;
    }
}

function saveExits(count) {
    try {
        if (count) localStorage.setItem(EXITS_KEY, String(count));
        else localStorage.removeItem(EXITS_KEY);
    } catch (error) {
        console.warn('Could not save the mall visit', error);
    }
}

function scaresOn() {
    return isEffectsEnabled() && !stateManager.isCured();
}

function shuffleText() {
    document.querySelectorAll('.mall-pick').forEach(element => {
        const options = element.dataset.options.split('|');
        element.textContent = options[Math.floor(Math.random() * options.length)];
    });
}

function arrive() {
    leaving = false;
    shuffleText();
    // console.log(stateManager.isUninfected());
    // console.log(stateManager.getIntensity());
    if (!scaresOn() || !stateManager.isUninfected()) return;
    console.log("past the last line");
    playSound();
    saveExits(0);
    stateManager.setIntensity(ARRIVAL_LEVEL);
}

function playSound() {
    const sound = document.getElementById(SOUND_ID);
    console.log("here");
    if (!sound) return;
    try {
        console.log("here here");
        sound.volume = SOUND_VOLUME;
        sound.currentTime = 0;
        const playPromise = sound.play();
        if (playPromise) {
            playPromise.catch((error) => {
                console.error("mall music could not play", error);
            });
        }
    } catch (error) {
        console.error("mall music error:", error);
    }
}

document.querySelector('.navs').addEventListener('click', event => {
    if (!event.target.closest('a')) return;
    event.preventDefault();
    if (leaving) return;
    leaving = true;

    if (!scaresOn()) {
        window.location.href = PLAIN_404_URL;
        return;
    }

    const exits = readExits();
    saveExits(exits + 1);

    if (exits === 1 && stateManager.getIntensity() <= 4 && stateManager.getIntensity() >= 1) {
        stateManager.setIntensity(SECOND_ARRIVE_LEVEL);
    }
    window.location.href = exits === 0 ? FIRST_SCARE_URL : SECOND_SCARE_URL;
});

window.addEventListener('pageshow', arrive);
