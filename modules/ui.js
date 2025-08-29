// assets/modules/ui.js

/* =========================
   HEADER + NAV INTERACTIONS
   ========================= */

/** Keep CSS --header-h in sync with real header height */
function syncHeaderHeightVar() {
  const header = document.querySelector('header');
  if (!header) return;
  const h = header.offsetHeight || 88;
  document.documentElement.style.setProperty('--header-h', `${h}px`);
}

/** Adds/removes .scrolled for glassmorphism */
export function setupScrollListener() {
  const header = document.querySelector('header');
  if (!header) return;

  let ticking = false;
  const onScroll = () => {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        header.classList.toggle('scrolled', window.scrollY > 10);
        ticking = false;
      });
      ticking = true;
    }
  };

  // run once + bind
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // keep --header-h in sync
  syncHeaderHeightVar();
  window.addEventListener('resize', () => requestAnimationFrame(syncHeaderHeightVar));
}

/** Mobile sidebar open/close */
export function setupMobileMenu() {
  const hamburgerBtn = document.getElementById('hamburger-btn');
  const closeBtn = document.getElementById('sidebar-close-btn');
  const overlay = document.getElementById('sidebar-overlay');
  const sidebar = document.getElementById('mobile-sidebar');
  if (!hamburgerBtn || !closeBtn || !overlay || !sidebar) return;

  const open = () => document.body.classList.add('sidebar-open');
  const close = () => document.body.classList.remove('sidebar-open');

  hamburgerBtn.addEventListener('click', open);
  closeBtn.addEventListener('click', close);
  overlay.addEventListener('click', close);

  // close when any in-sidebar anchor is clicked
  sidebar.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (a) close();
  });
}

/* =========================
   SMOOTH OFFSET SCROLL
   ========================= */

/** Intercept hash links and scroll with header offset */
export function setupAnchorScroll() {
  const isHashLink = (a) =>
    a && a.getAttribute('href') && a.getAttribute('href').startsWith('#') && a.getAttribute('href') !== '#';

  const handle = (e) => {
    const a = e.target.closest('a');
    if (!isHashLink(a)) return;

    const hash = a.getAttribute('href');
    const target = document.querySelector(hash);
    if (!target) return;

    e.preventDefault();

    // header offset from CSS var (fallback 88px)
    const cssVar = getComputedStyle(document.documentElement).getPropertyValue('--header-h').trim();
    const offset = parseInt(cssVar || '88', 10);

    const y = target.getBoundingClientRect().top + window.scrollY - (isNaN(offset) ? 88 : offset);
    window.scrollTo({ top: y, behavior: 'smooth' });

    history.pushState(null, '', hash);
  };

  document.addEventListener('click', handle);
}

/* =========================
   SWIPERS / CAROUSELS
   ========================= */

function shouldLoop(swiperRoot) {
  // loop only if there are 2+ slides to avoid Swiper warning
  const count = swiperRoot?.querySelectorAll('.swiper-wrapper > .swiper-slide').length || 0;
  return count > 1;
}

export function initGalleryCarousel() {
  const el = document.querySelector('.gallery-carousel .swiper');
  if (!el || !window.Swiper) return;
  if (el.dataset.inited) return;
  el.dataset.inited = '1';

  new Swiper(el, {
    slidesPerView: 1,
    spaceBetween: 16,
    loop: shouldLoop(el),
    pagination: { el: '.gallery-carousel .swiper-pagination', clickable: true },
    navigation: {
      nextEl: '.gallery-carousel .swiper-button-next',
      prevEl: '.gallery-carousel .swiper-button-prev',
    },
  });
}

export function initBlogsCarousel() {
  const el = document.querySelector('#blogs .blogs-carousel .swiper');
  if (!el || !window.Swiper) return;
  if (el.dataset.inited) return;
  el.dataset.inited = '1';

  new Swiper(el, {
    slidesPerView: 1.1,           // almost full width for mobile
    centeredSlides: true,
    spaceBetween: 16,
    loop: shouldLoop(el),
    touchReleaseOnEdges: true,    // keeps page scroll sane on swipe
    touchStartPreventDefault: false,
    pagination: {
      el: '#blogs .blogs-carousel .swiper-pagination',
      clickable: true,
    },
  });

  // ensure mobile swipe doesn't overflow page
  const swiperEl = el.closest('.swiper');
  if (swiperEl) swiperEl.style.overflow = 'hidden';
}

/* =========================
   TUTORIALS UX (modal + filters)
   ========================= */

function openVideoModal(ytId){
  const modal = document.getElementById('video-modal');
  if (!modal) return;
  const wrap = modal.querySelector('.video-frame-wrap');
  wrap.innerHTML = `
    <iframe
      width="100%" height="100%"
      src="https://www.youtube.com/embed/${ytId}?autoplay=1&rel=0"
      title="Tutorial video"
      frameborder="0"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
      allowfullscreen
    ></iframe>`;
  modal.classList.add('is-open');
  document.body.classList.add('modal-open');  // prevent background scroll
}
function closeVideoModal(){
  const modal = document.getElementById('video-modal');
  if (!modal) return;
  const wrap = modal.querySelector('.video-frame-wrap');
  wrap.innerHTML = ""; // stop video
  modal.classList.remove('is-open');
  document.body.classList.remove('modal-open');
}

export function initTutorialUX(){
  // play buttons (featured + cards) — only inside #tutorial
  document.addEventListener('click', (e)=>{
    const playBtn = e.target.closest('[data-yt]');
    if (!playBtn || !playBtn.closest('#tutorial')) return;
    const yt = playBtn.getAttribute('data-yt');
    if (yt) openVideoModal(yt);
  });

  // modal close areas
  const modal = document.getElementById('video-modal');
  if (modal){
    modal.addEventListener('click', (e)=>{
      if (e.target.classList.contains('video-backdrop') || e.target.closest('.video-close')) {
        closeVideoModal();
      }
    });
    document.addEventListener('keydown', (e)=>{ if(e.key === 'Escape') closeVideoModal(); });
  }

  // Filters
  const chips = Array.from(document.querySelectorAll('#tutorial .tut-chip'));
  const cards = Array.from(document.querySelectorAll('#tutorial .tut-card'));
  if (chips.length && cards.length){
    const apply = (filter) => {
      cards.forEach(card=>{
        const cat = card.getAttribute('data-cat');
        const show = (filter === 'all') || (cat === filter);
        card.style.display = show ? '' : 'none';
      });
    };
    chips.forEach(ch=>{
      ch.addEventListener('click', ()=>{
        chips.forEach(c=>c.classList.remove('is-active'));
        ch.classList.add('is-active');
        apply(ch.getAttribute('data-filter'));
      });
    });
  }
}

/* =========================
   FAQ ACCORDION
   ========================= */
export function initFAQAccordion(){
  const root = document.getElementById('faq');
  if (!root) return;

  const items = Array.from(root.querySelectorAll('.faq-item'));
  const btns  = items.map(it => it.querySelector('.faq-q'));
  const panes = items.map(it => it.querySelector('.faq-a'));

  const setOpen = (btn, panel, open) => {
    btn.setAttribute('aria-expanded', String(open));
    panel.hidden = false;
    const target = open ? panel.scrollHeight : 0;

    // lock current height then animate to target
    panel.style.height = panel.offsetHeight + 'px';
    requestAnimationFrame(() => { panel.style.height = target + 'px'; });

    if (!open) {
      panel.addEventListener('transitionend', function onEnd(){
        panel.hidden = true;
        panel.removeEventListener('transitionend', onEnd);
      }, { once:true });
    } else {
      panel.addEventListener('transitionend', function onEnd(){
        panel.style.height = 'auto';
        panel.removeEventListener('transitionend', onEnd);
      }, { once:true });
    }
  };

  const closeOthers = (exceptBtn) => {
    btns.forEach((b, i) => {
      if (b === exceptBtn) return;
      if (b.getAttribute('aria-expanded') === 'true') setOpen(b, panes[i], false);
    });
  };

  root.addEventListener('click', (e) => {
    const btn = e.target.closest('.faq-q');
    if (!btn) return;
    const i = btns.indexOf(btn);
    if (i < 0) return;
    const panel = panes[i];
    const open = btn.getAttribute('aria-expanded') === 'true';
    closeOthers(btn);
    setOpen(btn, panel, !open);
  });

  root.addEventListener('keydown', (e) => {
    const btn = e.target.closest('.faq-q');
    if (!btn) return;
    if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); btn.click(); }
  });

  // init collapsed
  panes.forEach(p => { p.style.height = '0px'; p.hidden = true; });
  btns.forEach(b => b.setAttribute('aria-expanded','false'));

  // open from hash like #faq-q-3
  const hashOpen = () => {
    const id = (location.hash || '').slice(1);
    if (!id) return;
    const btn = root.querySelector(`#${CSS.escape(id)}`);
    if (!btn) return;
    const i = btns.indexOf(btn);
    if (i >= 0) {
      closeOthers(btn);
      setOpen(btns[i], panes[i], true);
    }
  };
  window.addEventListener('hashchange', hashOpen);
  hashOpen();
}
