// The welcome film: decides before first paint whether it plays (once per visit, never with reduced motion),
// then loads the film that fits the screen. Plain script, because the page policy allows only same-origin scripts.
// The film is only downloaded when it is going to play, and the page is never held up by it.
(function () {
  var root = document.documentElement;
  var skip = false;
  try {
    skip = matchMedia('(prefers-reduced-motion: reduce)').matches || sessionStorage.getItem('ch-intro') === '1';
    sessionStorage.setItem('ch-intro', '1');
  } catch (e) {}
  if (skip) { root.classList.add('no-intro'); return; }

  var leaving = false;
  function end() { root.classList.add('no-intro'); }
  function leave() {
    if (leaving) return;
    leaving = true;
    root.classList.add('intro-leaving');
    setTimeout(end, 700);
  }
  document.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('.intro-skip')) end(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') end(); });

  document.addEventListener('DOMContentLoaded', function () {
    var film = document.querySelector('.intro-film');
    if (!film) return end();
    // Slow network: if the film has not started in 3 seconds, go straight to the page.
    var wait = setTimeout(leave, 3000);
    film.addEventListener('playing', function () { clearTimeout(wait); setTimeout(leave, 7000); }, { once: true });
    film.addEventListener('timeupdate', function () {
      film.parentNode.style.setProperty('--at', String(film.currentTime / (film.duration || 5)));
      if (film.duration && film.currentTime > film.duration - 0.15) leave();
    });
    film.addEventListener('ended', leave);
    film.addEventListener('error', leave);
    film.muted = true;
    film.src = film.getAttribute(matchMedia('(max-aspect-ratio: 3/4)').matches ? 'data-tall' : 'data-wide');
    var started = film.play();
    if (started) started.catch(leave); // autoplay refused (battery saver and the like)
  });
})();
