'use strict';

// ============================================================================
// Portfolio Data (Verified from @BlueMintFilmsB YouTube Channel)
// ============================================================================
const WORKS = [
  {
    id: 'z4U9IUL2EzU',
    brand: 'Bajaj Auto',
    title: "Bajaj Qute — Sharma Family's Har Safar Easy",
    category: 'tvc',
    categoryLabel: 'TVC & Brand Film',
    duration: '2:29',
    thumb: 'https://i.ytimg.com/vi/z4U9IUL2EzU/hq720.jpg?sqp=-oaymwFBCNAFEJQDSFryq4qpAzMIARUAAIhCGAHYAQHiAQoIGBACGAY4AUAB8AEB-AH-CYAC0AWKAgwIABABGEIgZShfMA8=&rs=AOn4CLDWO9EvvT6OeJiZXs9dKGEH_b8mgw',
  },
  {
    id: '4hdXkm6l1Pg',
    brand: 'CIDCO',
    title: 'CIDCO — We Make Cities',
    category: 'civic',
    categoryLabel: 'Corporate & Civic',
    duration: '2:19',
    thumb: 'https://i.ytimg.com/vi/4hdXkm6l1Pg/hq720.jpg?sqp=-oaymwFBCNAFEJQDSFryq4qpAzMIARUAAIhCGAHYAQHiAQoIGBACGAY4AUAB8AEB-AH-CYAC0AWKAgwIABABGDogWyhlMA8=&rs=AOn4CLBpRejlDMieOdl8BkxATOAcp28rAg',
  },
  {
    id: 'WtxXU4qKj4o',
    brand: 'CIDCO',
    title: 'CIDCO — Apna Ghar',
    category: 'civic',
    categoryLabel: 'Corporate & Civic',
    duration: '2:22',
    thumb: 'https://i.ytimg.com/vi/WtxXU4qKj4o/hq720.jpg?sqp=-oaymwFBCNAFEJQDSFryq4qpAzMIARUAAIhCGAHYAQHiAQoIGBACGAY4AUAB8AEB-AH-CYAC0AWKAgwIABABGGUgXShFMA8=&rs=AOn4CLDG7WO3BoANU3b-d_H2zxpw0QN4mQ',
  },
  {
    id: 'uHV16yrxaZQ',
    brand: 'Healthians',
    title: 'Health on Wheels — A Republic Day Tribute',
    category: 'civic',
    categoryLabel: 'Brand Tribute Film',
    duration: '4:54',
    thumb: 'https://i.ytimg.com/vi/uHV16yrxaZQ/hq720.jpg?sqp=-oaymwEnCNAFEJQDSFryq4qpAxkIARUAAIhCGAHYAQHiAQoIGBACGAY4AUAB&rs=AOn4CLATQSKxizGABpR7P1K4JkJ37N_fmQ',
  },
  {
    id: 'GulrRqmdw8U',
    brand: 'WOW Skin Science',
    title: 'Sunscreens For All Skin Types',
    category: 'tvc',
    categoryLabel: 'TVC & Brand Film',
    duration: '0:38',
    thumb: 'https://i.ytimg.com/vi/GulrRqmdw8U/hq720.jpg?sqp=-oaymwFBCNAFEJQDSFryq4qpAzMIARUAAIhCGAHYAQHiAQoIGBACGAY4AUAB8AEB-AH-CYAC0AWKAgwIABABGH8gQSgTMA8=&rs=AOn4CLBepWBh7uiJ5mZIsRR4XSYC2HVsAw',
  },
  {
    id: '74NptGUjClk',
    brand: 'Nandu Towels',
    title: 'Nandu Premium Bath Towels TVC',
    category: 'tvc',
    categoryLabel: 'TVC & Brand Film',
    duration: '0:31',
    thumb: 'https://i.ytimg.com/vi/74NptGUjClk/hq720.jpg?sqp=-oaymwFBCNAFEJQDSFryq4qpAzMIARUAAIhCGAHYAQHiAQoIGBACGAY4AUAB8AEB-AH-CYAC0AWKAgwIABABGCMgZChlMA8=&rs=AOn4CLDmg0usm0IFL_NkCK6aOK5CrV-mMg',
  },
  {
    id: 'Fq-7J3v5AIE',
    brand: 'Homefills',
    title: 'Homefills All Spices — No Onion No Garlic',
    category: 'tvc',
    categoryLabel: 'TVC & Brand Film',
    duration: '0:31',
    thumb: 'https://i.ytimg.com/vi/Fq-7J3v5AIE/hq720.jpg?sqp=-oaymwEnCNAFEJQDSFryq4qpAxkIARUAAIhCGAHYAQHiAQoIGBACGAY4AUAB&rs=AOn4CLCy3S5YbrukYqrOneifoFdIQI2uvA',
  },
  {
    id: 'SKKstgxzCBg',
    brand: 'Sunpure Oils',
    title: 'Sunpure Riso Rice Bran Oil — Ye Hai Good For Heart',
    category: 'tvc',
    categoryLabel: 'TVC & Brand Film',
    duration: '0:14',
    thumb: 'https://i.ytimg.com/vi/SKKstgxzCBg/hq720.jpg?sqp=-oaymwFBCNAFEJQDSFryq4qpAzMIARUAAIhCGAHYAQHiAQoIGBACGAY4AUAB8AEB-AH-CYAC0AWKAgwIABABGGUgYyhCMA8=&rs=AOn4CLCxWrpv6T1ejd70ioqJu455TBxEg',
  },
  {
    id: 'BYU0WN8tJzI',
    brand: 'Iodex',
    title: 'Iodex Balm — Tamil Regional Commercial',
    category: 'digital',
    categoryLabel: 'Regional & Digital',
    duration: '0:34',
    thumb: 'https://i.ytimg.com/vi/BYU0WN8tJzI/hq720.jpg?sqp=-oaymwFBCNAFEJQDSFryq4qpAzMIARUAAIhCGAHYAQHiAQoIGBACGAY4AUAB8AEB-AH-CYAC0AWKAgwIABABGGUgZChBMA8=&rs=AOn4CLCWmHHwB1w0R7kCJNCzcGbGbkWBgw',
  },
  {
    id: 'qIFGEehtoTc',
    brand: 'Sunpure Oils',
    title: 'Physically Refined Sunflower Oil — Telugu',
    category: 'digital',
    categoryLabel: 'Regional & Digital',
    duration: '0:11',
    thumb: 'https://i.ytimg.com/vi/qIFGEehtoTc/hq720.jpg?sqp=-oaymwFBCNAFEJQDSFryq4qpAzMIARUAAIhCGAHYAQHiAQoIGBACGAY4AUAB8AEB-AH-CYAC0AWKAgwIABABGFogWihaMA8=&rs=AOn4CLDITYtL24Lgm_6XNBi2pkziJ2Rd3w',
  },
  {
    id: 'kCwaARVXJgo',
    brand: 'Sunpure Oils',
    title: 'Sunpure Groundnut Oil — Tamil',
    category: 'digital',
    categoryLabel: 'Regional & Digital',
    duration: '0:11',
    thumb: 'https://i.ytimg.com/vi/kCwaARVXJgo/hq720.jpg?sqp=-oaymwFBCNAFEJQDSFryq4qpAzMIARUAAIhCGAHYAQHiAQoIGBACGAY4AUAB8AEB-AH-CYAC0AWKAgwIABABGHIgWShAMA8=&rs=AOn4CLCiYCOYaIJUyzFPPYRhW5eyQQGZsQ',
  },
  {
    id: 'sBTZIOtlAx0',
    brand: 'Campaign Film',
    title: 'Happy Independence Day! #AsliReturnsOfInvestmentsInIndia',
    category: 'digital',
    categoryLabel: 'Digital Campaign',
    duration: '1:01',
    thumb: 'https://i.ytimg.com/vi/sBTZIOtlAx0/hq720.jpg?sqp=-oaymwEnCNAFEJQDSFryq4qpAxkIARUAAIhCGAHYAQHiAQoIGBACGAY4AUAB&rs=AOn4CLCood7oufu6bwMd4ag81DqaVEFQDw',
  },
];

// ============================================================================
// Behind-the-Scenes Stills (All 33 preserved stills in assets/images/)
// ============================================================================
const GALLERY_STILLS = Array.from({ length: 33 }, (_, idx) => {
  const num = idx + 1;
  return {
    index: num,
    src: `assets/images/gallery-${String(num).padStart(2, '0')}.jpg`,
    alt: `Blue Mint Films behind-the-scenes production still #${num}`,
  };
});

// ============================================================================
// Header Scroll, Mobile Drawer & Active Nav Tracking
// ============================================================================
function initNavigation() {
  const header = document.getElementById('site-header');
  const menuToggle = document.getElementById('menu-toggle');
  const drawer = document.getElementById('mobile-drawer');
  const drawerClose = document.getElementById('drawer-close');

  const updateHeaderState = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 36);
  };
  updateHeaderState();
  window.addEventListener('scroll', updateHeaderState, { passive: true });

  const openDrawer = () => {
    drawer.showModal();
    menuToggle.setAttribute('aria-expanded', 'true');
  };

  const closeDrawer = () => {
    if (drawer.open) {
      drawer.close();
    }
    menuToggle.setAttribute('aria-expanded', 'false');
  };

  menuToggle.addEventListener('click', openDrawer);
  drawerClose.addEventListener('click', closeDrawer);

  drawer.addEventListener('click', (event) => {
    if (event.target === drawer) closeDrawer();
  });

  drawer.querySelectorAll('[data-drawer-close]').forEach((link) => {
    link.addEventListener('click', closeDrawer);
  });

  // Highlight active section in desktop nav
  const navLinks = Array.from(document.querySelectorAll('.desktop-nav a'));
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.getAttribute('id');
        navLinks.forEach((link) => {
          link.classList.toggle('is-active', link.getAttribute('href') === `#${id}`);
        });
      });
    },
    { rootMargin: '-40% 0px -50% 0px' }
  );

  document.querySelectorAll('main section[id]').forEach((section) => {
    sectionObserver.observe(section);
  });
}

// ============================================================================
// Showreel Video Controls (with fallback to YouTube Featured Film if missing)
// ============================================================================
function initShowreelControls() {
  const stage = document.getElementById('reel-stage');
  const video = document.getElementById('showreel-video');
  const playBtn = document.getElementById('reel-play-btn');
  const muteBtn = document.getElementById('reel-mute-btn');
  const fsBtn = document.getElementById('reel-fullscreen-btn');
  if (!stage || !video || !playBtn || !muteBtn || !fsBtn) return;

  const syncLabels = () => {
    playBtn.textContent = video.paused ? 'Play Reel' : 'Pause Reel';
    playBtn.setAttribute('aria-label', video.paused ? 'Play showreel' : 'Pause showreel');
    muteBtn.textContent = video.muted ? 'Unmute Audio' : 'Mute Audio';
    muteBtn.setAttribute('aria-label', video.muted ? 'Unmute showreel audio' : 'Mute showreel audio');
  };

  playBtn.addEventListener('click', () => {
    if (video.paused) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  });

  muteBtn.addEventListener('click', () => {
    video.muted = !video.muted;
    syncLabels();
  });

  fsBtn.addEventListener('click', () => {
    if (video.requestFullscreen) {
      video.requestFullscreen().catch(() => {});
    }
  });

  video.addEventListener('error', () => {
    const featured = WORKS[0];
    const poster = document.createElement('img');
    poster.className = 'reel-poster';
    poster.src = featured.thumb;
    poster.alt = `Blue Mint Films — ${featured.title}`;

    const scrim = document.createElement('div');
    scrim.className = 'reel-poster-scrim';

    const overlay = document.createElement('div');
    overlay.className = 'reel-poster-overlay';

    const title = document.createElement('h3');
    title.className = 'reel-active-title';
    title.textContent = featured.title;

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'btn btn-primary';
    btn.textContent = 'Play Featured Film';
    btn.addEventListener('click', () => {
      const iframe = document.createElement('iframe');
      iframe.src = `https://www.youtube-nocookie.com/embed/${featured.id}?autoplay=1&rel=0`;
      iframe.title = featured.title;
      iframe.allowFullscreen = true;
      stage.replaceChildren(iframe);
    });

    overlay.append(title, btn);
    stage.replaceChildren(poster, scrim, overlay);
  });

  video.addEventListener('play', syncLabels);
  video.addEventListener('pause', syncLabels);
  syncLabels();
}

// ============================================================================
// Works Grid & Video Screening Modal
// ============================================================================
function initWorks() {
  const grid = document.getElementById('works-grid');
  const filterBtns = Array.from(document.querySelectorAll('.filter-chip'));
  const modal = document.getElementById('video-modal');
  const modalClose = document.getElementById('video-modal-close');
  const modalTitle = document.getElementById('video-modal-title');
  const modalCategory = document.getElementById('video-modal-category');
  const modalMeta = document.getElementById('video-modal-meta');
  const modalYtLink = document.getElementById('video-modal-yt');
  const playerContainer = document.getElementById('video-player-container');

  const closeModal = () => {
    playerContainer.replaceChildren();
    if (modal.open) modal.close();
  };

  const openWorkModal = (work) => {
    modalCategory.textContent = `${work.brand} · ${work.categoryLabel}`;
    modalTitle.textContent = work.title;
    modalMeta.textContent = `Runtime: ${work.duration}`;
    modalYtLink.href = `https://www.youtube.com/watch?v=${work.id}`;

    const iframe = document.createElement('iframe');
    iframe.src = `https://www.youtube-nocookie.com/embed/${work.id}?autoplay=1&rel=0`;
    iframe.title = work.title;
    iframe.allow =
      'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
    iframe.allowFullscreen = true;

    playerContainer.replaceChildren(iframe);
    modal.showModal();
  };

  const renderWorks = (filter) => {
    const items = filter === 'all' ? WORKS : WORKS.filter((w) => w.category === filter);
    const fragment = document.createDocumentFragment();

    items.forEach((work) => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'work-card';
      card.setAttribute('aria-label', `Play ${work.title}`);

      const thumbWrap = document.createElement('div');
      thumbWrap.className = 'work-thumb';

      const img = document.createElement('img');
      img.src = work.thumb;
      img.alt = `${work.brand} — ${work.title}`;
      img.loading = 'lazy';
      img.decoding = 'async';
      img.addEventListener('error', () => {
        img.src = `https://i.ytimg.com/vi/${work.id}/hqdefault.jpg`;
      }, { once: true });

      const playOverlay = document.createElement('div');
      playOverlay.className = 'work-play-pill';
      playOverlay.innerHTML =
        '<span class="work-play-icon" aria-hidden="true"><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg></span>';

      const duration = document.createElement('span');
      duration.className = 'work-duration';
      duration.textContent = work.duration;

      thumbWrap.append(img, playOverlay, duration);

      const meta = document.createElement('div');
      meta.className = 'work-meta';

      const brand = document.createElement('span');
      brand.className = 'work-brand';
      brand.textContent = `${work.brand} · ${work.categoryLabel}`;

      const title = document.createElement('h3');
      title.className = 'work-title';
      title.textContent = work.title;

      meta.append(brand, title);
      card.append(thumbWrap, meta);

      card.addEventListener('click', () => openWorkModal(work));
      fragment.appendChild(card);
    });

    grid.replaceChildren(fragment);
  };

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
      renderWorks(btn.dataset.filter || 'all');
    });
  });

  modalClose.addEventListener('click', closeModal);
  modal.addEventListener('click', (event) => {
    if (event.target === modal) closeModal();
  });
  modal.addEventListener('cancel', () => {
    playerContainer.replaceChildren();
  });

  renderWorks('all');
}

// ============================================================================
// Behind-the-Scenes Stills Gallery & Lightbox
// ============================================================================
function initGallery() {
  const grid = document.getElementById('gallery-grid');
  const toggleBtn = document.getElementById('gallery-toggle-btn');
  const lightbox = document.getElementById('lightbox-modal');
  const lightboxClose = document.getElementById('lightbox-close');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCounter = document.getElementById('lightbox-counter');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const prevBtn = document.getElementById('lightbox-prev');
  const nextBtn = document.getElementById('lightbox-next');

  let showAll = false;
  let activeIndex = 0;

  const updateLightbox = (index) => {
    activeIndex = (index + GALLERY_STILLS.length) % GALLERY_STILLS.length;
    const still = GALLERY_STILLS[activeIndex];
    lightboxImg.src = still.src;
    lightboxImg.alt = still.alt;
    lightboxCounter.textContent = `${String(still.index).padStart(2, '0')} / ${GALLERY_STILLS.length}`;
    lightboxCaption.textContent = `Blue Mint Films — Production Still #${still.index}`;
  };

  const openLightbox = (index) => {
    updateLightbox(index);
    lightbox.showModal();
  };

  const renderGallery = () => {
    const visibleStills = showAll ? GALLERY_STILLS : GALLERY_STILLS.slice(0, 12);
    const fragment = document.createDocumentFragment();

    visibleStills.forEach((still, idx) => {
      const tile = document.createElement('button');
      tile.type = 'button';
      tile.className = 'gallery-tile';
      tile.setAttribute('aria-label', `Inspect production still ${still.index} of ${GALLERY_STILLS.length}`);

      const img = document.createElement('img');
      img.src = still.src;
      img.alt = still.alt;
      img.loading = 'lazy';
      img.decoding = 'async';

      const num = document.createElement('span');
      num.className = 'gallery-tile-num';
      num.textContent = String(still.index).padStart(2, '0');

      tile.append(img, num);
      tile.addEventListener('click', () => openLightbox(idx));
      fragment.appendChild(tile);
    });

    grid.replaceChildren(fragment);
    toggleBtn.textContent = showAll
      ? 'Show Fewer Stills'
      : `Show All ${GALLERY_STILLS.length} Production Stills`;
  };

  toggleBtn.addEventListener('click', () => {
    showAll = !showAll;
    renderGallery();
  });

  lightboxClose.addEventListener('click', () => lightbox.close());
  lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox) lightbox.close();
  });
  prevBtn.addEventListener('click', () => updateLightbox(activeIndex - 1));
  nextBtn.addEventListener('click', () => updateLightbox(activeIndex + 1));

  document.addEventListener('keydown', (event) => {
    if (!lightbox.open) return;
    if (event.key === 'ArrowLeft') updateLightbox(activeIndex - 1);
    if (event.key === 'ArrowRight') updateLightbox(activeIndex + 1);
  });

  renderGallery();
}

// ============================================================================
// Project Inquiry Form Validation & Mailto Handoff
// ============================================================================
function initInquiryForm() {
  const form = document.getElementById('inquiry-form');
  const nameInput = document.getElementById('client-name');
  const contactInput = document.getElementById('client-email');
  const scopeSelect = document.getElementById('project-type');
  const briefInput = document.getElementById('project-brief');
  const statusEl = document.getElementById('form-status');

  const errorMap = {
    name: document.getElementById('error-name'),
    contact: document.getElementById('error-contact'),
    brief: document.getElementById('error-brief'),
  };

  const clearErrors = () => {
    [nameInput, contactInput, briefInput].forEach((el) => el.classList.remove('is-invalid'));
    Object.values(errorMap).forEach((el) => {
      el.textContent = '';
    });
  };

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    clearErrors();
    statusEl.replaceChildren();

    let valid = true;

    if (nameInput.value.trim().length < 2) {
      nameInput.classList.add('is-invalid');
      errorMap.name.textContent = 'Please enter your name.';
      valid = false;
    }

    if (contactInput.value.trim().length < 5) {
      contactInput.classList.add('is-invalid');
      errorMap.contact.textContent = 'Please enter a valid email or phone number.';
      valid = false;
    }

    if (briefInput.value.trim().length < 10) {
      briefInput.classList.add('is-invalid');
      errorMap.brief.textContent = 'Please share a brief summary (at least 10 characters).';
      valid = false;
    }

    if (!valid) return;

    const subject = encodeURIComponent(
      `[Project Brief] ${scopeSelect.value} — ${nameInput.value.trim()}`
    );
    const bodyText = [
      `Name: ${nameInput.value.trim()}`,
      `Contact: ${contactInput.value.trim()}`,
      `Scope: ${scopeSelect.value}`,
      '',
      'Brief / Timeline:',
      briefInput.value.trim(),
    ].join('\n');
    const mailtoHref = `mailto:bluemintfilms@gmail.com?subject=${subject}&body=${encodeURIComponent(bodyText)}`;

    const msg = document.createElement('span');
    msg.textContent = 'Brief ready! ';

    const link = document.createElement('a');
    link.href = mailtoHref;
    link.textContent = 'Open in your email app to send to bluemintfilms@gmail.com';

    statusEl.append(msg, link);
    window.location.href = mailtoHref;
  });
}

// ============================================================================
// Scroll Reveal Observer
// ============================================================================
function initRevealObserver() {
  const targets = Array.from(document.querySelectorAll('.reveal'));
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    targets.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const revealInOrAboveViewport = () => {
    const thresholdY = window.innerHeight * 1.05;
    targets.forEach((el) => {
      if (el.classList.contains('is-visible')) return;
      const rect = el.getBoundingClientRect();
      if (rect.top <= thresholdY) {
        el.classList.add('is-visible');
      }
    });
  };

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.01, rootMargin: '0px 0px 80px 0px' }
  );

  targets.forEach((el) => observer.observe(el));
  window.addEventListener('hashchange', () => setTimeout(revealInOrAboveViewport, 60));
  window.addEventListener('scroll', revealInOrAboveViewport, { passive: true });
  revealInOrAboveViewport();
}

// Initialize all modules once DOM is parsed
document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  initShowreelControls();
  initWorks();
  initGallery();
  initInquiryForm();
  initRevealObserver();
});
