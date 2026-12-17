const GLITCH_SETTINGS = {
    minDelay: 5000,
    maxDelay: 10000,
    glitchDuration: 150,
};

const glitchLinks = document.querySelectorAll('.truth-glitch');

glitchLinks.forEach(link => {
    const originalText = link.textContent;
    const glitchText = link.dataset.glitchText;

    function glitchOnce() {
        link.textContent = glitchText;
        link.classList.add('timeline-glitch');

        setTimeout(() => {
            link.textContent = originalText;
            link.classList.remove('timeline-glitch');
            scheduleNext();
        }, GLITCH_SETTINGS.glitchDuration);
    }

    function scheduleNext() {
        const range = GLITCH_SETTINGS.maxDelay - GLITCH_SETTINGS.minDelay;
        const wait = GLITCH_SETTINGS.minDelay + Math.random() * range;
        setTimeout(glitchOnce, wait);
    }

    scheduleNext();
});