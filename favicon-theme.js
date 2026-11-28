(() => {
    const base = new URL(
        './assets/',
        document.currentScript.src
    );

    const theme = window.matchMedia(
        '(prefers-color-scheme: dark)'
    );

    let currentColor = null;

    function updateFavicon() {
        const color = theme.matches ? 'dark' : 'light';

        if (color === currentColor) return;

        currentColor = color;

        document.querySelectorAll('link[rel~="icon"]')
            .forEach(link => link.remove());

        const icon = document.createElement('link');

        icon.rel = 'icon';
        icon.type = 'image/png';
        icon.setAttribute('sizes', '64x64');

        icon.href = new URL(
            `signature-${color}-64.png?v=7&t=${Date.now()}`,
            base
        ).href;

        document.head.appendChild(icon);
    }

    updateFavicon();

    if (theme.addEventListener) {
        theme.addEventListener('change', updateFavicon);
    } else {
        theme.addListener(updateFavicon);
    }

    window.addEventListener('focus', updateFavicon);
    window.addEventListener('pageshow', updateFavicon);

    document.addEventListener(
        'visibilitychange',
        updateFavicon
    );
})();
