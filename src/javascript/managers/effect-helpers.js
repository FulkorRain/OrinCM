import {stateManager, MIN_INTENSITY, MAX_INTENSITY} from './state-manager.js';

function randomBetween(min, max) {
    return min + Math.random() * (max - min);
}

function lerp(from, to, amount) {
    return from + (to - from) * amount;
}

function progress(minIntensity = MIN_INTENSITY) {
    const intensity = stateManager.getIntensity();
    return Math.max(0, Math.min(1, (intensity - minIntensity) / (MAX_INTENSITY - minIntensity)));
}

export {randomBetween, lerp, progress};