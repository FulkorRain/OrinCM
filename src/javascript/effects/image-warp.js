import {gsap} from 'gsap';
import {stateManager, EVENT_INTENSITY_CHANGED, EVENT_INFECTION_CURED} from '../managers/state-manager.js';
import {getImageTargets, isEffectsEnabled} from '../managers/targets.js';
import {IMAGE_WARP as SETTINGS} from '../managers/effect-config.js';
import {randomBetween, progress} from '../managers/effect-helpers.js';

const EFFECT_ID = 'image-warp';
const HIDDEN_MARK = 'data-warble-hidden';

let isActive = false;
let episodeTimer = null;
let warbles = new Map();
let fading = new Map();


function _byIntensity(low, high) {
    return low + progress() * (high - low);
}

function _rangeByIntensity(low, high) {
    return randomBetween(_byIntensity(low[0], high[0]), _byIntensity(low[1], high[1]));
}

function _waveShift(y, seconds) {
    const phase = (y / SETTINGS.waveLength) * Math.PI * 2;
    return Math.sin(phase + seconds * SETTINGS.waveSpeed) * 0.7
        + Math.sin(phase * 2.7 - seconds * SETTINGS.waveSpeed * 1.6) * 0.3;
}

function _fitRects(img, width, height, mode) {
    const naturalWidth = img.naturalWidth;
    const naturalHeight = img.naturalHeight;
    const rects = {sx: 0, sy: 0, sw: naturalWidth, sh: naturalHeight, dx: 0, dy: 0, dw: width, dh: height};

    const boxRatio = width / height;
    const imageRatio = naturalWidth / naturalHeight;

    if (mode === 'cover') {
        if (imageRatio > boxRatio) {
            rects.sw = naturalHeight * boxRatio;
            rects.sx = (naturalWidth - rects.sw) / 2;
        } else {
            rects.sh = naturalWidth / boxRatio;
            rects.sy = (naturalHeight - rects.sh) / 2;
        }
    } else if (mode === 'contain') {
        if (imageRatio > boxRatio) {
            rects.dh = width / imageRatio;
            rects.dy = (height - rects.dh) / 2;
        } else {
            rects.dw = height * imageRatio;
            rects.dx = (width - rects.dw) / 2;
        }
    }
    return rects;
}

function _placeCanvas(img, canvas) {
    const ratio = Math.min(window.devicePixelRatio || 1, SETTINGS.maxPixelRatio);
    const width = img.offsetWidth;
    const height = img.offsetHeight;

    canvas.style.left = `${img.offsetLeft}px`;
    canvas.style.top = `${img.offsetTop}px`;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;

    const pixelWidth = Math.round(width * ratio);
    const pixelHeight = Math.round(height * ratio);
    if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) {
        canvas.width = pixelWidth;
        canvas.height = pixelHeight;
    }
    return ratio;
}

function _refreshNoise(warble, count, now) {
    if (warble.noise.length === count && now - warble.lastNoise < SETTINGS.jitterMs) return;
    warble.noise = Array.from({length: count}, () => Math.random() * 2 - 1);
    warble.lastNoise = now;
}

function _applyColor(canvas, t, seconds) {
    const amount = _byIntensity(SETTINGS.colorAtLowest, SETTINGS.colorAtHighest) * t;
    if (amount < 0.01) {
        canvas.style.filter = '';
        return;
    }

    const wave = seconds * SETTINGS.colorSpeed;
    const hue = Math.sin(wave) * SETTINGS.hue * amount;
    const blur = (Math.sin(wave * 1.3) + 1) / 2 * SETTINGS.blur * amount;
    const saturate = Math.max(0, 1 + Math.sin(wave * 0.7) * SETTINGS.saturate * amount);
    canvas.style.filter = `hue-rotate(${hue}deg) blur(${blur}px) saturate(${saturate})`;
}

function _show(img, warble) {
    if (warble.shown) return;
    warble.canvas.style.display = 'block';
    img.style.visibility = 'hidden';
    img.setAttribute(HIDDEN_MARK, '');
    warble.shown = true;
}

function _hide(img, warble) {
    if (!warble.shown) return;
    warble.canvas.style.display = 'none';
    warble.canvas.style.filter = '';
    img.style.visibility = warble.visibility;
    img.removeAttribute(HIDDEN_MARK);
    warble.shown = false;
}


function _render(img, warble) {
    const t = warble.state.t;
    if (t < 0.001) {
        _hide(img, warble);
        return;
    }
    if (!img.complete || img.naturalWidth === 0 || img.offsetWidth === 0 || img.offsetHeight === 0) return;

    const canvas = warble.canvas;
    const ratio = _placeCanvas(img, canvas);
    const width = canvas.width;
    const height = canvas.height;
    const now = performance.now();
    const seconds = now / 1000;

    const stripHeight = Math.max(1, Math.round(SETTINGS.stripHeight * ratio));
    const count = Math.ceil(height / stripHeight);
    _refreshNoise(warble, count, now);

    const fit = _fitRects(img, width, height, warble.fit);
    const amount = _byIntensity(SETTINGS.waveAtLowest, SETTINGS.waveAtHighest) * t * ratio;

    const ctx = warble.ctx;
    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < count; i++) {
        const y = i * stripHeight;
        const top = Math.max(y, fit.dy);
        const rows = Math.min(y + stripHeight + 1, fit.dy + fit.dh) - top;
        if (rows <= 0) continue;

        const shift = (_waveShift(y / ratio, seconds) + warble.noise[i] * SETTINGS.waveJitter) * amount;
        const sourceY = fit.sy + ((top - fit.dy) / fit.dh) * fit.sh;
        const sourceHeight = (rows / fit.dh) * fit.sh;
        ctx.drawImage(img, fit.sx, sourceY, fit.sw, sourceHeight, fit.dx + shift, top, fit.dw, rows);
    }

    _applyColor(canvas, t, seconds);
    _show(img, warble);
}

function _frame() {
    warbles.forEach((warble, img) => {
        if (img.isConnected) _render(img, warble);
    });
}


function _beginEpisode() {
    if (!isActive) return;

    warbles.forEach(warble => {
        gsap.to(warble.state, {t: 1, duration: SETTINGS.warpSeconds, ease: 'power1.inOut', overwrite: 'auto'});
    });
    episodeTimer = setTimeout(_endEpisode, _rangeByIntensity(SETTINGS.episodeAtLowestMs, SETTINGS.episodeAtHighestMs));
}

function _endEpisode() {
    if (!isActive) return;

    warbles.forEach(warble => {
        gsap.to(warble.state, {t: 0, duration: SETTINGS.resetSeconds, ease: 'power2.out', overwrite: 'auto'});
    });
    episodeTimer = setTimeout(_beginEpisode, _rangeByIntensity(SETTINGS.gapAtLowestMs, SETTINGS.gapAtHighestMs));
}


function _buildWarble(img) {
    const old = fading.get(img);
    if (old) {
        old.tween.kill();
        _removeWarble(img, old.warble);
        fading.delete(img);
    }

    const canvas = document.createElement('canvas');
    canvas.setAttribute('data-effect-ui', '');
    canvas.setAttribute('aria-hidden', 'true');
    canvas.style.cssText = 'position: absolute; pointer-events: none; display: none;';
    canvas.style.borderRadius = getComputedStyle(img).borderRadius;
    img.insertAdjacentElement('afterend', canvas);

    warbles.set(img, {
        canvas,
        ctx: canvas.getContext('2d'),
        state: {t: 0},
        fit: getComputedStyle(img).objectFit,
        visibility: img.hasAttribute(HIDDEN_MARK) ? '' : img.style.visibility,
        noise: [],
        lastNoise: 0,
        shown: false,
    });
}

function _removeWarble(img, warble) {
    _hide(img, warble);
    warble.canvas.remove();
}


function stop({notify = false} = {}) {
    if (!isActive) return;

    clearTimeout(episodeTimer);
    episodeTimer = null;
    gsap.ticker.remove(_frame);

    const finishing = warbles;
    warbles = new Map();
    finishing.forEach((warble, img) => {
        const tween = gsap.to(warble.state, {
            t: 0,
            duration: SETTINGS.resetSeconds,
            ease: 'power2.out',
            overwrite: 'auto',
            onUpdate: () => _render(img, warble),
            onComplete: () => {
                _removeWarble(img, warble);
                fading.delete(img);
            },
        });
        fading.set(img, {warble, tween});
    });

    isActive = false;

    if (notify) {
        document.dispatchEvent(new CustomEvent('effect-ended', {
            detail: {id: EFFECT_ID},
        }));
    }
}

function start(root) {
    if (isActive) return false;
    if (!isEffectsEnabled()) return false;
    if (stateManager.getIntensity() === 0) return false;

    const found = getImageTargets({root, max: SETTINGS.maxImages});
    if (found.length === 0) return false;

    isActive = true;
    found.forEach(_buildWarble);
    gsap.ticker.add(_frame);
    _beginEpisode();
    return true;
}

function imageWarp(root) {
    if (isActive) stop();
    else start(root);
    return isActive;
}

imageWarp.id = EFFECT_ID;
imageWarp.minIntensity = SETTINGS.minIntensity;
imageWarp.start = start;
imageWarp.stop = stop;
imageWarp.isActive = () => isActive;

document.addEventListener(EVENT_INFECTION_CURED, () => stop({notify: true}));
document.addEventListener(EVENT_INTENSITY_CHANGED, (event) => {
    if (event.detail.intensity === 0) stop({notify: true});
});

export {imageWarp};