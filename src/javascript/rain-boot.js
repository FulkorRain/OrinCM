if (sessionStorage.getItem('rain-transition')) {
    var style = document.createElement('style');
    style.id = 'rain-hide';
    style.textContent = 'html{background:#05070a}body{visibility:hidden}';
    document.head.appendChild(style);
    setTimeout(function () {
        style.remove();
    }, 4000);
}
