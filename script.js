// v10 JS
(function(){
  window.mailtoSubmit = function(){
    const name = encodeURIComponent(document.getElementById('name').value || '');
    const email = encodeURIComponent(document.getElementById('email').value || '');
    const message = encodeURIComponent(document.getElementById('message').value || '');
    const subject = encodeURIComponent('Website Inquiry — 501 Bacon Masters');
    const body = encodeURIComponent(
      `Name: ${decodeURIComponent(name)}\nEmail: ${decodeURIComponent(email)}\n\nMessage:\n${decodeURIComponent(message)}`
    );
    window.location.href = `mailto:501BaconMasters@gmail.com?subject=${subject}&body=${body}`;
  };

  const toggle = document.querySelector('.nav__toggle');
  const overlay = document.getElementById('mobileMenu');
  const links = overlay ? overlay.querySelectorAll('a') : [];
  const body = document.body;

  function closeMenu(){
    overlay.classList.remove('show');
    toggle.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    overlay.setAttribute('aria-hidden', 'true');
    body.style.overflow = '';
    toggle.setAttribute('aria-label','Open menu');
  }

  function openMenu(){
    overlay.classList.add('show');
    toggle.classList.add('open');
    toggle.setAttribute('aria-expanded', 'true');
    overlay.setAttribute('aria-hidden', 'false');
    body.style.overflow = 'hidden';
    toggle.setAttribute('aria-label','Close menu');
  }

  if (toggle && overlay){
    toggle.addEventListener('click', () => {
      const isOpen = overlay.classList.contains('show');
      if (isOpen) closeMenu(); else openMenu();
    });

    overlay.addEventListener('click', (e) => {
      const withinLinks = e.target.closest('.mobile-menu__links');
      if (!withinLinks) closeMenu();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && overlay.classList.contains('show')) closeMenu();
    });

    links.forEach(a => a.addEventListener('click', closeMenu));
  }
})();