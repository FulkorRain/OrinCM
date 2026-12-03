import { stateManager, EVENT_INTENSITY_CHANGED } from './managers/state-manager.js';
import { isEffectsEnabled } from './managers/targets.js';
import { HIGH_INFECTION } from './scare-settings.js';

const message = document.querySelector('.distress-message');
const normal = document.querySelector('#home-content .neon-box:not(.distress-message)');

function resumeEffects() {
    document.body.removeAttribute('data-effects-skip');
}

function showMessage(show) {
    message.hidden = !show;
    normal.hidden = show;
}

if (isEffectsEnabled() && stateManager.getIntensity() >= HIGH_INFECTION) {
    showMessage(true);
    document.body.setAttribute('data-effects-skip', 'all');
    document.querySelectorAll('.sidebar-btn:not([data-target="home-content"])')
        .forEach(link => link.addEventListener('click', resumeEffects));
}

document.addEventListener(EVENT_INTENSITY_CHANGED, event => {
    if (event.detail.intensity !== 0) return;
    showMessage(false);
    resumeEffects();
});
