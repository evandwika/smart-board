/**
 * CAHAYA MUSTIKA - SMART BOARD OFFICIAL SCRIPT
 * Features: Responsive Navbar, FAQ Accordion,
 * Portfolio Bento Touch/Click Interaction, Series Sticky Nav ScrollSpy,
 * and Article Category Filter.
 */

// Clean URL: Hapus 'index.html' dari address bar jika pengguna membuka langsung file index.html
if (typeof window !== 'undefined' && window.location.pathname.endsWith('/index.html')) {
  const cleanPath = window.location.pathname.replace(/\/index\.html$/, '/') + window.location.search + window.location.hash;
  window.history.replaceState(null, '', cleanPath);
}

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initFaqAccordion();
  initBrandTabs();
  initPortfolioBento();
  initSeriesNavScrollSpy();
  initBrandSeriesScrollSpy();
  initScrollReveal();
  initArticleCategoryFilter();
});

// -------------------------------------------------------------
// 1. NAVBAR & MOBILE DRAWER
// -------------------------------------------------------------
function initNavbar() {
  const header = document.querySelector('.site-header') || document.querySelector('header');
  const mobileToggle = document.getElementById('mobileMenuToggle');
  const mobileMenu = document.getElementById('mobileMenu');

  function updateNavbar() {
    if (window.scrollY > 20) {
      header?.classList.add('scrolled');
    } else {
      const isMobileOpen = mobileMenu && !mobileMenu.classList.contains('hidden');
      if (!isMobileOpen) {
        header?.classList.remove('scrolled');
      }
    }
  }

  let navTicking = false;
  window.addEventListener('scroll', () => {
    if (!navTicking) {
      window.requestAnimationFrame(() => {
        updateNavbar();
        navTicking = false;
      });
      navTicking = true;
    }
  }, { passive: true });
  window.requestAnimationFrame(updateNavbar);

  function setMobileMenuOpen(open) {
    if (!mobileToggle || !mobileMenu) return;
    mobileToggle.setAttribute('aria-expanded', String(open));
    mobileMenu.classList.toggle('hidden', !open);
    const openIcon = mobileToggle.querySelector('[data-menu-open]');
    const closeIcon = mobileToggle.querySelector('[data-menu-close]');
    if (openIcon && closeIcon) {
      openIcon.classList.toggle('hidden', open);
      closeIcon.classList.toggle('hidden', !open);
    }
    if (open) {
      header?.classList.add('scrolled');
    } else if (window.scrollY <= 20) {
      header?.classList.remove('scrolled');
    }
  }

  const produkToggle = document.getElementById('mobileProdukToggle');
  const produkSubmenu = document.getElementById('mobileProdukSubmenu');

  if (produkToggle && produkSubmenu) {
    produkToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      const isHidden = produkSubmenu.classList.toggle('hidden');
      produkToggle.setAttribute('aria-expanded', String(!isHidden));
      const chevron = produkToggle.querySelector('svg');
      if (chevron) chevron.classList.toggle('rotate-180', !isHidden);
    });
  }

  if (mobileToggle && mobileMenu) {
    mobileToggle.addEventListener('click', () => {
      const isClosed = mobileMenu.classList.contains('hidden');
      setMobileMenuOpen(isClosed);
    });

    document.addEventListener('click', (e) => {
      if (!mobileToggle.contains(e.target) && !mobileMenu.contains(e.target)) {
        setMobileMenuOpen(false);
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !mobileMenu.classList.contains('hidden')) {
        setMobileMenuOpen(false);
        mobileToggle.focus();
      }
    });

    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        setMobileMenuOpen(false);
      });
    });
  }
}

// -------------------------------------------------------------
// 2. FAQ ACCORDION
// -------------------------------------------------------------
function initFaqAccordion() {
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const trigger = item.querySelector('.faq-trigger');
    const content = item.querySelector('.faq-content');
    const icon = item.querySelector('.faq-icon');

    if (!trigger || !content) return;

    trigger.addEventListener('click', () => {
      const isOpen = !content.classList.contains('hidden');

      faqItems.forEach(other => {
        if (other !== item) {
          other.querySelector('.faq-content')?.classList.add('hidden');
          other.querySelector('.faq-trigger')?.setAttribute('aria-expanded', 'false');
          const otherIcon = other.querySelector('.faq-icon');
          if (otherIcon) otherIcon.style.transform = 'rotate(0deg)';
        }
      });

      if (isOpen) {
        content.classList.add('hidden');
        trigger.setAttribute('aria-expanded', 'false');
        if (icon) icon.style.transform = 'rotate(0deg)';
      } else {
        content.classList.remove('hidden');
        trigger.setAttribute('aria-expanded', 'true');
        if (icon) icon.style.transform = 'rotate(180deg)';
      }
    });
  });
}

// -------------------------------------------------------------
// 3. BRAND SHOWCASE TABS (HIKVISION, ZELT, SAMSUNG)
// -------------------------------------------------------------
function initBrandTabs() {
  const tabBtns = document.querySelectorAll('.brand-tab-btn');
  const panels = document.querySelectorAll('.brand-panel');
  if (!tabBtns.length || !panels.length) return;

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-target');
      if (!targetId) return;

      // Update buttons
      tabBtns.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });

      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      // Update panels
      panels.forEach(p => {
        if (p.id === targetId) {
          p.classList.remove('hidden');
          p.classList.add('block');
        } else {
          p.classList.add('hidden');
          p.classList.remove('block');
        }
      });
    });
  });
}

// -------------------------------------------------------------
// 4. PORTOFOLIO BENTO CARD CLICK & TOUCH INTERACTION
// -------------------------------------------------------------
function initPortfolioBento() {
  const cards = document.querySelectorAll('.portfolio-bento-card');
  if (!cards.length) return;

  cards.forEach(card => {
    card.addEventListener('click', (e) => {
      // Jika pengguna menekan tautan eksplisit di dalam card, biarkan link berjalan normal
      if (e.target.closest('a')) return;

      const isActive = card.classList.contains('active');
      
      // Tutup card lain agar hanya 1 card yang aktif
      cards.forEach(c => c.classList.remove('active'));

      if (!isActive) {
        card.classList.add('active');
      }
    });
  });

  // Klik di luar area bento card untuk menutup state aktif
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.portfolio-bento-card')) {
      cards.forEach(c => c.classList.remove('active'));
    }
  });
}

// -------------------------------------------------------------
// 5. SERIES STICKY NAV SCROLL SPY, SMOOTH CLICK & URL HASH SYNC
// -------------------------------------------------------------
function initSeriesNavScrollSpy() {
  const pills = document.querySelectorAll('.series-pill');
  if (!pills.length) return;

  const brandSeriesGroups = document.querySelectorAll('[data-brand-series]');
  const subpills = document.querySelectorAll('.series-subpill');
  let manualLockTimer = null;
  let isManualScrolling = false;
  let lastSyncedHash = window.location.hash || '';

  function setManualScrollLock() {
    isManualScrolling = true;
    if (manualLockTimer) clearTimeout(manualLockTimer);
    manualLockTimer = setTimeout(() => {
      isManualScrolling = false;
    }, 850);
  }

  function updateUrlHash(newHash) {
    const cleanHash = newHash || '';
    if (window.location.hash === cleanHash && lastSyncedHash === cleanHash) return;
    lastSyncedHash = cleanHash;
    const targetUrl = `${window.location.pathname}${window.location.search}${cleanHash}`;
    window.history.replaceState(null, '', targetUrl);
  }

  function switchBrandSeries(brandName) {
    if (!brandSeriesGroups.length || !brandName) return;
    brandSeriesGroups.forEach(group => {
      if (group.getAttribute('data-brand-series') === brandName) {
        group.classList.remove('hidden');
        group.classList.add('flex');
      } else {
        group.classList.add('hidden');
        group.classList.remove('flex');
      }
    });
  }

  function activateBrandUI(brandName, activeSubHash = null) {
    if (!brandName) return;
    pills.forEach(p => {
      p.classList.toggle('active', p.getAttribute('data-brand') === brandName);
    });
    switchBrandSeries(brandName);
    const targetGroup = document.querySelector(`[data-brand-series="${brandName}"]`);
    if (targetGroup) {
      const groupPills = targetGroup.querySelectorAll('.series-subpill');
      groupPills.forEach((sp, idx) => {
        const isMatch = activeSubHash ? sp.getAttribute('href') === activeSubHash : idx === 0;
        sp.classList.toggle('active', isMatch);
      });
    }
  }

  const sections = [];
  pills.forEach(pill => {
    const hash = pill.getAttribute('href');
    if (hash && hash.startsWith('#')) {
      const el = document.querySelector(hash);
      if (el) {
        sections.push({ pill, el, hash });
        pill.addEventListener('click', (e) => {
          e.preventDefault();
          setManualScrollLock();
          const brandName = pill.getAttribute('data-brand');
          activateBrandUI(brandName);
          updateUrlHash(hash);
          el.scrollIntoView({ behavior: 'smooth' });
        });
      }
    }
  });

  const subSections = [];
  if (subpills.length) {
    subpills.forEach(pill => {
      const hash = pill.getAttribute('href');
      if (hash && hash.startsWith('#')) {
        const el = document.querySelector(hash);
        if (el) {
          const group = pill.closest('[data-brand-series]');
          const brandName = group ? group.getAttribute('data-brand-series') : null;
          subSections.push({ pill, el, brandName, hash });

          pill.addEventListener('click', (e) => {
            e.preventDefault();
            setManualScrollLock();
            activateBrandUI(brandName, hash);
            updateUrlHash(hash);
            el.scrollIntoView({ behavior: 'smooth' });
          });
        }
      }
    });
  }

  if (!sections.length) return;

  function applyHashTarget(hash, smooth = false) {
    if (!hash) return false;
    const brandMatch = sections.find(s => s.hash === hash);
    if (brandMatch) {
      setManualScrollLock();
      activateBrandUI(brandMatch.pill.getAttribute('data-brand'));
      lastSyncedHash = hash;
      brandMatch.el.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto' });
      return true;
    }
    const subMatch = subSections.find(s => s.hash === hash);
    if (subMatch) {
      setManualScrollLock();
      activateBrandUI(subMatch.brandName, hash);
      lastSyncedHash = hash;
      subMatch.el.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto' });
      return true;
    }
    return false;
  }

  function updateActivePill() {
    if (isManualScrolling) return;

    const scrollPos = window.scrollY + 220;
    const firstSectionTop = sections[0].el.getBoundingClientRect().top + window.scrollY;

    // Jika masih di area Hero (di atas bagian katalog Hikvision)
    if (scrollPos < firstSectionTop) {
      activateBrandUI(sections[0].pill.getAttribute('data-brand'));
      updateUrlHash('');
      return;
    }

    let current = sections[0];
    for (let i = 0; i < sections.length; i++) {
      const top = sections[i].el.getBoundingClientRect().top + window.scrollY;
      if (top <= scrollPos) {
        current = sections[i];
      }
    }

    if (current) {
      const activeBrand = current.pill.getAttribute('data-brand');
      let activeSubHash = null;

      if (activeBrand) {
        const brandSubs = subSections.filter(s => s.brandName === activeBrand);
        if (brandSubs.length) {
          let currentSub = brandSubs[0];
          for (let j = 0; j < brandSubs.length; j++) {
            const subTop = brandSubs[j].el.getBoundingClientRect().top + window.scrollY;
            if (subTop <= scrollPos) {
              currentSub = brandSubs[j];
            }
          }
          if (currentSub) activeSubHash = currentSub.hash;
        }
      }

      activateBrandUI(activeBrand, activeSubHash);
      updateUrlHash(current.hash);
    }
  }

  let spyTicking = false;
  window.addEventListener('scroll', () => {
    if (!spyTicking) {
      window.requestAnimationFrame(() => {
        updateActivePill();
        spyTicking = false;
      });
      spyTicking = true;
    }
  }, { passive: true });

  window.addEventListener('hashchange', () => {
    applyHashTarget(window.location.hash, true);
  });

  // Tangani hash awal (mis. saat masuk via produk/#zelt atau produk/#samsung)
  if (!applyHashTarget(window.location.hash, false)) {
    window.requestAnimationFrame(updateActivePill);
  }
}

// -------------------------------------------------------------
// 5b. BRAND PAGE SERIES NAV: ikuti posisi scroll (tidak menetap)
// -------------------------------------------------------------
function initBrandSeriesScrollSpy() {
  const nav = document.getElementById('brand-series-nav');
  if (!nav || document.querySelector('.series-pill')) return;

  const pills = Array.from(nav.querySelectorAll('.series-subpill'));
  const items = pills
    .map(pill => {
      const hash = pill.getAttribute('href');
      const el = hash && hash.startsWith('#') ? document.querySelector(hash) : null;
      return el ? { pill, el } : null;
    })
    .filter(Boolean);
  if (!items.length) return;

  const scroller = nav.querySelector('.no-scrollbar');
  let lockTimer = null;
  let locked = false;
  let activePill = null;

  function setActive(pill) {
    if (pill === activePill) return;
    activePill = pill;
    pills.forEach(p => p.classList.toggle('active', p === pill));
    // Pada layar kecil, geser bar agar pill aktif tetap terlihat
    if (scroller && scroller.scrollWidth > scroller.clientWidth) {
      const target = pill.offsetLeft - (scroller.clientWidth - pill.offsetWidth) / 2;
      scroller.scrollTo({ left: Math.max(0, target), behavior: 'smooth' });
    }
  }

  function update() {
    if (locked) return;
    const pos = window.scrollY + 220;
    let current = items[0];
    items.forEach(item => {
      const top = item.el.getBoundingClientRect().top + window.scrollY;
      if (top <= pos) current = item;
    });
    // Jika sudah di dasar halaman, aktifkan seri terakhir
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
      current = items[items.length - 1];
    }
    setActive(current.pill);
  }

  items.forEach(item => {
    item.pill.addEventListener('click', (e) => {
      e.preventDefault();
      locked = true;
      clearTimeout(lockTimer);
      lockTimer = setTimeout(() => { locked = false; update(); }, 900);
      setActive(item.pill);
      item.el.scrollIntoView({ behavior: 'smooth' });
    });
  });

  let ticking = false;
  window.addEventListener('scroll', () => {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(() => { update(); ticking = false; });
  }, { passive: true });

  update();
}

// -------------------------------------------------------------
// 6. SCROLL REVEAL ANIMATIONS (Smooth Staggered Reveal Across All Pages)
// -------------------------------------------------------------
function initScrollReveal() {
  if (!('IntersectionObserver' in window)) return;
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const targetSelectors = [
    // Cards & Portfolio Bento
    '.card-clean',
    '.product-landing-block',
    '.accessory-tile',
    '.portfolio-card-item',
    '.portfolio-bento-card',
    '.faq-item',
    '#featuredArticleCard',
    // Section Headers (exclude top page hero sections)
    '#keunggulan-smart-board > div > div:first-child',
    '#merek-smart-board > div > div:first-child',
    '#galeri-pemasangan > div > div:first-child',
    '#artikel-edukasi > div > div:first-child',
    '#faq-smart-board > div > div:first-child',
    '#konsultasi-cta > div',
    // Produk Catalog Brand/Series Headers & Closing CTA
    '#hikvision > div:first-child',
    '#zelt > div:first-child',
    '#samsung > div:first-child',
    '.series-card-container > div:first-child',
    '[aria-labelledby="cta-catalog-title"] > div',
    // Artikel Hub & Detail Article Sections
    '#regularArticlesHeader',
    'article > section',
    // Contact Page Map Wrapper
    '#contact-details .grid > div:last-child'
  ];

  const rawTargets = Array.from(document.querySelectorAll(targetSelectors.join(', ')));
  // Filter duplicates and elements inside sticky bars or hidden brand panels
  const seen = new Set();
  const targets = rawTargets.filter(el => {
    if (seen.has(el)) return false;
    if (el.closest('#series-nav-bar') || el.closest('.brand-panel')) return false;
    seen.add(el);
    return true;
  });

  if (!targets.length) return;

  // Assign subtle horizontal stagger for sibling cards in the same grid/flex group
  const parentGroups = new Map();
  targets.forEach(el => {
    const parent = el.parentElement;
    if (!parent) return;
    if (!parentGroups.has(parent)) parentGroups.set(parent, []);
    parentGroups.get(parent).push(el);
  });

  parentGroups.forEach(group => {
    if (group.length > 1) {
      group.forEach((el, index) => {
        const step = Math.min(index % 3, 2);
        if (step > 0) {
          el.style.setProperty('--reveal-delay', `${step * 75}ms`);
        }
      });
    }
  });

  function markRevealed(el) {
    if (el.classList.contains('is-revealed')) return;
    el.classList.add('is-revealed');

    const delayMs = parseInt(el.style.getPropertyValue('--reveal-delay') || '0', 10) || 0;
    const finishReveal = () => {
      el.classList.add('reveal-completed');
      el.style.removeProperty('--reveal-delay');
    };

    const onEnd = (e) => {
      if (e.target === el && e.propertyName === 'transform') {
        finishReveal();
        el.removeEventListener('transitionend', onEnd);
      }
    };
    el.addEventListener('transitionend', onEnd);
    setTimeout(finishReveal, 750 + delayMs);
  }

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        markRevealed(entry.target);
        obs.unobserve(entry.target);
      }
    });
  }, {
    root: null,
    rootMargin: '0px 0px -20px 0px',
    threshold: 0.01
  });

  targets.forEach(target => {
    target.classList.add('scroll-reveal');
  });

  // Ensure initial hidden state commits before revealing elements already in the viewport
  window.requestAnimationFrame(() => {
    window.requestAnimationFrame(() => {
      targets.forEach(target => {
        const rect = target.getBoundingClientRect();
        if (rect.height > 0 && rect.top < window.innerHeight * 0.96 && rect.bottom > 0) {
          markRevealed(target);
        } else {
          observer.observe(target);
        }
      });
    });
  });
}

// -------------------------------------------------------------
// 7. ARTICLE CATEGORY FILTER & LIVE SEARCH
// -------------------------------------------------------------
function initArticleCategoryFilter() {
  const filterBtns = document.querySelectorAll('[data-article-filter]');
  const searchInput = document.getElementById('articleSearchInput');
  const clearSearchBtn = document.getElementById('clearArticleSearch');
  const countLabel = document.getElementById('articleCountLabel');
  const emptyState = document.getElementById('articleEmptyState');
  const resetBtn = document.getElementById('resetArticleFilters');
  const regularHeader = document.getElementById('regularArticlesHeader');
  const regularTitle = document.getElementById('regular-articles-title');
  const cards = document.querySelectorAll('[data-article-category]');

  if (!cards.length) return;

  let activeCategory = 'all';
  let searchQuery = '';

  const categoryTitles = {
    all: 'Semua Panduan & Wawasan',
    panduan: 'Panduan & Tips Lainnya',
    teknologi: 'Teknologi & Komparasi',
    institusi: 'Kampus & Pengadaan'
  };

  function applyFilters() {
    let visibleCount = 0;
    let regularVisibleCount = 0;
    const normalizedQuery = searchQuery.trim().toLowerCase();

    cards.forEach(card => {
      const cat = card.getAttribute('data-article-category');
      const matchesCat = activeCategory === 'all' || cat === activeCategory;
      const cardText = card.textContent.toLowerCase();
      const matchesQuery = !normalizedQuery || cardText.includes(normalizedQuery);

      if (matchesCat && matchesQuery) {
        card.classList.remove('hidden');
        visibleCount++;
        if (card.id !== 'featuredArticleCard') {
          regularVisibleCount++;
        }
      } else {
        card.classList.add('hidden');
      }
    });

    if (countLabel) {
      countLabel.textContent = `${visibleCount} Artikel Tersedia`;
    }
    if (regularTitle) {
      regularTitle.textContent = normalizedQuery
        ? `Hasil Pencarian (${visibleCount})`
        : (categoryTitles[activeCategory] || categoryTitles.all);
    }
    if (regularHeader) {
      regularHeader.classList.toggle('hidden', regularVisibleCount === 0);
    }
    if (emptyState) {
      emptyState.classList.toggle('hidden', visibleCount > 0);
    }
    if (clearSearchBtn) {
      clearSearchBtn.classList.toggle('hidden', normalizedQuery.length === 0);
    }
  }

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      activeCategory = btn.getAttribute('data-article-filter') || 'all';

      filterBtns.forEach(b => {
        b.classList.remove('active', 'bg-navy', 'text-white', 'border-navy', 'shadow-sm', 'font-bold');
        b.classList.add('bg-slate-50', 'text-slate-700', 'border-slate-200/70', 'font-semibold');
        b.setAttribute('aria-pressed', 'false');
        const badge = b.querySelector('.article-cat-badge');
        if (badge) {
          badge.classList.remove('bg-white/20', 'text-white');
          badge.classList.add('bg-white', 'text-slate-500', 'border', 'border-slate-200');
        }
      });
      btn.classList.add('active', 'bg-navy', 'text-white', 'border-navy', 'shadow-sm', 'font-bold');
      btn.classList.remove('bg-slate-50', 'text-slate-700', 'border-slate-200/70', 'font-semibold');
      btn.setAttribute('aria-pressed', 'true');
      const activeBadge = btn.querySelector('.article-cat-badge');
      if (activeBadge) {
        activeBadge.classList.add('bg-white/20', 'text-white');
        activeBadge.classList.remove('bg-white', 'text-slate-500', 'border', 'border-slate-200');
      }

      applyFilters();
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value || '';
      applyFilters();
    });
  }

  if (clearSearchBtn && searchInput) {
    clearSearchBtn.addEventListener('click', () => {
      searchInput.value = '';
      searchQuery = '';
      applyFilters();
      searchInput.focus();
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      if (searchInput) searchInput.value = '';
      searchQuery = '';
      const allBtn = document.querySelector('[data-article-filter="all"]');
      if (allBtn) {
        allBtn.click();
      } else {
        activeCategory = 'all';
        applyFilters();
      }
    });
  }
}
