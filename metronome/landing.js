// Every app screenshot on the page follows the theme picked under "Seven looks".
// Files are assets/shots/<tool>-<theme>-<language>.jpg, taken in the iOS simulator.
(() => {
  const root = document.documentElement;
  const shots = document.querySelectorAll('[data-shot]');
  const hero = document.getElementById('hero-shot');
  const toolButtons = document.querySelectorAll('[data-tool]');
  const themeButtons = document.querySelectorAll('[data-set-theme]');

  const press = (buttons, chosen) => buttons.forEach((b) => b.setAttribute('aria-pressed', b === chosen));
  const show = (img) => {
    const folder = img.getAttribute('src').replace(/[^/]*$/, '');
    img.src = `${folder}${img.dataset.shot}-${root.dataset.theme}-${root.lang}.jpg`;
  };

  toolButtons.forEach((b) => b.addEventListener('click', () => {
    press(toolButtons, b);
    hero.dataset.shot = b.dataset.tool;
    hero.alt = b.dataset.alt;
    show(hero);
  }));

  themeButtons.forEach((b) => b.addEventListener('click', () => {
    press(themeButtons, b);
    root.dataset.theme = b.dataset.setTheme;
    shots.forEach(show);
  }));
})();
