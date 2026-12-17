// Reveal sections and their parts as they scroll into view.
(function () {
  // Background line drift (SMIL) only runs when motion is allowed.
  if (!document.documentElement.classList.contains('anim')) {
    document.querySelectorAll('svg.rt-bg').forEach(function (svg) { if (svg.pauseAnimations) svg.pauseAnimations(); });
  }
  var targets = document.querySelectorAll('.rt-section, .rv, .rt-pipe');
  if (!document.documentElement.classList.contains('anim') || !('IntersectionObserver' in window)) {
    targets.forEach(function (el) { el.classList.add('is-in'); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
    });
  }, { threshold: 0.18, rootMargin: '0px 0px -8% 0px' });
  targets.forEach(function (el) { io.observe(el); });
})();
