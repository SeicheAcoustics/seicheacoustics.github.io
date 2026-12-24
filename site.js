/* Behaviour shared by index.html and docs.html */
(function () {
  // Returns null on phones and tablets, where no desktop build applies.
  window.detectDesktopOperatingSystem = function () {
    var ua = navigator.userAgent;
    var isTouchMac = /Mac/i.test(ua) && navigator.maxTouchPoints > 1; // iPadOS reports itself as a Mac
    if (/Android|iPhone|iPad/i.test(ua) || isTouchMac) return null;
    if (/Mac/i.test(ua)) return 'macOS';
    if (/Win/i.test(ua)) return 'Windows';
    if (/Linux/i.test(ua)) return 'Linux';
    return null;
  };

  // Phone menu: toggle button, link taps, Escape and outside taps
  var navToggle = document.getElementById('nav-toggle');
  var siteNav = document.getElementById('site-nav');
  var iconPath = navToggle.querySelector('path');

  function setMenuOpen(isOpen) {
    siteNav.classList.toggle('is-open', isOpen);
    navToggle.setAttribute('aria-expanded', String(isOpen));
    iconPath.setAttribute('d', isOpen ? 'M6 6l12 12M18 6 6 18' : 'M4 7h16M4 12h16M4 17h16');
  }

  navToggle.addEventListener('click', function () {
    setMenuOpen(!siteNav.classList.contains('is-open'));
  });
  siteNav.addEventListener('click', function (event) {
    if (event.target.closest('a')) setMenuOpen(false);
  });
  document.addEventListener('click', function (event) {
    if (!siteNav.contains(event.target) && !navToggle.contains(event.target)) setMenuOpen(false);
  });
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') setMenuOpen(false);
  });

  // Copy buttons
  document.querySelectorAll('.copy-btn').forEach(function (button) {
    button.addEventListener('click', function () {
      if (!navigator.clipboard) return;
      navigator.clipboard.writeText(button.getAttribute('data-copy')).then(function () {
        var label = button.querySelector('span');
        label.textContent = 'Copied';
        setTimeout(function () { label.textContent = 'Copy'; }, 1600);
      });
    });
  });
})();
