// Single source of truth for the site navigation.
// Each page includes <script src="js/nav.js"></script> where the nav should appear.
(function () {
  const pages = [
    ['index.html', 'Home'],
    ['vis4dh2027.html', '#VIS4DH2027'],
    // ['cfp.html', 'CfP'],
    // ['schedule.html', 'Schedule'],
    // ['invitedtalks.html', 'Capstone'],
    // ['accepted.html', 'Accepted Contributions'],
    ['committee.html', 'Organizers'],
    ['labtalks.html', 'VIS4DH Labs'],
    ['archives.html', 'Archives'],
  ];

  const current = location.pathname.split('/').pop() || 'index.html';
  const link = (href, label) =>
    `<a class="c-navigation__item${href === current ? ' is-active' : ''}" href="${href}"${href === current ? ' aria-current="page"' : ''}>${label}</a>`;

  document.currentScript.insertAdjacentHTML('afterend', `
    <nav class="c-navigation c-menu">
      <div class="persistent-menu">
        <a class="c-navigation__brand" href="index.html" aria-label="VIS4DH home">
          <img src="assets/images/logo/visdh-logo-white.svg" alt="VIS4DH" width="936" height="559">
        </a>
        <a class="menu-button" href="#">Menu</a>
      </div>
      <div class="menu">
        ${pages.map(([href, label]) => link(href, label)).join('\n        ')}
      </div>
    </nav>`);

  const nav = document.querySelector('.c-menu');
  nav.querySelector('.menu-button').addEventListener('click', (e) => {
    e.preventDefault();
    nav.classList.toggle('menu-show');
  });
})();
