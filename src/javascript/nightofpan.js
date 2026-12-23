document.querySelectorAll('.sidebar-btn').forEach(button => {
    button.addEventListener('click', () => {
        const targetId = button.getAttribute('data-target');
        

        document.querySelectorAll('.content-page').forEach(page => {
            page.style.display = 'none';
        });


        const targetPage = document.getElementById(targetId);
        if (targetPage) {
            targetPage.style.display = 'block';
        }
    });
});

const audio = document.getElementById('music-track');
const button = document.getElementById('music-player');

button.addEventListener('click', () => {
    if (audio.paused) {
        audio.play();
    } else {
        audio.pause();
    }
})

audio.addEventListener('play', () => {
    button.src = "../assets/images/music_button_on.png";
})

audio.addEventListener('pause', () => {
    button.src = "../assets/images/music_button_pause.png";
})
const CLICKED_MS = 250;
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const enterButton = document.getElementById('overlay-button');

function showClicked(element) {
    element.classList.add('is-clicked');
    setTimeout(() => element.classList.remove('is-clicked'), CLICKED_MS);
}

enterButton.addEventListener('click', event => {
    event.stopImmediatePropagation();
    enterButton.classList.add('is-clicked');
    setTimeout(() => {
        document.getElementById('modular-overlay').remove();
        document.body.classList.remove('no-scroll');
    }, reducedMotion.matches ? 0 : CLICKED_MS);
}, true);

document.querySelector('.guestbook-btn').addEventListener('click', event => {
    showClicked(event.currentTarget);
    document.querySelectorAll('.content-page').forEach(page => {
        page.style.display = 'none';
    });
    document.getElementById('guestbook-content').style.display = 'block';
});

window.addEventListener('pageshow', audio.play());