const pageGlitchDelayMs = 2000;
const pageGlitchPlayDurationMs = 1500;
const jumpscareRedirectUrl = "../404pages/jumpscare-404.html";
const obituariesUrl = "../hartsorngazette.html#obituaries";

let pageGlitchStartTimeoutId = null;
let pageGlitchEndTimeoutId = null;

function startPageGlitch() {
    document.body.classList.add("page-glitch-active");
    pageGlitchEndTimeoutId = setTimeout(() => {
        if (new URLSearchParams(window.location.search).get("to") === "obituaries") {
            window.location.replace(obituariesUrl);
        } else {
            window.location.href=jumpscareRedirectUrl;
        }
    }, pageGlitchPlayDurationMs);
}

function schedulePageGlitch() {
    pageGlitchStartTimeoutId = setTimeout(startPageGlitch, pageGlitchDelayMs);
}

function stopPageGlitch() {
    if (pageGlitchStartTimeoutId !== null) {
        clearTimeout(pageGlitchStartTimeoutId);
        pageGlitchStartTimeoutId = null;
    }

    if (pageGlitchEndTimeoutId !== null) {
        clearTimeout(pageGlitchEndTimeoutId);
        pageGlitchEndTimeoutId = null;
    }
}

document.addEventListener("DOMContentLoaded", schedulePageGlitch);
window.addEventListener("beforeunload", stopPageGlitch, {once: true})