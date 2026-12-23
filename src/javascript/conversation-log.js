import { EVENT_BAIT_REMOVED, UNLOCKED_FLAG_KEY } from "./managers/effect-config.js";

const STORAGE_KEY = 'conversationFixed';

const REDIRECT_URL = './nuhorizons.html';

const DISTORTION_DURATION_MS = 5000;

const DISTORTION_TICK_MS = 70;

const GLITCH_CHARS = '!@#$%^&*<>/\\|~▓▒░';

const DISTORT_TRIGGER_THRESHOLD = 0.1;

const UNLOCKED_READ_DURATION_MS = 15000;

let isUnlocked = false;
let distortionTimers = null;

const SOUND_ID = "mall-music";
const SOUND_VOLUME = 0.35;

const NORMAL_MESSAGES = [
  { speaker: 'Vic78', text: 'Hey are you around?' },
  { speaker: 'Vic78', text: 'Not sure if I’m in the right place' },
  { speaker: 'ambr051a', text: 'So excited for you!!' },
  { speaker: 'ambr051a', text: 'I promise you won’t have to put up with all that internship bullshit anymore' },
  { speaker: 'Vic78', text: 'I do still want to do journalism but' },
  { speaker: 'Vic78', text: 'Gotta eat lol' },
  { speaker: 'Vic78', text: 'Thank you. I really appreciate you finding me this job' },
  { speaker: 'ambr051a', text: 'Of course girl, you know I got your back' },
  { speaker: 'ambr051a', text: 'Always' },
  { speaker: 'Vic78', text: 'Kinda ironic lol, that correspondent job where I did all that human interest crap, they had me cover this exact mall’s grand opening' },
  { speaker: 'Vic78', text: 'Now I’m workin a desk here lol' },
  { speaker: 'Vic78', text: 'Place is way bigger than I remember' },
  { speaker: 'Vic78', text: 'Just a bit weirded out, there’s literally like nobody here' },
  { speaker: 'ambr051a', text: 'Yeah tbh it’s not a very lively place' },
  { speaker: 'ambr051a', text: 'but it is very peaceful most of the time' },
  { speaker: 'Vic78', text: 'Okay just kinda worried I was in the wrong place. Codes they sent me let me get into the office and log in on this computer, but there’s literally nobody, no manager, no cleaning staff..' },
  { speaker: 'Vic78', text: 'Place always kinda weirds me out too, back when I covered the opening' },
  { speaker: 'Vic78', text: 'I remember the smell too' },
  { speaker: 'Vic78', text: 'Read some weird shit online about the architect Dorian or whatever' },
  { speaker: 'Vic78', text: 'Like he built it as a shrine for his daughter or something' },
  { speaker: 'ambr051a', text: 'Tomb' },
  { speaker: 'ambr051a', text: 'Yeah super weird guy' },
  { speaker: 'ambr051a', text: 'I heard some stuff too, like he was into some Egyptian mystical junk' },
  { speaker: 'ambr051a', text: 'Apparently his company Nu Frontiers referred to the Egyptian god Nu who represents cosmic waters or something like that. Very demanding about what materials the builders used' },
  { speaker: 'ambr051a', text: 'Sounds hella annoying to work for lol' },
  { speaker: 'Vic78', text: 'Yeah no kidding lol' },
  { speaker: 'Vic78', text: 'I hope my supervisor doesn’t make me convert to Egyptology or whatever' },
  { speaker: 'Vic78', text: 'Anyway thanks, I guess I should try and figure out what my new job actually is here lol' },
  { speaker: 'Vic78', text: 'Getting in my own head I guess' },
  { speaker: 'ambr051a', text: 'I’ve missed you' },
  { speaker: 'Vic78', text: 'Me too' },
  { speaker: 'ambr051a', text: 'I’m sorry things ended with us how they did' },
  { speaker: 'ambr051a', text: 'I should have given you explanation for why I was shutting you out' },
  { speaker: 'Vic78', text: '…' },
  { speaker: 'Vic78', text: 'Why are you telling me this four years later?' },
  { speaker: 'Vic78', text: 'You know I would have done anything for you Ams.' },
  { speaker: 'Vic78', text: 'You wouldn’t even let me meet your parents' },
  { speaker: 'Vic78', text: 'I thought you just got bored of us or something' },
  { speaker: 'ambr051a', text: 'I know, I’m so sorry, but I couldn’t' },
  { speaker: 'ambr051a', text: 'I love you so much' },
  { speaker: 'Vic78', text: 'Then why??' },
  { speaker: 'ambr051a', text: 'I got sick' },
  { speaker: 'Vic78', text: 'Sick like how?' },
  { speaker: 'ambr051a', text: 'Cancer' },
  { speaker: 'ambr051a', text: 'Spinal. It had metastasized when they found it' },
  { speaker: 'Vic78', text: 'Why the fuck didn’t you tell me?' },
  { speaker: 'Vic78', text: 'Are you okay?' },
  { speaker: 'Vic78', text: 'You know I would have stayed with you' },
  { speaker: 'ambr051a', text: 'Yes exactly' },
  { speaker: 'ambr051a', text: 'What we had meant everything to me, but you deserve so much more' },
  { speaker: 'Vic78', text: 'I deserved the truth, Ams' },
  { speaker: 'Vic78', text: 'All those awful years of media internships, I thought you secretly hated me' },
  { speaker: 'ambr051a', text: 'I’m sorry I pushed you away' },
  { speaker: 'ambr051a', text: 'I wasn’t thinking straight' },
  { speaker: 'ambr051a', text: 'My dad overreacted so hard, he had me taking all this weird alternative shit' },
  { speaker: 'ambr051a', text: 'Like pine needles' },
  { speaker: 'ambr051a', text: 'Messing with my head, I can think so much more clearly now' },
  { speaker: 'ambr051a', text: 'Literally had me drinking wood varnish at one point' },
  { speaker: 'ambr051a', text: 'I didn’t want our relationship to be like that' },
  { speaker: 'Vic78', text: 'Wait he made you drink what?' },
  { speaker: 'ambr051a', text: 'He wanted to preserve me, keep me stable until the mouth-opening ritual' }
];

const DISTORTABLE_MESSAGES = [
  { speaker: 'ambr051a', text: 'I don’t think it worked though' },
  { speaker: 'ambr051a', text: 'I’m not like who I was when we were together' },
  { speaker: 'Vic78', text: 'Wait slow down, you’re scaring me Ams' },
  { speaker: 'Vic78', text: 'What did your dad do to you?' },
  { speaker: 'ambr051a', text: 'I’m scared too' },
  { speaker: 'ambr051a', text: 'Dorian wanted to keep me safe forever with this place' },
  { speaker: 'Vic78', text: 'Your dad is Dorian, as in Dorian Stader??' },
  { speaker: 'ambr051a', text: 'But I think it preserved the cancer too' },
  { speaker: 'Vic78', text: 'Are you okay? Where are you living now?' },
  { speaker: 'Vic78', text: 'Are you back home?' },
  { speaker: 'ambr051a', text: 'I’m here Vic' },
  { speaker: 'ambr051a', text: 'I’m okay now' },
  { speaker: 'ambr051a', text: 'I’m home now that you’re here with me' },
  { speaker: 'ambr051a', text: 'After you left, I tried to find normality' },
  { speaker: 'ambr051a', text: 'Dad always wanted me to work for the company, but I couldn’t make myself do it' },
  { speaker: 'ambr051a', text: 'Couldn’t make myself be subsumed like that' },
  { speaker: 'ambr051a', text: 'Live in a little box' },
  { speaker: 'ambr051a', text: 'I don’t have limits like that anymore' },
  { speaker: 'ambr051a', text: 'I can explore and be who I really am' },
  { speaker: 'ambr051a', text: 'I felt so lonely for so long' },
  { speaker: 'ambr051a', text: 'I thought it would be easier for both of us after you went away' },
  { speaker: 'ambr051a', text: 'But I was wrong' },
  { speaker: 'ambr051a', text: 'I was so lonely' },
  { speaker: 'ambr051a', text: 'Maybe I just don’t know when or how to end things' },
  { speaker: 'ambr051a', text: 'But I’m so happy that you’re here with me now' },
  { speaker: 'ambr051a', text: 'Maybe some things don’t have to end? :)' },
  { speaker: 'ambr051a', text: '<3' }
];

function playSound() {
    const sound = document.getElementById(SOUND_ID);
    if (!sound) return;
    try {
        sound.volume = SOUND_VOLUME;
        sound.currentTime = 0;
        const playPromise = sound.play();
        if (playPromise) {
            playPromise.catch((error) => {
                console.error("mall music could not play", error);
            });
        }
    } catch (error) {
        console.error("mall music error:", error);
    }
}

function buildMessageElement(msg) {
  const line = document.createElement('p');
  line.className = 'message-line';

  const speakerSpan = document.createElement('span');
  speakerSpan.className = `speaker-${msg.speaker}`;
  speakerSpan.textContent = `${msg.speaker}: `;

  line.appendChild(speakerSpan);
  line.appendChild(document.createTextNode(msg.text));

  return line;
}

function renderMessages(messages, container) {
  const fragment = document.createDocumentFragment();
  messages.forEach(msg => fragment.appendChild(buildMessageElement(msg)));
  container.appendChild(fragment);
}


function scrambleOnce(zone) {
  const lines = zone.querySelectorAll('.message-line');

  lines.forEach(line => {
    if (!line.dataset.original) {
      line.dataset.original = line.textContent;
    }

    const chars = [...line.dataset.original];
    const scrambled = chars
      .map(char => {
        if (char === ' ') return ' ';
        const shouldScramble = Math.random() < 0.5;
        return shouldScramble
          ? GLITCH_CHARS[Math.floor(Math.random() * GLITCH_CHARS.length)]
          : char;
      })
      .join('');

    line.textContent = scrambled;
  });
}

function runDistortionThenRedirect(zone, logEl) {
  zone.classList.remove('pre-reveal');
  zone.classList.add('distort-active');
  logEl.classList.add('distort-active-bg');

  playSound();

  const scrambleInterval = setInterval(() => scrambleOnce(zone), DISTORTION_TICK_MS);

  const redirectTimeout = setTimeout(() => {
    clearInterval(scrambleInterval);
    window.location.href = REDIRECT_URL;
  }, DISTORTION_DURATION_MS);

  distortionTimers = {scrambleInterval, redirectTimeout};
}

function runUnlockedReadThenRedirect(zone, logEl) {
  zone.classList.remove('pre-reveal', 'distort-active');
  logEl.classList.remove('distort-active-bg');

  zone.replaceChildren();
  renderMessages(DISTORTABLE_MESSAGES, zone);
  setTimeout(() => {
    window.location.href = REDIRECT_URL;
  }, UNLOCKED_READ_DURATION_MS);
}

function unlock(zone, logEl) {
  if (isUnlocked) return;
  isUnlocked = true;

  if (distortionTimers) {
    clearInterval(distortionTimers.scrambleInterval);
    clearTimeout(distortionTimers.redirectTimeout);
    distortionTimers = null;
    runUnlockedReadThenRedirect(zone, logEl);
  }
}

function consumeUnlockedFlag() {
  try {
    const hasKey = localStorage.getItem(UNLOCKED_FLAG_KEY) === 'true';
    localStorage.removeItem(UNLOCKED_FLAG_KEY);
    return hasKey;
  } catch (error) {
    return false;
  }
}

function init() {
  const logContainer = document.getElementById('conversationLog');
  const isFixed = localStorage.getItem(STORAGE_KEY) === 'true';

  renderMessages(NORMAL_MESSAGES, logContainer);

  const distortZone = document.createElement('div');
  distortZone.id = 'distortZone';
  logContainer.appendChild(distortZone);

  renderMessages(DISTORTABLE_MESSAGES, distortZone);

  if (isFixed) {
    return;
  }

  isUnlocked = consumeUnlockedFlag();

  document.addEventListener(EVENT_BAIT_REMOVED, () => unlock(distortZone, logContainer));

  distortZone.classList.add('pre-reveal');

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        observer.unobserve(distortZone);
        if (isUnlocked) {
          runUnlockedReadThenRedirect(distortZone, logContainer);
        } else {
          runDistortionThenRedirect(distortZone, logContainer);
        }
      }
    });
  }, { threshold: DISTORT_TRIGGER_THRESHOLD });

  observer.observe(distortZone);
}

document.addEventListener('DOMContentLoaded', init);