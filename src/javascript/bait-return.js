import { EVENT_BAIT_REMOVED, UNLOCKED_FLAG_KEY } from "./managers/effect-config.js";

const CONVERSATION_LOG_URL = './conversation-log.html';
const RETURN_DELAY_MS = 0;

document.addEventListener(EVENT_BAIT_REMOVED, () => {
    try {
        localStorage.setItem(UNLOCKED_FLAG_KEY, 'true');
    } catch (error) {
        console.error('could not save convo flag', error);
    }

    setTimeout(() => {
        window.location.href = CONVERSATION_LOG_URL;
    }, RETURN_DELAY_MS);
}, {once: true});