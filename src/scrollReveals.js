// Content stays visible unless an observer can progressively reveal it.
export function setupScrollReveals(root = document) {
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const targets = [...root.querySelectorAll('.featured-card, .home-next, .layout-preview, .project-card, .experience-entry, .role-rail, .role-detail, .hobbies-block, .credential, .skill-group, .principles > div, .about-copy, .fact-card, .project')];
  let observer;
  const show = node => {
    node.classList.remove('reveal-pending');
    observer?.unobserve(node);
  };
  const update = () => {
    observer?.disconnect();
    targets.forEach(show);
    if (motion.matches || !('IntersectionObserver' in window)) return;
    observer = new IntersectionObserver(entries => {
      entries.forEach(entry => { if (entry.isIntersecting) show(entry.target); });
    }, { rootMargin: '0px 0px -24px 0px' });
    targets.forEach(node => {
      node.classList.add('scroll-reveal');
      if (node.getBoundingClientRect().top >= window.innerHeight) {
        node.classList.add('reveal-pending');
        observer.observe(node);
      }
    });
  };
  const onFocus = event => targets.forEach(node => {
    if (node.contains(event.target)) show(node);
  });
  update();
  motion.addEventListener('change', update);
  root.addEventListener('focusin', onFocus);
  return () => {
    observer?.disconnect();
    targets.forEach(node => node.classList.remove('reveal-pending', 'scroll-reveal'));
    motion.removeEventListener('change', update);
    root.removeEventListener('focusin', onFocus);
  };
}
