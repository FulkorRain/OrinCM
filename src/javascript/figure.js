import {gsap} from "https://cdn.jsdelivr.net/npm/gsap@3.15.0/index.js";

const startDelayMs = 100;
const travelDuration = 3.0;
const peekTravelDuration = 1.8;
const edgeBuffer = 100;

const fullEndX = 200;
const fullEndY = 100;

const exitsStorageKey = "golem_mall_exits";
const peekTriggerValue = 1;
const peekVisibleFraction = 0.30;

const REDIRECT_URL = "../../../index.html";
const PEEK_REDIRECT_URL = "../hartsorngazette.html#obituaries";

function isPeekMode() {
    try {
        const value = localStorage.getItem(exitsStorageKey);
        return Number(value) === peekTriggerValue;
    } catch (error) {
        return false;
    }
}

function getStartTransform(element) {
    const rect = element.getBoundingClientRect();
    const y = (window.innerHeight - rect.top) + edgeBuffer;
    const x = (window.innerWidth / 6) + edgeBuffer; 
    return {x , y};
}

function getPeekEndTransformation(element) {
    const rect = element.getBoundingClientRect();
    const visiblePx = rect.height * peekVisibleFraction;
    const y = (window.innerHeight - rect.top) - visiblePx;
    return {x: fullEndX, y};
}

const waveSwitchMinMs = 100;
const waveSwitchMaxMs = 300;

let waveRandomizerTimeoutId = null;

function scheduleNextWaveSwitch(footerElement) {
    const delay = waveSwitchMinMs + Math.random() * (waveSwitchMaxMs - waveSwitchMinMs);
    waveRandomizerTimeoutId = setTimeout(() => {
        const showCurvy = Math.random() < 0.8;
        footerElement.classList.toggle("wave-show-curvy", showCurvy);
        footerElement.classList.toggle("wave-show-jagged", !showCurvy);

        if (footerElement.classList.contains("is-waving")) {
            scheduleNextWaveSwitch(footerElement);
        }
    }, delay);
}

function stopWaveRandomizer() {
    if (waveRandomizerTimeoutId !== null) {
        clearTimeout(waveRandomizerTimeoutId);
        waveRandomizerTimeoutId = null;
    }
}

function playFigureRise() {
    const riseElement = document.getElementById("figureRise");
    const glitchElement = document.getElementById("figureGlitch");
    const footerElement = document.querySelector("footer");
    const staticSound = document.getElementById("static");

    const waveStartDelaySeconds = 0.5;
    const soundDelaySeconds = 2;

    if(!riseElement || !glitchElement) return null;

    const prefersReducedMotion = false;
    let timeline;

    if(prefersReducedMotion) {
        gsap.set(riseElement, {opacity: 0, visibility: "visible"});
        timeline = gsap.to(riseElement, {
            opacity: 1,
            duration: 1,
            delay: startDelayMs / 1000
        });
    } else {
        const start = getStartTransform(riseElement);
        const end = isPeekMode() ? getPeekEndTransformation(riseElement) : {x: fullEndX, y: fullEndY};
        gsap.set(riseElement, {x: start.x, y:start.y, visibility: "visible"});

        timeline = gsap.timeline({delay: startDelayMs/ 1000});

        
        timeline.call(() => {
            glitchElement.classList.add("is-glitching");
        }, null, soundDelaySeconds);
        
        timeline.to(riseElement, {
            x: end.x,
            y: end.y,
            duration: isPeekMode() ? peekTravelDuration : travelDuration,
            ease: "power2.out"
        });
        
        timeline.call(() => {    
            if (staticSound) {
                staticSound.loop = true;
                staticSound.currentTime = 0;
                const playPromise = staticSound.play();
                if (playPromise) {
                    playPromise.catch((error) => {
                        console.error("Error playing static sound:", error);
                    });
                }
            }
        }, null, 0);

        timeline.call(() => {
            footerElement.classList.add("is-waving");
            scheduleNextWaveSwitch(footerElement);
        }, null, waveStartDelaySeconds + soundDelaySeconds);
        const redirectDelaySeconds = isPeekMode() ? 0.2 : 1;
        timeline.call(() => {
            window.location.href = isPeekMode() ? PEEK_REDIRECT_URL : REDIRECT_URL;
        }, null, `-=${redirectDelaySeconds}`);

    }

    const cleanup = () => {
        if (timeline) timeline.kill();
        stopWaveRandomizer();

        if (staticSound) {
            staticSound.pause();
            staticSound.currentTime = 0;
        }
    }

    window.addEventListener("beforeunload", cleanup, {once: true});


    return cleanup;
}


document.addEventListener("DOMContentLoaded", playFigureRise);