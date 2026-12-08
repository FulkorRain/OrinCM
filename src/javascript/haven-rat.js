const DANCE_MS = 6440;
const RUN_WIDTHS_PER_SECOND = 1.4;
const RAT_SIDE_PADDING = 200;

const track = document.querySelector('.rat-track');
const rat = track.querySelector('.rat-runner');

function dance(side) {
    if (!rat.isConnected) return;
    rat.dataset.pose = 'dance';
    setTimeout(run, DANCE_MS, side === 'left' ? 'right' : 'left');
}

function run(side) {
    if (!rat.isConnected) return;
    const target = side === 'left' ? 0 : track.clientWidth - rat.offsetWidth;
    const distance = Math.abs(target - rat.offsetLeft);
    const duration = distance / (rat.offsetWidth * RUN_WIDTHS_PER_SECOND) * 1000;

    rat.dataset.pose = side;
    rat.style.transition = `left ${duration}ms linear`;
    rat.style.left = side === 'left' ? '0px' : 'calc(100% - var(--rat-width))';
    setTimeout(dance, duration, side);
}

run('left');
