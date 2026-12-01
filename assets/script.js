// Scroll story: as each chapter reaches the middle of the screen, the stage behind it changes scene,
// the chapter's text fades in, and the dot for that chapter lights up.
const story = document.querySelector('.story');
const steps = story ? [...story.querySelectorAll('.step')] : [];

if (steps.length && 'IntersectionObserver' in window) {
  const watch = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      e.target.classList.add('on');
      story.dataset.scene = e.target.dataset.scene;
      story.dataset.step = String(steps.indexOf(e.target));
    }
  }, { rootMargin: '-45% 0px -45% 0px' });
  steps.forEach((s) => watch.observe(s));
} else {
  steps.forEach((s) => s.classList.add('on'));
}
