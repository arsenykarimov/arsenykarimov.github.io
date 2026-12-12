const menu = document.querySelector('.menu');
const menuIcon = document.querySelector('.menu-icon');

let opened = false;
let menuWasUsed = false;

const autoOpenTimer = setTimeout(() => {
  if (menuWasUsed || opened) {
    return;
  }

  menu.classList.add('menu-opened');
  menu.classList.remove('menu-closed');

  document.body.classList.add('home-menu-open');

  preloadWorkPosters();

  opened = true;
}, 6200);

menuIcon.addEventListener('click', () => {
  menuWasUsed = true;
  clearTimeout(autoOpenTimer);

  if (opened) {
    menu.classList.remove('menu-opened');
    menu.classList.add('menu-closed');

    document.body.classList.remove('home-menu-open');

    opened = false;
    return;
  }

  menu.classList.remove('menu-closed');
  menu.classList.add('menu-opened');

  document.body.classList.add('home-menu-open');

  preloadWorkPosters();

  opened = true;
});

let workPostersPreloaded = false;

function preloadWorkPosters() {
  if (workPostersPreloaded) {
    return;
  }

  const isRuPage = window.location.pathname.includes('/ru/');

  const posters = isRuPage
    ? [
        '../posters/retrograde.jpg',
        '../posters/paraneba.jpg',
        '../posters/anikushin.jpg'
      ]
    : [
        'posters/retrograde.jpg',
        'posters/paraneba.jpg',
        'posters/anikushin.jpg'
      ];

  posters.forEach((src) => {
    const img = new Image();
    img.src = src;
  });

  workPostersPreloaded = true;
}

const workLink = document.querySelector('.work-link');

if (workLink) {
  workLink.addEventListener('click', (event) => {
    event.preventDefault();

    preloadWorkPosters();

    workLink.classList.add('loading');

    setTimeout(() => {
      window.location.href = workLink.href;
    }, 900);
  });
}

// Add preload animation for HOME, SHOWREEL, CONTACT links
const homeHref = window.location.pathname.includes('/ru/') ? '/ru/' : '/';
const homeLink = document.querySelector(`a[href="${homeHref}"]`);
const showreelLink = document.querySelector('a[href="showreel.html"]');
const contactLink = document.querySelector('a[href="contact.html"]');

const otherNavLinks = [homeLink, showreelLink, contactLink];

otherNavLinks.forEach((link) => {
  if (link) {
    link.addEventListener('click', (event) => {
      event.preventDefault();

      // Add loading animation
      link.classList.add('loading');

      // Wait for animation to complete before navigating
      setTimeout(() => {
        window.location.href = link.href;
      }, 900);
    });
  }
});

const heroTitle = document.querySelector('.hero-title');

if (heroTitle) {
  heroTitle.addEventListener('click', () => {
    heroTitle.classList.remove('replaying');

    void heroTitle.offsetWidth;

    heroTitle.classList.add('replaying');
  });
}
