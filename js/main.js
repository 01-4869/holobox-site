/**
 * holoIGNITE – Main JavaScript  v2
 */

/* ─────────────────────────────────────
   Navbar
   ───────────────────────────────────── */
(function () {
  const navbar    = document.getElementById('navbar');
  const hamburger = document.getElementById('navHamburger');
  const navLinks  = document.getElementById('navLinks');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
  }, { passive: true });

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navLinks.classList.toggle('open');
  });

  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      navLinks.classList.remove('open');
    });
  });
})();

/* ─────────────────────────────────────
   Smooth Scroll（固定ナビ分オフセット）
   ───────────────────────────────────── */
(function () {
  const NAV_H = 72;
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - NAV_H, behavior: 'smooth' });
    });
  });
})();

/* ─────────────────────────────────────
   Scroll Fade-in
   ───────────────────────────────────── */
(function () {
  const SELECTORS = [
    '.section-header',
    '.about-concept',
    '.about-body-card',
    '.dj-card',
    '.info-card',
    '.member-card',
    '.cta-title',
    '.cta-desc',
    '.cta-btns',
    '.crew-desc',
  ];
  const targets = document.querySelectorAll(SELECTORS.join(','));
  targets.forEach(el => el.classList.add('fade-in-up'));

  const obs = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('visible'), 70 * i);
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -36px 0px' });

  targets.forEach(el => obs.observe(el));
})();

/* ─────────────────────────────────────
   Event Info Cards
   ───────────────────────────────────── */
(function () {
  const grid = document.getElementById('eventInfoGrid');
  if (!grid || typeof eventData === 'undefined') return;

  const cards = [
    { icon: 'fas fa-calendar-alt', label: 'DATE',  value: eventData.date,  isDate: true },
    { icon: 'fas fa-map-marker-alt', label: 'VENUE', value: eventData.venue, url: eventData.venueUrl !== '#' ? eventData.venueUrl : null },
    { icon: 'fas fa-ticket-alt',   label: 'PRICE', value: eventData.price },
  ];

  cards.forEach(c => {
    let valueHtml = '';
    if (c.isDate && c.value === '後日更新') {
      valueHtml = `後日更新 <span class="badge-update">COMING SOON</span>`;
    } else if (c.url) {
      valueHtml = `<a href="${c.url}" target="_blank" rel="noopener">${c.value}</a>`;
    } else {
      valueHtml = c.value;
    }

    const div = document.createElement('div');
    div.className = 'info-card';
    div.innerHTML = `
      <div class="info-icon"><i class="${c.icon}"></i></div>
      <div class="info-text">
        <div class="info-label">${c.label}</div>
        <div class="info-value">${valueHtml}</div>
      </div>`;
    grid.appendChild(div);
  });
})();

/* ─────────────────────────────────────
   Footer SNS
   ───────────────────────────────────── */
(function () {
  const container = document.getElementById('footerSns');
  if (!container || typeof snsLinks === 'undefined' || snsLinks.length === 0) return;
  snsLinks.forEach(s => {
    const a = document.createElement('a');
    a.href   = s.url;
    a.target = '_blank';
    a.rel    = 'noopener';
    a.setAttribute('aria-label', s.label);
    a.innerHTML = `<i class="${s.icon}"></i>`;
    container.appendChild(a);
  });
})();

/* ─────────────────────────────────────
   DJ PROFILE Grid + Modal
   ───────────────────────────────────── */
(function () {
  if (typeof djProfiles === 'undefined') return;
  const grid = document.getElementById('djProfileGrid');
  if (!grid) return;

  // Sort by order
  const sorted = [...djProfiles].sort((a, b) => a.order - b.order);

  sorted.forEach(dj => {
    grid.appendChild(createDjCard(dj));
  });

  // Re-observe new cards
  requestAnimationFrame(() => {
    const newCards = grid.querySelectorAll('.dj-card');
    newCards.forEach(el => el.classList.add('fade-in-up'));
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          setTimeout(() => entry.target.classList.add('visible'), 80 * i);
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    newCards.forEach(el => obs.observe(el));
  });

  /* ── DJ Card ── */
  function createDjCard(dj) {
    const card = document.createElement('div');
    card.className = 'dj-card';
    card.setAttribute('role', 'button');
    card.setAttribute('tabindex', '0');
    card.setAttribute('aria-label', `${dj.name} のプロフィールを見る`);

    const imgHtml = dj.image
      ? `<img src="${dj.image}" alt="${dj.name}" class="dj-img" loading="lazy" />`
      : `<div class="dj-img-placeholder">
           <div class="dj-placeholder-icon"><i class="fas fa-headphones"></i></div>
           <div class="dj-placeholder-num">${dj.number}</div>
         </div>`;

    // oshi: show first 1-2 names on card
    const oshiShort = dj.oshiHolo
      ? dj.oshiHolo.split('・').slice(0, 2).join(' / ') + (dj.oshiHolo.split('・').length > 2 ? ' ...' : '')
      : '';

    card.innerHTML = `
      <div class="dj-img-wrap">
        ${imgHtml}
        <div class="dj-card-overlay"><span class="dj-overlay-text">View Profile</span></div>
      </div>
      <div class="dj-card-info">
        <div class="dj-card-num">DJ ${dj.number}</div>
        <div class="dj-card-name">${dj.name}</div>
        <div class="dj-card-role">${dj.role}</div>
        <div class="dj-card-short">${dj.shortProfile}</div>
        ${oshiShort ? `<div class="dj-card-oshi"><i class="fas fa-heart"></i> ${oshiShort}</div>` : ''}
      </div>`;

    card.addEventListener('click', () => openDjModal(dj));
    card.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openDjModal(dj); }
    });
    return card;
  }

  /* ── DJ Modal ── */
  const modal     = document.getElementById('djModal');
  const overlay   = document.getElementById('djModalOverlay');
  const closeBtn  = document.getElementById('djModalClose');
  const modalBody = document.getElementById('djModalBody');

  function openDjModal(dj) {
    const photoHtml = dj.image
      ? `<img src="${dj.image}" alt="${dj.name}" class="modal-dj-photo" />`
      : `<div class="modal-dj-placeholder"><i class="fas fa-headphones"></i></div>`;

    const videosHtml = dj.videoLinks && dj.videoLinks.length > 0
      ? `<div class="modal-videos">
           <div class="modal-section-label">MIX / VIDEO</div>
           ${dj.videoLinks.map(id => `
             <div class="modal-video-item">
               <iframe src="https://www.youtube.com/embed/${id}"
                 title="YouTube video"
                 allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                 allowfullscreen loading="lazy"></iframe>
             </div>`).join('')}
         </div>`
      : '';

    const snsHtml = dj.snsLinks && dj.snsLinks.length > 0
      ? `<div class="modal-section-label" style="margin-top:20px">SNS</div>
         <div class="modal-sns">
           ${dj.snsLinks.map(s => `
             <a href="${s.url}" target="_blank" rel="noopener" class="modal-sns-link">
               <i class="${s.icon}"></i> ${s.label}
             </a>`).join('')}
         </div>`
      : '';

    const oshiHtml = dj.oshiHolo
      ? `<div class="modal-dj-oshi">
           <div class="modal-dj-oshi-label"><i class="fas fa-heart"></i> 推しホロメン</div>
           <div class="modal-dj-oshi-list">${dj.oshiHolo.replace(/・/g, ' / ')}</div>
         </div>`
      : '';

    const profileHtml = dj.fullProfile
      ? dj.fullProfile.replace(/\n\n/g, '</p><p>').replace(/\n/g, '<br>')
      : '';

    modalBody.innerHTML = `
      <div class="modal-dj-header">
        <div class="modal-dj-photo-wrap" ${dj.image ? `data-img="${dj.image}" data-name="${dj.name}"` : ''}>${photoHtml}</div>
        <div class="modal-dj-name-wrap">
          <div class="modal-dj-num">DJ ${dj.number}</div>
          <div class="modal-dj-name">${dj.name}</div>
          <div class="modal-dj-role">${dj.role}</div>
        </div>
      </div>
      ${profileHtml ? `<div class="modal-dj-profile"><p>${profileHtml}</p></div>` : ''}
      ${oshiHtml}
      ${videosHtml}
      ${snsHtml}`;

    // Photo click → image modal
    if (dj.image) {
      const wrap = modalBody.querySelector('.modal-dj-photo-wrap');
      wrap.style.cursor = 'zoom-in';
      wrap.addEventListener('click', () => openImgModal(dj.image, dj.name));
    }

    modal.setAttribute('aria-hidden', 'false');
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
    setTimeout(() => closeBtn.focus(), 100);
  }

  function closeDjModal() {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  closeBtn.addEventListener('click', closeDjModal);
  overlay.addEventListener('click', closeDjModal);
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && modal.classList.contains('open')) closeDjModal();
  });
})();

/* ─────────────────────────────────────
   Image Modal（拡大表示）
   ───────────────────────────────────── */
function openImgModal(src, name) {
  const modal   = document.getElementById('imgModal');
  const photo   = document.getElementById('imgModalPhoto');
  const nameEl  = document.getElementById('imgModalName');
  const overlay = document.getElementById('imgModalOverlay');
  const closeBtn= document.getElementById('imgModalClose');

  photo.src    = src;
  photo.alt    = name;
  nameEl.textContent = name;

  modal.setAttribute('aria-hidden', 'false');
  modal.classList.add('open');
  document.body.style.overflow = 'hidden';

  function close() {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }
  closeBtn.onclick  = close;
  overlay.onclick   = close;
}

/* ─────────────────────────────────────
   Crew Grid（Crew セクション）
   ───────────────────────────────────── */
(function () {
  if (typeof members === 'undefined') return;

  const guestSection = document.getElementById('guestSection');
  const guestGrid    = document.getElementById('guestGrid');
  const djGrid       = document.getElementById('djGrid');
  const vjSection    = document.getElementById('vjSection');
  const vjGrid       = document.getElementById('vjGrid');

  const guests = members.filter(m => m.isGuest);
  const djs    = members.filter(m => !m.isGuest && m.role === 'DJ');
  const vjs    = members.filter(m => m.role === 'VJ');

  if (guests.length > 0 && guestSection && guestGrid) {
    guestSection.style.display = 'block';
    guests.forEach(m => guestGrid.appendChild(createMemberCard(m)));
  }
  if (djs.length > 0 && djGrid) {
    djs.forEach(m => djGrid.appendChild(createMemberCard(m)));
  }
  if (vjs.length > 0 && vjSection && vjGrid) {
    vjSection.style.display = 'block';
    vjs.forEach(m => vjGrid.appendChild(createMemberCard(m)));
  }

  function createMemberCard(m) {
    const div = document.createElement('div');
    div.className = 'member-card';
    div.setAttribute('role', 'button');
    div.setAttribute('tabindex', '0');
    div.setAttribute('aria-label', `${m.name}`);

    const roleClass = m.isGuest ? 'role-guest' : m.role === 'VJ' ? 'role-vj' : 'role-dj';
    const roleLabel = m.isGuest ? 'GUEST DJ' : m.role;
    const imgHtml = m.image
      ? `<img src="${m.image}" alt="${m.name}" class="member-img" loading="lazy" />`
      : `<div class="member-img-placeholder"><i class="fas fa-headphones"></i></div>`;

    div.innerHTML = `
      <div class="member-img-wrap">
        ${imgHtml}
        <div class="member-overlay"><span class="member-overlay-text">${m.name}</span></div>
      </div>
      <div class="member-info">
        <div class="member-role-badge ${roleClass}">${roleLabel}</div>
        <div class="member-name">${m.name}</div>
        <div class="member-short">${m.shortProfile || ''}</div>
      </div>`;
    return div;
  }
})();
