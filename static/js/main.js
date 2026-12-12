(() => {
  const header = document.querySelector('.site-header');
  const toggle = document.getElementById('menuToggle');
  const nav = document.getElementById('nav');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Header background after scrolling
  const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 20);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // Mobile menu
  const closeMenu = () => {
    nav.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Open menu');
  };
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  });
  nav.querySelectorAll('a').forEach((a) => a.addEventListener('click', closeMenu));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeMenu(); });

  // Highlight the section in view
  const links = [...nav.querySelectorAll('a[href^="#"]')];
  const sections = links.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean);
  if ('IntersectionObserver' in window) {
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((a) => a.classList.toggle('is-current', a.getAttribute('href') === '#' + entry.target.id));
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach((s) => spy.observe(s));

    // Reveal project media when it scrolls into view
    const revealTargets = document.querySelectorAll('.case-visual, .next-art');
    revealTargets.forEach((el) => el.classList.add('reveal'));
    const reveal = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) { entry.target.classList.add('is-visible'); reveal.unobserve(entry.target); }
      });
    }, { threshold: 0.15 });
    revealTargets.forEach((el) => reveal.observe(el));
  }

  // SmartBiz screenshot tabs (click, arrow keys, auto-play with live notification until the visitor interacts)
  const tabList = document.querySelector('.shot-tabs');
  const tabs = [...document.querySelectorAll('.shot-tabs [role="tab"]')];
  const shots = [...document.querySelectorAll('.browser-screen .shot')];
  const toast = document.querySelector('.live-toast');
  const toastText = document.querySelector('.live-toast-text');
  const toastMessages = {
    dashboard: 'New sale saved: Rs 2,450',
    pos: '4 items added to the cart',
    invoice: 'Invoice INV-1042 printed',
    reports: 'Monthly report updated',
  };
  let current = 0;
  let autoplay = null;
  const show = (index, focus) => {
    current = (index + tabs.length) % tabs.length;
    tabs.forEach((t, i) => {
      t.setAttribute('aria-selected', String(i === current));
      t.tabIndex = i === current ? 0 : -1;
    });
    const target = tabs[current].dataset.target;
    shots.forEach((s) => {
      s.classList.remove('is-active');
      if (s.dataset.shot === target) { void s.offsetWidth; s.classList.add('is-active'); }
    });
    if (toast && !reduceMotion) {
      toastText.textContent = toastMessages[target] || '';
      toast.classList.remove('is-in'); void toast.offsetWidth; toast.classList.add('is-in');
    }
    if (focus) tabs[current].focus();
  };
  const stopAutoplay = () => {
    if (autoplay) { clearInterval(autoplay); autoplay = null; }
    if (tabList) tabList.classList.remove('is-auto');
  };
  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => { stopAutoplay(); show(i); });
    tab.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') { stopAutoplay(); show(current + 1, true); }
      if (e.key === 'ArrowLeft') { stopAutoplay(); show(current - 1, true); }
    });
  });
  if (tabs.length) {
    show(0);
    if (!reduceMotion) {
      tabList.classList.add('is-auto');
      autoplay = setInterval(() => show(current + 1), 4500);
    }
  }

  // Skill logos: number them for the one-by-one entrance, start when the section is on screen
  const stackGroups = document.querySelector('.stack-groups');
  if (stackGroups) {
    stackGroups.querySelectorAll('.logo-grid li').forEach((li, i) => li.style.setProperty('--i', i));
    if ('IntersectionObserver' in window && !reduceMotion) {
      const stackObs = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting) { stackGroups.classList.add('is-visible'); stackObs.disconnect(); }
      }, { threshold: 0.2 });
      stackObs.observe(stackGroups);
    } else {
      stackGroups.classList.add('is-visible');
    }
  }

  // Stop SVG plane animation for people who prefer less motion
  if (reduceMotion) document.querySelectorAll('svg').forEach((svg) => svg.pauseAnimations && svg.pauseAnimations());

  // Contact form: opens WhatsApp or the email app with the message filled in
  const form = document.getElementById('contactForm');
  const error = document.getElementById('cf-error');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const via = (e.submitter && e.submitter.dataset.via) || 'whatsapp';
    const name = form.name.value.trim();
    const message = form.message.value.trim();
    if (!name || !message) { error.hidden = false; (name ? form.message : form.name).focus(); return; }
    error.hidden = true;
    const text = `Hi Ali, I'm ${name}.\n\n${message}`;
    if (via === 'email') {
      window.location.href = `mailto:reyankhandawar555@gmail.com?subject=${encodeURIComponent('Portfolio enquiry from ' + name)}&body=${encodeURIComponent(text)}`;
    } else {
      window.open(`https://wa.me/923315313694?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
    }
  });

  document.getElementById('year').textContent = new Date().getFullYear();
})();