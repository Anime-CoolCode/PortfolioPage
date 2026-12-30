const PROJECT_DETAILS = {
  woids: {
    badge: 'Game Jam · Ranked #445 / 3,498',
    title: 'Woids',
    meta: 'C# + Unity 3D · itch.io · June 2026',
    image: 'assets/project-woids.jpg',
    imageAlt: 'Woids top-down 3D Unity space game featuring a glowing moon and asteroid field',
    tags: ['C#', 'Unity 3D', 'Object Pooling', 'Unity Version Control', 'Remote Team'],
    bullets: [
      'Co-developed a top-down 3D Unity game for The Very Serious Juniper Dev Game Jam (itch.io, 3,498 entries) in a 6-person remote team: 2 developers, 3 artists, and 1 audio designer.',
      'Built the core gameplay systems, including the player-controlled moon and asteroid behavior, and fine-tuned game mechanics.',
      'Implemented object pooling for asteroids and culled asteroids drifting far from the camera for efficient real-time performance.',
      'Collaborated across countries using Unity Version Control while the second developer handled UI and scene transitions.',
      'Ranked #445 in the Seriousness category among 3,498 jam entries.'
    ]
  },
  'chaos-car': {
    badge: '48-Hour Game Jam · HTML5',
    title: 'Chaos Car',
    meta: 'C# + Unity · WebGL / HTML5 Build',
    image: 'assets/project-chaos-car.jpg',
    imageAlt: 'Chaos Car Unity HTML5 arcade driving game with glowing neon drift trails',
    tags: ['C#', 'Unity', 'HTML5', 'Camera Systems', 'Game UI'],
    bullets: [
      'Developed a Unity-based HTML5 game within 48 hours during a game jam, implementing player controls, camera system, and UI.',
      'Optimized gameplay mechanics and achieved a fully functional deployment under strict time constraints.',
      'Shipped a completely working HTML5 game with polished in-game UI.'
    ]
  }
};

// Dynamic copyright year
const yearEl = document.getElementById('year');
if (yearEl) {
  yearEl.textContent = String(new Date().getFullYear());
}

// Copy email interaction
const copyBtn = document.getElementById('copy-email-btn');
const copyLabel = document.getElementById('copy-email-label');
let copyTimer = null;

if (copyBtn && copyLabel) {
  copyBtn.addEventListener('click', async () => {
    const email = copyBtn.dataset.email || '';
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      const temp = document.createElement('textarea');
      temp.value = email;
      temp.setAttribute('readonly', '');
      temp.style.position = 'fixed';
      temp.style.opacity = '0';
      document.body.appendChild(temp);
      temp.select();
      document.execCommand('copy');
      document.body.removeChild(temp);
    }

    copyBtn.classList.add('copied');
    copyLabel.textContent = 'Email copied!';
    if (copyTimer) clearTimeout(copyTimer);
    copyTimer = setTimeout(() => {
      copyBtn.classList.remove('copied');
      copyLabel.textContent = 'Copy my email address';
    }, 2400);
  });
}

// Scroll reveal animation
const revealItems = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  revealItems.forEach((el) => revealObserver.observe(el));
} else {
  revealItems.forEach((el) => el.classList.add('is-visible'));
}

// Active navbar link highlighting on scroll
const sections = document.querySelectorAll('main section[id], footer[id]');
const navLinks = document.querySelectorAll('.nav-link');

if ('IntersectionObserver' in window && sections.length > 0) {
  const navObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.getAttribute('id');
        navLinks.forEach((link) => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
      });
    },
    { rootMargin: '-38% 0px -52% 0px' }
  );

  sections.forEach((section) => navObserver.observe(section));
}

// Accessible Project Details Modal
const modal = document.getElementById('project-modal');
const modalClose = document.getElementById('modal-close');
const modalImage = document.getElementById('modal-image');
const modalBadge = document.getElementById('modal-badge');
const modalTitle = document.getElementById('modal-title');
const modalMeta = document.getElementById('modal-meta');
const modalBullets = document.getElementById('modal-bullets');
const modalTags = document.getElementById('modal-tags');

document.querySelectorAll('[data-project]').forEach((trigger) => {
  trigger.addEventListener('click', () => {
    const key = trigger.getAttribute('data-project');
    const data = PROJECT_DETAILS[key];
    if (!data || !modal) return;

    modalImage.src = data.image;
    modalImage.alt = data.imageAlt;
    modalBadge.textContent = data.badge;
    modalTitle.textContent = data.title;
    modalMeta.textContent = data.meta;

    modalBullets.replaceChildren(
      ...data.bullets.map((text) => {
        const li = document.createElement('li');
        li.textContent = text;
        return li;
      })
    );

    modalTags.replaceChildren(
      ...data.tags.map((tag) => {
        const span = document.createElement('span');
        span.className = 'tech-pill';
        span.textContent = tag;
        return span;
      })
    );

    if (typeof modal.showModal === 'function') {
      modal.showModal();
    }
  });
});

if (modalClose && modal) {
  modalClose.addEventListener('click', () => modal.close());
  modal.addEventListener('click', (event) => {
    if (event.target === modal) {
      modal.close();
    }
  });
}
