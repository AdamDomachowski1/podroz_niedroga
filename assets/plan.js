// Day card voice switch: each card changes independently.
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

document.querySelectorAll('.day[data-switch]').forEach((day) => {
  const buttons = day.querySelectorAll('.day-switch button');

  buttons.forEach((button) => {
    button.addEventListener('click', () => {
      if (button.getAttribute('aria-pressed') === 'true') return;

      const side = button.dataset.side;
      const startHeight = day.offsetHeight;

      buttons.forEach((b) => b.setAttribute('aria-pressed', String(b === button)));
      day.querySelectorAll('.side').forEach((panel) => {
        const isActive = panel.dataset.for === side;
        panel.hidden = !isActive;
        panel.classList.toggle('is-entering', isActive);
      });
      day.classList.toggle('is-impressions', side === 'impressions');

      if (reducedMotion.matches) return;
      day.style.overflow = 'hidden';
      day.animate(
        { height: [`${startHeight}px`, `${day.offsetHeight}px`] },
        { duration: 350, easing: 'cubic-bezier(.4,0,.2,1)' }
      ).finished.finally(() => {
        day.style.overflow = '';
      });
    });
  });
});
