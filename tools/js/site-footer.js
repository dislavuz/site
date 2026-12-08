(function () {
  const script = document.currentScript;
  if (!script || !script.src) return;

  const stylesheetUrl = new URL('../css/site-footer.css', script.src).href;

  if (!document.querySelector('link[data-unified-footer-styles]')) {
    const stylesheet = document.createElement('link');
    stylesheet.rel = 'stylesheet';
    stylesheet.href = stylesheetUrl;
    stylesheet.dataset.unifiedFooterStyles = '';
    document.head.appendChild(stylesheet);
  }

  const footer = document.querySelector('footer');
  if (!footer) return;

  footer.className = 'site-footer';
  footer.removeAttribute('style');
  footer.dataset.unifiedFooter = '';

  const root = document.documentElement;
  const explicitTheme = root.getAttribute('data-theme') ||
    (root.classList.contains('light-theme') ? 'light' : '') ||
    (root.classList.contains('dark-theme') ? 'dark' : '');

  if (!explicitTheme) {
    const bodyColor = getComputedStyle(document.body).backgroundColor;
    const channels = bodyColor.match(/[\d.]+/g);
    if (channels && channels.length >= 3) {
      const red = Number(channels[0]);
      const green = Number(channels[1]);
      const blue = Number(channels[2]);
      const luminance = (0.2126 * red + 0.7152 * green + 0.0722 * blue) / 255;
      footer.dataset.footerTheme = luminance > 0.62 ? 'light' : 'dark';
    }
  }

  footer.innerHTML = `
    <div class="site-footer-actions" aria-label="Контакты">
      <a class="site-footer-action" href="tel:+998901148465">Позвонить</a>
      <a class="site-footer-action" href="https://telegram.me/alexbotuz" target="_blank" rel="noopener noreferrer">Написать</a>
    </div>
    <div class="site-footer-meta">
      <div class="site-footer-meta-inner">
        <svg class="site-footer-developer-icon" viewBox="0 0 24 24" aria-hidden="true">
          <g fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
            <path d="M2 12C2 8.22876 2 6.34315 3.17157 5.17157C4.34315 4 6.22876 4 10 4H14C17.7712 4 19.6569 4 20.8284 5.17157C22 6.34315 22 8.22876 22 12C22 15.7712 22 17.6569 20.8284 18.8284C19.6569 20 17.7712 20 14 20H10C6.22876 20 4.34315 20 3.17157 18.8284C2 17.6569 2 15.7712 2 12Z"></path>
            <path d="M9 12.5C7.61929 12.5 6.5 11.3807 6.5 10C6.5 8.61929 7.61929 7.5 9 7.5C10.3807 7.5 11.5 8.61929 11.5 10C11.5 11.3807 10.3807 12.5 9 12.5ZM9 12.5C11.2091 12.5 13 14.2909 13 16.5M9 12.5C6.79086 12.5 5 14.2909 5 16.5"></path>
            <path d="M15 9H19"></path>
            <path d="M15 12H19"></path>
          </g>
        </svg>
        <span class="site-footer-developer-full">Разработчик: Фролов Вячеслав</span>
        <span class="site-footer-developer-short">Разработчик: Ф. Вячеслав</span>
      </div>
    </div>
  `;
})();
