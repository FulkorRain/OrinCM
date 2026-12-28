const IMAGE_SELECTOR = ".amber-image";
const TRIGGER_FROM_PAGE = "jumpscare-404";
const START_DELAY = 1500;
const IMAGE_FOLDER = "../../public/images/";

const SEQUENCE = [
    {file: "amber_photo_1.5.png", hold: 100, sound: "amber-noise"},
    {file: "amber_photo_2.png", hold: 300, sound: null},
];

const ONLY_ONCE_PER_SESSION = false;
const SESSION_KEY = "bulletinEffectPlayed";

const image = document.querySelector(IMAGE_SELECTOR);
const normalSrc = image ? image.getAttribute('src') : null;
let effectTimer = null;

const SOUND_VOLUME = 1.0;

const steps = normalSrc ? SEQUENCE.map((step) => ({
    src: IMAGE_FOLDER + step.file,
    hold: step.hold,
    sound: step.sound
})) : [];

steps.forEach((step) => {
    const preload = new Image();
    preload.src = step.src;
});

function playSound(soundId) {
    if (!soundId) return;
    const sound = document.getElementById(soundId);
    if (!sound) return;

    try {
        sound.volume = SOUND_VOLUME;
        sound.currentTime = 0;
        const playPromise = sound.play();
        if (playPromise) {
            playPromise.catch((error) => {
                console.error("sound could not play:", soundId, error);
            });
        }
    } catch (error) {
        console.error("sound error:", soundId, error);
    }
}

function cameFromTriggerPage() {
    if (!document.referrer) return false;
    return document.referrer.includes(TRIGGER_FROM_PAGE);
}

function alreadyPlayed() {
    if (!ONLY_ONCE_PER_SESSION) return false;
    try {
        return sessionStorage.getItem(SESSION_KEY) === "true";
    } catch (error) {
        return false;
    }
}

function markPlayed() {
    if (!ONLY_ONCE_PER_SESSION) return;
    try {
        sessionStorage.setItem(SESSION_KEY, "true");
    } catch (error) {
        console.error("could not mark as played", error);
    }
}

function showStep(index) {
    try {
        if (index < steps.length) {
            image.src = steps[index].src;
            playSound(steps[index].sound);
            effectTimer = setTimeout(() => showStep(index+1), steps[index].hold);
        } else {
            image.src = normalSrc;
            effectTimer = null;
        }
    } catch (error) {
        console.error("effect error (showStep", error);
        image.src = normalSrc;
        effectTimer = null;
    }
}

function playImageEffect() {
    if (!image || steps.length === 0) return;
    if (!cameFromTriggerPage() || alreadyPlayed()) return;

    markPlayed();
    effectTimer = setTimeout(() => showStep(0), START_DELAY);
}

function stopEffect() {
    clearTimeout(effectTimer);
    effectTimer = null;
    if (image && normalSrc) image.src = normalSrc;
}

playImageEffect();
window.addEventListener("beforeunload", stopEffect);