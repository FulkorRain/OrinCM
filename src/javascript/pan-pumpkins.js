import { stateManager, EVENT_INTENSITY_CHANGED } from './managers/state-manager.js';
import { isEffectsEnabled } from './managers/targets.js';
import { HIGH_INFECTION } from './scare-settings.js';

function apply() {
    const spooky = isEffectsEnabled() && stateManager.getIntensity() >= HIGH_INFECTION;
    document.querySelectorAll('.spooky-pumpkin').forEach(image => { image.hidden = !spooky; });
    document.querySelectorAll('.whimsy-pumpkin').forEach(image => { image.hidden = spooky; });
}

document.addEventListener(EVENT_INTENSITY_CHANGED, apply);
window.addEventListener('pageshow', apply);

apply();
