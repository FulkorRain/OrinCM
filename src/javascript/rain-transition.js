const TEXTURE_SRC = new URL('../assets/images/rain_texture.png', import.meta.url).href;
const FLAG = 'rain-transition';
const COLOR = [5, 7, 10];
const COVER_MS = 750;
const REVEAL_MS = 950;
const RESOLUTION = 0.5;
const FALL_SPEED = 700;
const TILE = 512;

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

let canvas = null;
let context = null;
let frame = null;
let busy = false;
let texturePromise = null;

function loadTexture() {
    if (!texturePromise) {
        texturePromise = new Promise(resolve => {
            const image = new Image();
            image.onload = () => {
                const source = document.createElement('canvas');
                source.width = TILE;
                source.height = TILE;
                const sourceContext = source.getContext('2d');
                sourceContext.drawImage(image, 0, 0, TILE, TILE);
                const pixels = sourceContext.getImageData(0, 0, TILE, TILE).data;
                const luminance = new Uint8Array(TILE * TILE);
                for (let i = 0; i < luminance.length; i++) luminance[i] = pixels[i * 4];
                resolve(luminance);
            };
            image.onerror = () => resolve(null);
            image.src = TEXTURE_SRC;
        });
    }
    return texturePromise;
}

function ensureCanvas() {
    if (canvas) return;
    canvas = document.createElement('canvas');
    canvas.width = Math.ceil(window.innerWidth * RESOLUTION);
    canvas.height = Math.ceil(window.innerHeight * RESOLUTION);
    canvas.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;z-index:2147483000;';
    context = canvas.getContext('2d');
    document.body.appendChild(canvas);
}

function removeCanvas() {
    if (canvas) canvas.remove();
    canvas = null;
    context = null;
}

function paint(luminance, progress, offset, reveal) {
    const { width, height } = canvas;
    const image = context.createImageData(width, height);
    const data = image.data;
    for (let y = 0; y < height; y++) {
        const row = (((y - Math.floor(offset)) % TILE) + TILE) % TILE;
        const rise = progress * 1.7 - 0.5 * (y / height);
        for (let x = 0; x < width; x++) {
            const v = luminance[row * TILE + (x % TILE)] / 255;
            const threshold = (1 - v * 0.85) * 0.9;
            let covered = (rise - threshold) * 6;
            covered = covered < 0 ? 0 : covered > 1 ? 1 : covered;
            const alpha = reveal ? 1 - covered : covered;
            const i = (y * width + x) * 4;
            data[i] = COLOR[0];
            data[i + 1] = COLOR[1];
            data[i + 2] = COLOR[2];
            data[i + 3] = alpha * 255;
        }
    }
    context.putImageData(image, 0, 0);
}

function animate(luminance, duration, reveal) {
    return new Promise(resolve => {
        const start = performance.now();
        const step = now => {
            const progress = Math.min(1, (now - start) / duration);
            paint(luminance, progress, ((now - start) / 1000) * FALL_SPEED, reveal);
            if (progress < 1) {
                frame = requestAnimationFrame(step);
            } else {
                frame = null;
                resolve();
            }
        };
        frame = requestAnimationFrame(step);
    });
}

export async function cover() {
    const luminance = await loadTexture();
    if (!luminance || reducedMotion.matches) return;
    ensureCanvas();
    await animate(luminance, COVER_MS, false);
}

export async function reveal() {
    const luminance = await loadTexture();
    if (luminance && !reducedMotion.matches) {
        ensureCanvas();
        await animate(luminance, REVEAL_MS, true);
    }
    removeCanvas();
}

export async function play(middle) {
    if (busy) {
        await middle();
        return;
    }
    busy = true;
    try {
        await cover();
        await middle();
        await reveal();
    } finally {
        busy = false;
    }
}

export async function go(url) {
    if (busy) return;
    busy = true;
    if (!reducedMotion.matches) sessionStorage.setItem(FLAG, '1');
    await cover();
    window.location.href = url;
}

document.addEventListener('click', event => {
    const link = event.target.closest('a[data-rain-transition]');
    if (!link || event.defaultPrevented || event.button !== 0) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || link.target === '_blank') return;
    event.preventDefault();
    go(link.href);
});

window.addEventListener('pageshow', event => {
    if (event.persisted) {
        busy = false;
        removeCanvas();
    }
});

async function arrive() {
    const luminance = await loadTexture();
    sessionStorage.removeItem(FLAG);
    const hide = document.getElementById('rain-hide');
    if (!luminance || reducedMotion.matches) {
        if (hide) hide.remove();
        return;
    }
    busy = true;
    ensureCanvas();
    paint(luminance, 0, 0, true);
    if (hide) hide.remove();
    if (document.readyState !== 'complete') {
        await new Promise(resolve => {
            window.addEventListener('load', resolve, { once: true });
            setTimeout(resolve, 1500);
        });
    }
    await reveal();
    busy = false;
}

if (sessionStorage.getItem(FLAG)) arrive();
