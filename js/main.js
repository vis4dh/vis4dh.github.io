// Site scripts
(function () {
  const explore = document.querySelector('.c-home__explore');
  if (!explore) return;

  function updateExploreVisibility() {
    explore.hidden = window.scrollY > 0;
  }

  window.addEventListener('scroll', updateExploreVisibility, { passive: true });
  window.addEventListener('pageshow', updateExploreVisibility);
  updateExploreVisibility();
})();
