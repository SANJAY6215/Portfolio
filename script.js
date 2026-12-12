// Fade sections up as they scroll into view.
const items = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window) {
  // The "js" class turns the hidden starting state on.
  document.documentElement.classList.add('js');

  const watcher = new IntersectionObserver(entries => {
    let order = 0; // small delay between items that appear together
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const item = entry.target;
      item.style.transitionDelay = order++ * 90 + 'ms';
      item.classList.add('show');
      watcher.unobserve(item);
    });
  });

  items.forEach(item => watcher.observe(item));
}
