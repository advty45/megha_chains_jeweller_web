// Interactive Component Controllers — MEGHA CHAINS & JEWELLERS
(function (global) {
  'use strict';

  const D = global.MEGHA_DATA;
  const I = global.MEGHA_ICONS;

  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* =========================================================
     1. SCROLL REVEAL OBSERVER
     ========================================================= */
  function initScrollReveals() {
    const els = document.querySelectorAll('.reveal');
    if (!els.length) return;

    if (prefersReducedMotion || typeof IntersectionObserver === 'undefined') {
      els.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    els.forEach((el) => observer.observe(el));
  }

  /* =========================================================
     2. HEADER SCROLL STATE & MOBILE DRAWER
     ========================================================= */
  function initHeader() {
    const header = document.getElementById('site-header');
    const openBtn = document.getElementById('mobile-menu-open');
    const drawerRoot = document.getElementById('mobile-drawer-root');
    const backdrop = document.getElementById('mobile-drawer-backdrop');
    const closeBtn = document.getElementById('mobile-drawer-close');

    if (header) {
      const updateScroll = () => {
        if (window.scrollY > 28) {
          header.classList.add('is-scrolled');
        } else {
          header.classList.remove('is-scrolled');
        }
      };
      updateScroll();
      window.addEventListener('scroll', updateScroll, { passive: true });
    }

    function openDrawer() {
      if (!drawerRoot) return;
      drawerRoot.classList.remove('hidden');
      if (openBtn) openBtn.setAttribute('aria-expanded', 'true');
    }

    function closeDrawer() {
      if (!drawerRoot) return;
      drawerRoot.classList.add('hidden');
      if (openBtn) openBtn.setAttribute('aria-expanded', 'false');
    }

    if (openBtn) openBtn.addEventListener('click', openDrawer);
    if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
    if (backdrop) backdrop.addEventListener('click', closeDrawer);

    if (drawerRoot) {
      drawerRoot.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', closeDrawer);
      });
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && drawerRoot && !drawerRoot.classList.contains('hidden')) {
        closeDrawer();
      }
    });
  }

  /* =========================================================
     3. HERO INTERACTIVE LALA & PARALLAX
     ========================================================= */
  function initHero() {
    const heroSection = document.getElementById('top');
    const stage = document.getElementById('lala-stage');
    const dragTrack = document.getElementById('lala-drag-track');
    const speechBubble = document.getElementById('lala-speech-bubble');
    const speechTextEl = document.getElementById('lala-speech-text');
    const hintLabelEl = document.getElementById('lala-hint-label');
    const prevBtn = document.getElementById('lala-prev-btn');
    const nextBtn = document.getElementById('lala-next-btn');
    const backdropWrap = document.getElementById('hero-backdrop-wrap');

    if (!heroSection || !stage || !dragTrack) return;

    let lalaPos = 62;
    let hasMovedLala = false;
    let isDragging = false;
    let dragStart = null;

    function getSpeechForPosition(percent) {
      if (percent < 26) return 'Welcome to Megha!';
      if (percent < 52) return 'Looking for something special?';
      if (percent < 78) return 'Explore our latest collections.';
      return "Let's find your perfect jewellery!";
    }

    function renderLala() {
      const translateXPercent = ((lalaPos - 50) / 50) * 32;
      dragTrack.style.transform = `translateX(${translateXPercent}%)`;
      if (speechBubble) {
        speechBubble.style.transform = `translateX(${translateXPercent * 0.65}%)`;
      }
      if (speechTextEl) {
        speechTextEl.textContent = getSpeechForPosition(lalaPos);
      }
      if (hintLabelEl) {
        hintLabelEl.textContent = !hasMovedLala ? 'Move me' : 'Guide Lala';
      }
    }

    function moveLalaBy(delta) {
      hasMovedLala = true;
      lalaPos = Math.max(5, Math.min(95, lalaPos + delta));
      renderLala();
    }

    dragTrack.addEventListener('pointerdown', (e) => {
      try {
        if (typeof dragTrack.setPointerCapture === 'function') {
          dragTrack.setPointerCapture(e.pointerId);
        }
      } catch (_) {}
      isDragging = true;
      dragTrack.classList.add('is-dragging');
      dragStart = { clientX: e.clientX, startPos: lalaPos };
    });

    dragTrack.addEventListener('pointermove', (e) => {
      if (!isDragging || !dragStart) return;
      const width = stage.clientWidth || 320;
      const dx = e.clientX - dragStart.clientX;
      const deltaPercent = (dx / Math.max(160, width * 0.55)) * 100;
      if (Math.abs(dx) > 3) {
        hasMovedLala = true;
      }
      lalaPos = Math.max(5, Math.min(95, dragStart.startPos + deltaPercent));
      renderLala();
    });

    function endDrag(e) {
      try {
        if (
          typeof dragTrack.hasPointerCapture === 'function' &&
          dragTrack.hasPointerCapture(e.pointerId)
        ) {
          dragTrack.releasePointerCapture(e.pointerId);
        }
      } catch (_) {}
      isDragging = false;
      dragTrack.classList.remove('is-dragging');
      dragStart = null;
    }

    dragTrack.addEventListener('pointerup', endDrag);
    dragTrack.addEventListener('pointercancel', endDrag);

    if (prevBtn) prevBtn.addEventListener('click', () => moveLalaBy(-16));
    if (nextBtn) nextBtn.addEventListener('click', () => moveLalaBy(16));

    stage.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        moveLalaBy(-12);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        moveLalaBy(12);
      }
    });

    if (!prefersReducedMotion) {
      let ticking = false;
      const updateParallax = () => {
        ticking = false;
        const rect = heroSection.getBoundingClientRect();
        const total = Math.max(1, rect.height);
        const progress = Math.max(0, Math.min(1, -rect.top / total));
        stage.style.transform = `translateY(${progress * 42}px)`;
        if (backdropWrap) {
          backdropWrap.style.transform = `translateY(${progress * 28}px)`;
        }
      };

      window.addEventListener(
        'scroll',
        () => {
          if (!ticking) {
            ticking = true;
            window.requestAnimationFrame(updateParallax);
          }
        },
        { passive: true }
      );
    }

    renderLala();
  }

  /* =========================================================
     4. CIRCULAR CATEGORIES
     ========================================================= */
  function initCircularCategories(onSelectCategory) {
    const strip = document.getElementById('circular-categories-strip');
    if (!strip) return;

    function render(selectedCategory) {
      strip.innerHTML = D.CIRCULAR_CATEGORIES.map((category) => {
        const isSelected = selectedCategory === category.filterValue;
        return `
          <button
            type="button"
            data-filter-value="${I.escapeHtml(category.filterValue)}"
            class="category-circle-btn group ${isSelected ? 'is-selected' : ''}"
          >
            <div class="category-ring">
              ${I.renderJewelleryVisualHtml({
                imageSrc: category.imageSrc,
                alt: `${category.label} category jewellery`,
                silhouette: category.silhouette,
                expectedFilename: category.expectedFilename,
                extraClass: 'category-visual-inner',
                hoverZoom: true,
                showFilenameHint: false,
              })}
            </div>
            <span class="category-label">${I.escapeHtml(category.label)}</span>
          </button>
        `;
      }).join('');

      strip.querySelectorAll('.category-circle-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          const val = btn.getAttribute('data-filter-value') || 'All';
          onSelectCategory(val);
          const catalogueEl = document.getElementById('catalogue');
          if (catalogueEl) {
            catalogueEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
          } else {
            window.location.href = `${D.assetUrl('html/catalogue.html')}?category=${encodeURIComponent(val)}`;
          }
        });
      });
    }

    render('All');
    return { updateSelected: render };
  }

  /* =========================================================
     5. QUOTE MARQUEE
     ========================================================= */
  function initQuoteMarquee() {
    const track = document.getElementById('quote-marquee-track');
    if (!track) return;

    const repeated = [...D.QUOTE_BANDS, ...D.QUOTE_BANDS];
    track.innerHTML = repeated
      .map(
        (quote) => `
      <div class="marquee-item">
        <div class="marquee-quote-pair">
          <span style="font-weight: 500; color: #FFFDF8;">${I.escapeHtml(quote.en)}</span>
          <span style="color: #C6A15B;" aria-hidden="true">·</span>
          <span style="font-weight: 500; color: #E4CB91;" lang="hi">${I.escapeHtml(quote.hi)}</span>
        </div>
        <span class="marquee-dot" aria-hidden="true"></span>
      </div>
    `
      )
      .join('');
  }

  /* =========================================================
     6. COLLECTIONS & INSTAGRAM REELS + VIDEO CONTROLS
     ========================================================= */
  function renderVideoReelHtml(opts) {
    const { src, poster, loopEndSeconds } = opts;
    const resolvedSrc = D.assetUrl(src);
    const resolvedPoster = poster ? D.assetUrl(poster) : '';

    return `
      <div class="video-reel-container" data-loop-end="${loopEndSeconds ? String(loopEndSeconds) : ''}">
        <video
          src="${I.escapeHtml(resolvedSrc)}"
          ${resolvedPoster ? `poster="${I.escapeHtml(resolvedPoster)}"` : ''}
          ${prefersReducedMotion ? '' : 'autoplay'}
          ${loopEndSeconds ? '' : 'loop'}
          muted
          playsinline
          preload="metadata"
          class="video-reel-el"
        ></video>
        <div class="video-reel-top-mask" aria-hidden="true"></div>
        <div class="video-reel-controls">
          <button
            type="button"
            class="video-ctrl-btn js-video-play-btn"
            aria-label="${prefersReducedMotion ? 'Play showcase video' : 'Pause showcase video'}"
          >
            ${prefersReducedMotion ? I.iconSvg('play', 14) : I.iconSvg('pause', 14)}
          </button>
          <button
            type="button"
            class="video-ctrl-btn js-video-mute-btn"
            aria-label="Unmute showcase video"
          >
            ${I.iconSvg('volumeX', 14)}
          </button>
        </div>
      </div>
    `;
  }

  function bindVideoReels(container) {
    container.querySelectorAll('.video-reel-container').forEach((wrap) => {
      const video = wrap.querySelector('video');
      const playBtn = wrap.querySelector('.js-video-play-btn');
      const muteBtn = wrap.querySelector('.js-video-mute-btn');
      const loopEnd = parseFloat(wrap.getAttribute('data-loop-end') || '0');

      if (!video) return;

      if (loopEnd > 0) {
        video.addEventListener('timeupdate', () => {
          if (video.currentTime >= loopEnd) {
            video.currentTime = 0;
            if (!video.paused) {
              void video.play().catch(() => {});
            }
          }
        });
      }

      const syncPlayIcon = () => {
        if (!playBtn) return;
        const playing = !video.paused;
        playBtn.innerHTML = playing ? I.iconSvg('pause', 14) : I.iconSvg('play', 14);
        playBtn.setAttribute('aria-label', playing ? 'Pause showcase video' : 'Play showcase video');
      };

      const syncMuteIcon = () => {
        if (!muteBtn) return;
        muteBtn.innerHTML = video.muted ? I.iconSvg('volumeX', 14) : I.iconSvg('volume2', 14);
        muteBtn.setAttribute(
          'aria-label',
          video.muted ? 'Unmute showcase video' : 'Mute showcase video'
        );
      };

      video.addEventListener('play', syncPlayIcon);
      video.addEventListener('pause', syncPlayIcon);

      if (playBtn) {
        playBtn.addEventListener('click', (e) => {
          e.preventDefault();
          e.stopPropagation();
          if (video.paused) {
            void video.play().catch(() => {});
          } else {
            video.pause();
          }
          syncPlayIcon();
        });
      }

      if (muteBtn) {
        muteBtn.addEventListener('click', (e) => {
          e.preventDefault();
          e.stopPropagation();
          video.muted = !video.muted;
          syncMuteIcon();
        });
      }
    });
  }

  function initCollections(onExploreCollection) {
    const grid = document.getElementById('collections-grid');
    const reelsGrid = document.getElementById('instagram-reels-grid');

    if (grid) {
      grid.innerHTML = D.MAIN_COLLECTIONS.map((col, idx) => {
        const isHeroSpan = idx === 0;
        const isVideoSpotlight = col.id === 'temple' && col.videoSrc;
        const mediaMarkup = isVideoSpotlight
          ? renderVideoReelHtml({
              src: col.videoSrc,
              poster: col.imageSrc,
              loopEndSeconds: col.loopEndSeconds,
            })
          : I.renderJewelleryVisualHtml({
              imageSrc: col.imageSrc,
              alt: `${col.name} jewellery collection at Megha`,
              silhouette: col.silhouette,
              extraClass: 'w-full h-full',
              hoverZoom: true,
            });

        return `
          <article class="collection-card group ${isHeroSpan ? 'is-hero-span' : ''}">
            <div class="collection-media-wrap">
              ${mediaMarkup}
            </div>
            <div class="collection-body">
              <div>
                <div class="collection-number-row">
                  <span>${I.escapeHtml(col.number)}</span>
                  <span class="collection-number-line" aria-hidden="true"></span>
                </div>
                <h3 class="collection-name">${I.escapeHtml(col.name)}</h3>
                <p class="collection-desc">${I.escapeHtml(col.description)}</p>
              </div>
              <div class="collection-actions">
                <button
                  type="button"
                  data-filter-key="${I.escapeHtml(col.filterKey)}"
                  class="btn-explore-sm js-collection-explore"
                >
                  <span>Explore</span>
                  <span style="color: #E4CB91; display: inline-flex;">${I.iconSvg('arrowUpRight', 14)}</span>
                </button>
                <a
                  href="${I.escapeHtml(
                    D.getWhatsappUrl(
                      `Hello Megha Chains & Jewellers, I would like to enquire about your ${col.name} collection.`
                    )
                  )}"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="btn-wa-sm"
                >
                  <span style="color: #A98646; display: inline-flex;">${I.iconSvg('messageCircle', 14)}</span>
                  <span>WhatsApp Enquiry</span>
                </a>
              </div>
            </div>
          </article>
        `;
      }).join('');

      bindVideoReels(grid);

      grid.querySelectorAll('.js-collection-explore').forEach((btn) => {
        btn.addEventListener('click', () => {
          const key = btn.getAttribute('data-filter-key') || 'All';
          onExploreCollection(key);
          const catalogueEl = document.getElementById('catalogue');
          if (catalogueEl) {
            catalogueEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
          } else {
            window.location.href = `${D.assetUrl('html/catalogue.html')}?category=${encodeURIComponent(key)}`;
          }
        });
      });
    }

    if (reelsGrid) {
      reelsGrid.innerHTML = D.INSTAGRAM_REELS.map(
        (reel) => `
        <div class="reel-phone-card group">
          <div class="reel-phone-screen">
            ${renderVideoReelHtml({
              src: reel.videoSrc,
              poster: reel.posterSrc,
              loopEndSeconds: reel.loopEndSeconds,
            })}
            <div class="reel-bottom-gradient"></div>
            <a
              href="${I.escapeHtml(D.BRAND_INFO.instagramHref)}"
              target="_blank"
              rel="noopener noreferrer"
              class="reel-caption-link"
            >
              <p class="reel-handle">${I.escapeHtml(D.BRAND_INFO.instagramHandle)}</p>
              <h4 class="reel-card-title">${I.escapeHtml(reel.title)}</h4>
              <p class="reel-card-desc">${I.escapeHtml(reel.caption)}</p>
            </a>
          </div>
        </div>
      `
      ).join('');

      bindVideoReels(reelsGrid);
    }
  }

  /* =========================================================
     7. CATALOGUE (SEARCH, FILTERS, WISHLIST, SHELVES, MODAL)
     ========================================================= */
  function initCatalogue(initialCategory, onCategoryChange) {
    const section = document.getElementById('catalogue');
    if (!section) return null;

    const state = {
      activeCategoryFilter: initialCategory || 'All',
      searchQuery: '',
      showFilters: false,
      selectedVariety: 'All',
      selectedAvailability: 'All',
      selectedMetal: 'All',
      selectedKarat: 'All',
      selectedSize: 'All',
      selectedWeightRange: 'All',
      labourFilter: 'All',
      wishlistOnly: false,
      wishlistIds: [],
      detailProduct: null,
      detailAngleIndex: 0,
    };

    const searchInput = document.getElementById('catalogue-search-input');
    const wishlistBtn = document.getElementById('catalogue-wishlist-btn');
    const wishlistCountEl = document.getElementById('catalogue-wishlist-count');
    const filtersToggleBtn = document.getElementById('catalogue-filters-toggle');
    const filterPanel = document.getElementById('catalogue-filter-panel');
    const filterResetHeaderBtn = document.getElementById('filter-panel-reset-btn');
    const productTypeSelect = document.getElementById('filter-product-type');
    const varietySelect = document.getElementById('filter-variety');
    const metalSelect = document.getElementById('filter-metal');
    const karatSelect = document.getElementById('filter-karat');
    const availabilitySelect = document.getElementById('filter-availability');
    const sizeSelect = document.getElementById('filter-size');
    const weightSelect = document.getElementById('filter-weight');
    const labourSelect = document.getElementById('filter-labour');

    const filteredWrap = document.getElementById('catalogue-filtered-view');
    const filteredSummaryText = document.getElementById('filtered-summary-text');
    const filteredSummaryReset = document.getElementById('filtered-summary-reset');
    const filteredGrid = document.getElementById('catalogue-filtered-grid');
    const emptyStateBox = document.getElementById('catalogue-empty-state');
    const emptyResetBtn = document.getElementById('catalogue-empty-reset');
    const shelvesWrap = document.getElementById('catalogue-shelves-view');

    const modalRoot = document.getElementById('pdp-modal');
    const modalDialog = document.getElementById('pdp-modal-dialog');
    const modalContent = document.getElementById('pdp-modal-content');
    const modalCloseBtn = document.getElementById('pdp-modal-close');

    // Populate Product Type & Variety selects
    if (productTypeSelect) {
      productTypeSelect.innerHTML = D.PRODUCT_TYPE_OPTIONS.map(
        (type) => `<option value="${I.escapeHtml(type)}">${I.escapeHtml(type)}</option>`
      ).join('');
    }
    if (varietySelect) {
      const varieties = ['All', ...Array.from(new Set(D.CATALOGUE_PRODUCTS.map((p) => p.varietyName)))];
      varietySelect.innerHTML = varieties
        .map((v) => `<option value="${I.escapeHtml(v)}">${I.escapeHtml(v)}</option>`)
        .join('');
    }

    function hasActiveFilter() {
      return (
        state.activeCategoryFilter !== 'All' ||
        state.searchQuery.trim() !== '' ||
        state.selectedVariety !== 'All' ||
        state.selectedAvailability !== 'All' ||
        state.selectedMetal !== 'All' ||
        state.selectedKarat !== 'All' ||
        state.selectedSize !== 'All' ||
        state.selectedWeightRange !== 'All' ||
        state.labourFilter !== 'All' ||
        state.wishlistOnly
      );
    }

    function getFilteredProducts() {
      return D.CATALOGUE_PRODUCTS.filter((product) => {
        if (state.activeCategoryFilter !== 'All') {
          const needle = state.activeCategoryFilter.toLowerCase();
          const matchesShelf = product.shelf.toLowerCase() === needle;
          const matchesType = product.productType.toLowerCase().includes(needle);
          const matchesCategoryTag = product.categories.some(
            (cat) => cat.toLowerCase() === needle || cat.toLowerCase().includes(needle)
          );
          if (!matchesShelf && !matchesType && !matchesCategoryTag) return false;
        }

        if (state.searchQuery.trim() !== '') {
          const q = state.searchQuery.toLowerCase();
          const hay = `${product.name} ${product.description || ''} ${product.sku} ${product.varietyName} ${product.productType} ${product.shelf} ${product.categories.join(' ')}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }

        if (state.selectedVariety !== 'All' && product.varietyName !== state.selectedVariety) {
          return false;
        }
        if (
          state.selectedAvailability !== 'All' &&
          product.availability !== state.selectedAvailability
        ) {
          return false;
        }
        if (state.selectedMetal !== 'All' && product.metalName !== state.selectedMetal) {
          return false;
        }
        if (state.wishlistOnly && !state.wishlistIds.includes(product.id)) {
          return false;
        }
        if (state.selectedKarat !== 'All' && product.karat !== state.selectedKarat) return false;
        if (state.selectedSize !== 'All' && product.size !== state.selectedSize) return false;
        if (state.selectedWeightRange !== 'All' && !product.netWeight && !product.grossWeight) {
          return false;
        }
        if (state.labourFilter !== 'All' && !product.labourPercentage) return false;

        return true;
      });
    }

    function renderProductCardHtml(product) {
      const isSaved = state.wishlistIds.includes(product.id);
      const weightText =
        product.netWeight || product.grossWeight
          ? `Net: ${product.netWeight ?? '—'} · Gross: ${product.grossWeight ?? '—'}`
          : 'Net & Gross weight: Confirm at showroom';
      const priceText = product.price ? product.price : product.availability;

      return `
        <article class="product-card group">
          <div>
            <div class="product-media">
              ${I.renderJewelleryVisualHtml({
                imageSrc: product.imageSrc,
                alt: product.name,
                silhouette: product.silhouette,
                expectedFilename: product.expectedFilename,
                extraClass: 'product-media-inner',
                hoverZoom: true,
              })}
              <button
                type="button"
                data-wishlist-id="${I.escapeHtml(product.id)}"
                aria-label="${isSaved ? `Remove ${I.escapeHtml(product.name)} from wishlist` : `Save ${I.escapeHtml(product.name)} to wishlist`}"
                class="wishlist-heart-btn js-toggle-wishlist ${isSaved ? 'is-saved' : ''}"
              >
                ${I.iconSvg('heart', 16, '', isSaved)}
              </button>
            </div>
            <div class="product-meta-top">
              <span>${I.escapeHtml(product.sku)}</span>
              <span aria-hidden="true">·</span>
              <span>${I.escapeHtml(product.varietyName)}</span>
            </div>
            <h4 class="product-title">${I.escapeHtml(product.name)}</h4>
            <div class="product-specs-mini">
              ${
                product.description
                  ? `<p style="color: #67435D; line-height: 1.45; margin-bottom: 0.25rem;">${I.escapeHtml(product.description)}</p>`
                  : ''
              }
              <p>${I.escapeHtml(weightText)}</p>
              <p style="font-weight: 500; color: #A98646;">${I.escapeHtml(priceText)}</p>
            </div>
          </div>
          <div class="product-card-footer">
            <button
              type="button"
              data-product-id="${I.escapeHtml(product.id)}"
              class="product-detail-btn js-open-pdp"
            >
              View Details
            </button>
          </div>
        </article>
      `;
    }

    function bindCardActions(container) {
      container.querySelectorAll('.js-toggle-wishlist').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.getAttribute('data-wishlist-id');
          if (!id) return;
          toggleWishlist(id);
        });
      });

      container.querySelectorAll('.js-open-pdp').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.getAttribute('data-product-id');
          const found = D.CATALOGUE_PRODUCTS.find((p) => p.id === id);
          if (found) openDetailModal(found);
        });
      });
    }

    function toggleWishlist(id) {
      if (state.wishlistIds.includes(id)) {
        state.wishlistIds = state.wishlistIds.filter((item) => item !== id);
      } else {
        state.wishlistIds = [...state.wishlistIds, id];
      }
      renderCatalogue();
      if (state.detailProduct) renderDetailModal();
    }

    function resetAllFilters() {
      state.activeCategoryFilter = 'All';
      state.searchQuery = '';
      state.selectedVariety = 'All';
      state.selectedAvailability = 'All';
      state.selectedMetal = 'All';
      state.selectedKarat = 'All';
      state.selectedSize = 'All';
      state.selectedWeightRange = 'All';
      state.labourFilter = 'All';
      state.wishlistOnly = false;
      if (onCategoryChange) onCategoryChange('All');
      renderCatalogue();
    }

    function openDetailModal(product) {
      state.detailProduct = product;
      state.detailAngleIndex = 0;
      renderDetailModal();
      if (modalRoot) {
        modalRoot.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
      }
    }

    function closeDetailModal() {
      state.detailProduct = null;
      if (modalRoot) {
        modalRoot.classList.add('hidden');
        document.body.style.overflow = '';
      }
    }

    function renderDetailModal() {
      if (!modalContent || !state.detailProduct) return;
      const p = state.detailProduct;
      const isSaved = state.wishlistIds.includes(p.id);
      const related = D.CATALOGUE_PRODUCTS.filter(
        (item) => item.shelf === p.shelf && item.id !== p.id
      ).slice(0, 3);

      const mainVisual = I.renderJewelleryVisualHtml({
        imageSrc: state.detailAngleIndex === 0 ? p.imageSrc : undefined,
        alt: `${p.name} view ${state.detailAngleIndex + 1}`,
        silhouette: p.silhouette,
        expectedFilename:
          state.detailAngleIndex === 0
            ? p.expectedFilename
            : `${p.sku.toLowerCase()}_angle_${state.detailAngleIndex + 1}.webp`,
        extraClass: 'w-full h-full',
      });

      const thumbsHtml = [0, 1, 2]
        .map(
          (angleIdx) => `
        <button
          type="button"
          data-angle-idx="${angleIdx}"
          class="pdp-thumb-btn js-pdp-thumb ${state.detailAngleIndex === angleIdx ? 'is-active' : ''}"
        >
          <div class="pdp-thumb-inner">
            ${I.renderJewelleryVisualHtml({
              imageSrc: angleIdx === 0 ? p.imageSrc : undefined,
              alt: `Thumbnail ${angleIdx + 1}`,
              silhouette: p.silhouette,
              extraClass: 'w-full h-full',
              showFilenameHint: false,
            })}
          </div>
        </button>
      `
        )
        .join('');

      const relatedHtml =
        related.length > 0
          ? `
          <div class="pdp-related-wrap">
            <h4 class="font-display" style="margin-bottom: 1rem; font-size: 1rem; font-weight: 700; color: #321329;">
              Related in ${I.escapeHtml(p.shelf)}
            </h4>
            <div class="pdp-related-grid">
              ${related
                .map(
                  (rel) => `
                <button type="button" data-related-id="${I.escapeHtml(rel.id)}" class="pdp-related-card js-pdp-related">
                  <div style="width: 3.5rem; height: 3.5rem; flex-shrink: 0; overflow: hidden; border-radius: 0.75rem; background-color: #FFFDF8;">
                    ${I.renderJewelleryVisualHtml({
                      imageSrc: rel.imageSrc,
                      alt: rel.name,
                      silhouette: rel.silhouette,
                      extraClass: 'w-full h-full',
                      showFilenameHint: false,
                    })}
                  </div>
                  <div style="min-width: 0;">
                    <p style="overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 0.75rem; font-weight: 700; color: #321329;">
                      ${I.escapeHtml(rel.name)}
                    </p>
                    <p style="margin-top: 2px; font-size: 11px; color: #786A73;">
                      ${I.escapeHtml(rel.sku)}
                    </p>
                  </div>
                </button>
              `
                )
                .join('')}
            </div>
          </div>
        `
          : '';

      modalContent.innerHTML = `
        <div class="pdp-grid">
          <div class="pdp-col-6">
            <div class="pdp-main-stage">${mainVisual}</div>
            <div class="pdp-thumbs-grid">${thumbsHtml}</div>
          </div>
          <div class="pdp-col-6" style="justify-content: space-between;">
            <div>
              <div style="display: flex; align-items: center; gap: 0.5rem; font-size: 0.75rem; font-weight: 600; letter-spacing: 0.05em; text-transform: uppercase; color: #A98646;">
                <span>${I.escapeHtml(p.shelf)}</span>
                <span aria-hidden="true">·</span>
                <span>${I.escapeHtml(p.sku)}</span>
              </div>
              <h3 id="pdp-modal-title" class="font-display" style="margin-top: 0.5rem; font-size: 1.5rem; font-weight: 800; color: #321329;">
                ${I.escapeHtml(p.name)}
              </h3>
              <p style="margin-top: 0.5rem; font-size: 0.875rem; line-height: 1.55; color: #67435D;">
                ${I.escapeHtml(
                  p.description ||
                    'Crafted for Megha Chains & Jewellers, Kanpur. Exact weight, purity stamp, and daily-rate pricing are verified in person before billing.'
                )}
              </p>
              <dl class="pdp-specs-box">
                <div>
                  <dt style="font-weight: 600; color: #786A73;">Product Type</dt>
                  <dd style="margin-top: 2px; font-weight: 600; color: #321329;">${I.escapeHtml(p.productType)}</dd>
                </div>
                <div>
                  <dt style="font-weight: 600; color: #786A73;">Variety Name</dt>
                  <dd style="margin-top: 2px; font-weight: 600; color: #321329;">${I.escapeHtml(p.varietyName)}</dd>
                </div>
                <div>
                  <dt style="font-weight: 600; color: #786A73;">Metal Name</dt>
                  <dd style="margin-top: 2px; font-weight: 600; color: #321329;">${I.escapeHtml(p.metalName)}</dd>
                </div>
                <div>
                  <dt style="font-weight: 600; color: #786A73;">Karat</dt>
                  <dd style="margin-top: 2px; font-weight: 600; color: #321329;">${I.escapeHtml(p.karat || 'Confirmed on enquiry')}</dd>
                </div>
                <div>
                  <dt style="font-weight: 600; color: #786A73;">Net Weight</dt>
                  <dd class="tabular-nums" style="margin-top: 2px; font-weight: 600; color: #321329;">${I.escapeHtml(p.netWeight || 'Awaiting showroom spec')}</dd>
                </div>
                <div>
                  <dt style="font-weight: 600; color: #786A73;">Gross Weight</dt>
                  <dd class="tabular-nums" style="margin-top: 2px; font-weight: 600; color: #321329;">${I.escapeHtml(p.grossWeight || 'Awaiting showroom spec')}</dd>
                </div>
                <div>
                  <dt style="font-weight: 600; color: #786A73;">Availability</dt>
                  <dd style="margin-top: 2px; font-weight: 600; color: #4B193D;">${I.escapeHtml(p.availability)}</dd>
                </div>
                <div>
                  <dt style="font-weight: 600; color: #786A73;">Expected Asset</dt>
                  <dd style="margin-top: 2px; font-weight: 500; color: #67435D; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">
                    ${I.escapeHtml(p.expectedFilename)}
                  </dd>
                </div>
              </dl>
            </div>
            <div style="margin-top: 1.5rem; display: flex; flex-wrap: wrap; gap: 0.75rem;">
              <a
                href="${I.escapeHtml(
                  D.getWhatsappUrl(
                    `Hello Megha Chains & Jewellers, I am enquiring about ${p.name} (${p.sku}). Please share weight and availability.`
                  )
                )}"
                target="_blank"
                rel="noopener noreferrer"
                class="btn-primary-plum"
                style="flex: 1 1 0%; justify-content: center;"
              >
                <span style="color: #E4CB91; display: inline-flex;">${I.iconSvg('messageCircle', 16)}</span>
                <span>Enquire on WhatsApp</span>
              </a>
              <button
                type="button"
                id="pdp-wishlist-btn"
                class="btn-wa-sm"
                style="padding: 0.875rem 1.25rem; font-size: 0.875rem;"
              >
                <span style="display: inline-flex; color: #4B193D;">${I.iconSvg('heart', 16, '', isSaved)}</span>
                <span>${isSaved ? 'Saved' : 'Save'}</span>
              </button>
            </div>
          </div>
        </div>
        ${relatedHtml}
      `;

      modalContent.querySelectorAll('.js-pdp-thumb').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.detailAngleIndex = Number(btn.getAttribute('data-angle-idx') || 0);
          renderDetailModal();
        });
      });

      const pdpWishBtn = document.getElementById('pdp-wishlist-btn');
      if (pdpWishBtn) {
        pdpWishBtn.addEventListener('click', () => toggleWishlist(p.id));
      }

      modalContent.querySelectorAll('.js-pdp-related').forEach((btn) => {
        btn.addEventListener('click', () => {
          const rid = btn.getAttribute('data-related-id');
          const found = D.CATALOGUE_PRODUCTS.find((item) => item.id === rid);
          if (found) {
            state.detailProduct = found;
            state.detailAngleIndex = 0;
            renderDetailModal();
          }
        });
      });
    }

    function renderCatalogue() {
      const active = hasActiveFilter();

      // Sync controls
      if (searchInput && searchInput.value !== state.searchQuery) {
        searchInput.value = state.searchQuery;
      }
      if (productTypeSelect) productTypeSelect.value = state.activeCategoryFilter;
      if (varietySelect) varietySelect.value = state.selectedVariety;
      if (metalSelect) metalSelect.value = state.selectedMetal;
      if (karatSelect) karatSelect.value = state.selectedKarat;
      if (availabilitySelect) availabilitySelect.value = state.selectedAvailability;
      if (sizeSelect) sizeSelect.value = state.selectedSize;
      if (weightSelect) weightSelect.value = state.selectedWeightRange;
      if (labourSelect) labourSelect.value = state.labourFilter;

      if (wishlistCountEl) {
        wishlistCountEl.textContent = `Wishlist (${state.wishlistIds.length})`;
      }
      if (wishlistBtn) {
        wishlistBtn.classList.toggle('is-active', state.wishlistOnly);
        const iconHolder = wishlistBtn.querySelector('.js-wishlist-icon');
        if (iconHolder) {
          iconHolder.innerHTML = I.iconSvg(
            'heart',
            14,
            state.wishlistOnly ? 'color: #E4CB91;' : '',
            state.wishlistOnly
          );
        }
      }
      if (filtersToggleBtn) {
        filtersToggleBtn.classList.toggle('is-active', state.showFilters);
        filtersToggleBtn.setAttribute('aria-expanded', state.showFilters ? 'true' : 'false');
      }
      if (filterPanel) {
        filterPanel.classList.toggle('hidden', !state.showFilters);
      }
      if (filterResetHeaderBtn) {
        filterResetHeaderBtn.classList.toggle('hidden', !active);
      }

      if (active) {
        if (shelvesWrap) shelvesWrap.classList.add('hidden');
        if (filteredWrap) filteredWrap.classList.remove('hidden');

        const matches = getFilteredProducts();
        if (filteredSummaryText) {
          const catSuffix =
            state.activeCategoryFilter !== 'All' ? ` in ${state.activeCategoryFilter}` : '';
          const wishSuffix = state.wishlistOnly ? ' · Saved Wishlist' : '';
          filteredSummaryText.textContent = `Showing ${matches.length} ${
            matches.length === 1 ? 'design' : 'designs'
          }${catSuffix}${wishSuffix}`;
        }

        if (matches.length > 0) {
          if (filteredGrid) {
            filteredGrid.classList.remove('hidden');
            filteredGrid.innerHTML = matches.map(renderProductCardHtml).join('');
            bindCardActions(filteredGrid);
          }
          if (emptyStateBox) emptyStateBox.classList.add('hidden');
        } else {
          if (filteredGrid) filteredGrid.classList.add('hidden');
          if (emptyStateBox) emptyStateBox.classList.remove('hidden');
        }
      } else {
        if (filteredWrap) filteredWrap.classList.add('hidden');
        if (shelvesWrap) {
          shelvesWrap.classList.remove('hidden');
          shelvesWrap.innerHTML = D.CATALOGUE_SHELVES.map((shelf, shelfIdx) => {
            const shelfProducts = D.CATALOGUE_PRODUCTS.filter(
              (p) => p.shelf === shelf.id && Boolean(p.imageSrc)
            );
            if (shelfProducts.length === 0) return '';
            const isAlt = shelfIdx % 2 === 1;
            return `
              <div class="shelf-box ${isAlt ? 'is-alt' : ''}">
                <div class="shelf-head">
                  <div>
                    <h3 class="shelf-title">
                      ${I.escapeHtml(shelf.titleEn)} <span class="section-heading-sep">|</span>
                      <span lang="hi" class="section-heading-hi">${I.escapeHtml(shelf.titleHi)}</span>
                    </h3>
                    <p class="shelf-quote">“${I.escapeHtml(shelf.quote)}”</p>
                  </div>
                  <button
                    type="button"
                    data-shelf-id="${I.escapeHtml(shelf.id)}"
                    class="shelf-view-all js-shelf-view-all"
                  >
                    <span>View All</span>
                    <span style="color: #A98646; display: inline-flex;">${I.iconSvg('arrowRight', 14)}</span>
                  </button>
                </div>
                <div class="products-grid">
                  ${shelfProducts.map(renderProductCardHtml).join('')}
                </div>
              </div>
            `;
          }).join('');

          bindCardActions(shelvesWrap);
          shelvesWrap.querySelectorAll('.js-shelf-view-all').forEach((btn) => {
            btn.addEventListener('click', () => {
              const sid = btn.getAttribute('data-shelf-id') || 'All';
              setCategoryFilter(sid);
              const anchor = document.getElementById('catalogue-filter-anchor');
              if (anchor) anchor.scrollIntoView({ behavior: 'smooth', block: 'start' });
            });
          });
        }
      }
    }

    function setCategoryFilter(val) {
      state.activeCategoryFilter = val || 'All';
      if (onCategoryChange) onCategoryChange(state.activeCategoryFilter);
      renderCatalogue();
    }

    // Bind Controls
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        state.searchQuery = e.target.value;
        renderCatalogue();
      });
    }
    if (wishlistBtn) {
      wishlistBtn.addEventListener('click', () => {
        state.wishlistOnly = !state.wishlistOnly;
        renderCatalogue();
      });
    }
    if (filtersToggleBtn) {
      filtersToggleBtn.addEventListener('click', () => {
        state.showFilters = !state.showFilters;
        renderCatalogue();
      });
    }
    if (filterResetHeaderBtn) filterResetHeaderBtn.addEventListener('click', resetAllFilters);
    if (filteredSummaryReset) filteredSummaryReset.addEventListener('click', resetAllFilters);
    if (emptyResetBtn) emptyResetBtn.addEventListener('click', resetAllFilters);

    if (productTypeSelect) {
      productTypeSelect.addEventListener('change', (e) => setCategoryFilter(e.target.value));
    }
    if (varietySelect) {
      varietySelect.addEventListener('change', (e) => {
        state.selectedVariety = e.target.value;
        renderCatalogue();
      });
    }
    if (metalSelect) {
      metalSelect.addEventListener('change', (e) => {
        state.selectedMetal = e.target.value;
        renderCatalogue();
      });
    }
    if (karatSelect) {
      karatSelect.addEventListener('change', (e) => {
        state.selectedKarat = e.target.value;
        renderCatalogue();
      });
    }
    if (availabilitySelect) {
      availabilitySelect.addEventListener('change', (e) => {
        state.selectedAvailability = e.target.value;
        renderCatalogue();
      });
    }
    if (sizeSelect) {
      sizeSelect.addEventListener('change', (e) => {
        state.selectedSize = e.target.value;
        renderCatalogue();
      });
    }
    if (weightSelect) {
      weightSelect.addEventListener('change', (e) => {
        state.selectedWeightRange = e.target.value;
        renderCatalogue();
      });
    }
    if (labourSelect) {
      labourSelect.addEventListener('change', (e) => {
        state.labourFilter = e.target.value;
        renderCatalogue();
      });
    }

    if (modalRoot) {
      modalRoot.addEventListener('click', closeDetailModal);
    }
    if (modalDialog) {
      modalDialog.addEventListener('click', (e) => e.stopPropagation());
    }
    if (modalCloseBtn) {
      modalCloseBtn.addEventListener('click', closeDetailModal);
    }
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && state.detailProduct) {
        closeDetailModal();
      }
    });

    renderCatalogue();
    return { setCategoryFilter };
  }

  /* =========================================================
     8. 360° INTERACTIVE VIEWER
     ========================================================= */
  function initViewer360() {
    const section = document.getElementById('experience-360');
    const tabsWrap = document.getElementById('viewer360-tabs');
    const stage = document.getElementById('viewer360-stage');
    const canvasSlot = document.getElementById('viewer360-canvas-slot');
    const frameReadout = document.getElementById('viewer360-frame-readout');
    const prevBtn = document.getElementById('viewer360-prev-btn');
    const nextBtn = document.getElementById('viewer360-next-btn');
    const autoBtn = document.getElementById('viewer360-auto-btn');
    const scrubber = document.getElementById('viewer360-scrubber');
    const titleEl = document.getElementById('viewer360-item-title');
    const subtitleEl = document.getElementById('viewer360-item-subtitle');
    const descEl = document.getElementById('viewer360-item-desc');
    const folderNoteEl = document.getElementById('viewer360-folder-note');

    if (!section || !stage || !canvasSlot) return;

    const TOTAL_FRAMES = 36;
    let activeTab = 'rani-haar';
    let frame = 0;
    let autoRotate = !prefersReducedMotion;
    let isDragging = false;
    let dragStart = null;
    let lastScrollY = window.scrollY;
    let loadedWebpFrames = {};
    let autoTimer = null;

    function getActiveConfig() {
      return D.VIEWER_ITEMS.find((i) => i.id === activeTab) || D.VIEWER_ITEMS[0];
    }

    function probeWebpSequence(tab) {
      loadedWebpFrames = {};
      const config = D.VIEWER_ITEMS.find((i) => i.id === tab);
      if (!config || !config.useWebpSequence) return;
      const cancelledTab = tab;
      const pad = (n) => String(n).padStart(2, '0');
      const probeFirst = new Image();
      probeFirst.onerror = () => {
        loadedWebpFrames = {};
      };
      probeFirst.onload = () => {
        if (activeTab !== cancelledTab) return;
        loadedWebpFrames[0] = probeFirst.src;
        for (let i = 2; i <= TOTAL_FRAMES; i++) {
          const img = new Image();
          const url = D.assetUrl(`assets/360/${tab}/frame_${pad(i)}.webp`);
          img.onerror = () => {};
          img.onload = () => {
            if (activeTab === cancelledTab) {
              loadedWebpFrames[i - 1] = url;
            }
          };
          img.src = url;
        }
        renderStage();
      };
      probeFirst.src = D.assetUrl(`assets/360/${tab}/frame_01.webp`);
    }

    function renderTabs() {
      if (!tabsWrap) return;
      tabsWrap.innerHTML = D.VIEWER_ITEMS.map(
        (item) => `
        <button
          type="button"
          data-tab-id="${I.escapeHtml(item.id)}"
          class="viewer360-tab-btn ${activeTab === item.id ? 'is-active' : ''}"
        >
          ${I.escapeHtml(item.label)}
        </button>
      `
      ).join('');

      tabsWrap.querySelectorAll('.viewer360-tab-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.getAttribute('data-tab-id');
          if (!id || id === activeTab) return;
          activeTab = id;
          frame = 0;
          probeWebpSequence(activeTab);
          renderAll();
        });
      });
    }

    function renderStage() {
      const config = getActiveConfig();
      const angleDeg = (frame / TOTAL_FRAMES) * 360;
      const currentDegrees = Math.round(angleDeg);
      const rad = (angleDeg * Math.PI) / 180;
      const cosVal = Math.cos(rad);
      const sinVal = Math.sin(rad);
      const shimmerOffset = 50 + sinVal * 38;
      const activeWebpSrc = loadedWebpFrames[frame];

      stage.setAttribute('aria-label', `360-degree interactive viewer for ${config.label}`);
      stage.setAttribute('aria-valuenow', String(frame));

      if (activeWebpSrc) {
        canvasSlot.innerHTML = `
          <img
            src="${I.escapeHtml(activeWebpSrc)}"
            alt="${I.escapeHtml(config.label)} 360-degree angle ${currentDegrees} degrees"
            draggable="false"
            referrerpolicy="no-referrer"
            style="height: 80%; width: 80%; object-fit: contain;"
          />
        `;
      } else if (activeTab === 'rani-haar') {
        const tiltX = Math.sin(rad) * 4;
        const shadowWidth = 140 + Math.abs(cosVal) * 110;
        const raniImgSrc = D.assetUrl(D.UPLOADED_ASSETS.raniHaar360);
        canvasSlot.innerHTML = `
          <div style="position: relative; display: flex; width: 100%; height: 100%; align-items: center; justify-content: center; padding: 1.5rem; perspective: 1100px;">
            <div
              style="pointer-events: none; position: absolute; bottom: 3rem; border-radius: 9999px; background-color: rgba(75, 25, 61, 0.2); filter: blur(12px); transition: all 75ms; width: ${shadowWidth}px; height: 18px;"
              aria-hidden="true"
            ></div>
            <div style="position: relative; height: 86%; aspect-ratio: 3 / 4; max-height: 340px; transform-style: preserve-3d; transform: rotateY(${angleDeg}deg) rotateX(${tiltX}deg);">
              <div class="bg-brushed-gold shadow-luxury" style="position: absolute; inset: 0; overflow: hidden; border-radius: 1.5rem; padding: 0.375rem; backface-visibility: hidden;">
                <div style="position: relative; width: 100%; height: 100%; overflow: hidden; border-radius: 20px; background-color: #321329;">
                  <img
                    src="${I.escapeHtml(raniImgSrc)}"
                    alt="Rani Haar Set and matching gold kadas front 360 view"
                    draggable="false"
                    referrerpolicy="no-referrer"
                    style="width: 100%; height: 100%; object-fit: cover; object-position: center;"
                  />
                  <div
                    style="pointer-events: none; position: absolute; inset: 0; background: linear-gradient(105deg, transparent ${shimmerOffset - 22}%, rgba(228,203,145,0.22) ${shimmerOffset}%, transparent ${shimmerOffset + 22}%);"
                    aria-hidden="true"
                  ></div>
                </div>
              </div>
              <div class="bg-brushed-gold shadow-luxury" style="position: absolute; inset: 0; overflow: hidden; border-radius: 1.5rem; padding: 0.375rem; backface-visibility: hidden; transform: rotateY(180deg);">
                <div style="position: relative; width: 100%; height: 100%; overflow: hidden; border-radius: 20px; background-color: #321329;">
                  <img
                    src="${I.escapeHtml(raniImgSrc)}"
                    alt="Rani Haar Set reverse 360 orbital view"
                    draggable="false"
                    referrerpolicy="no-referrer"
                    style="width: 100%; height: 100%; transform: scaleX(-1); object-fit: cover; object-position: center; filter: brightness(0.95);"
                  />
                  <div
                    style="pointer-events: none; position: absolute; left: 0; right: 0; bottom: 0; background: linear-gradient(to top, rgba(50,19,41,0.85), rgba(50,19,41,0.3), transparent); padding: 0.75rem; text-align: center;"
                    aria-hidden="true"
                  >
                    <span style="font-size: 10px; font-weight: 700; letter-spacing: 0.16em; text-transform: uppercase; color: #E4CB91;">
                      Rani Haar Set · 360° Showcase
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        `;
      } else {
        const scaleX = 0.5 + 0.5 * Math.abs(cosVal);
        canvasSlot.innerHTML = `
          <svg viewBox="0 0 360 280" style="width: 100%; height: 100%; max-width: 340px;" aria-hidden="true">
            <defs>
              <linearGradient id="stoneMetalGrad" x1="${shimmerOffset - 30}%" y1="0%" x2="${shimmerOffset + 30}%" y2="100%">
                <stop offset="0%" stop-color="#A98646" />
                <stop offset="50%" stop-color="#E4CB91" />
                <stop offset="100%" stop-color="#C6A15B" />
              </linearGradient>
              <linearGradient id="stoneFacetGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#FFFDF8" />
                <stop offset="48%" stop-color="#E4CB91" stop-opacity="0.45" />
                <stop offset="100%" stop-color="#4B193D" stop-opacity="0.22" />
              </linearGradient>
            </defs>
            <ellipse cx="180" cy="240" rx="68" ry="11" fill="#4B193D" fill-opacity="0.1" />
            <g transform="translate(180, 128) scale(${scaleX}, 1)">
              <path d="M -56 -96 L 0 -46 L 56 -96" fill="none" stroke="#C6A15B" stroke-width="3.5" />
              <ellipse cx="0" cy="-46" rx="10" ry="14" fill="none" stroke="url(#stoneMetalGrad)" stroke-width="5" />
              <polygon points="0,-28 54,18 0,92 -54,18" fill="url(#stoneMetalGrad)" stroke="#A98646" stroke-width="3" />
              <polygon points="0,-14 38,18 0,74 -38,18" fill="url(#stoneFacetGrad)" stroke="#FFFDF8" stroke-width="2" />
              <line x1="0" y1="-14" x2="0" y2="74" stroke="#FFFDF8" stroke-opacity="0.7" stroke-width="1.5" />
              <line x1="-38" y1="18" x2="38" y2="18" stroke="#FFFDF8" stroke-opacity="0.7" stroke-width="1.5" />
              <circle cx="-32" cy="-6" r="6" fill="#FFFDF8" stroke="#C6A15B" stroke-width="2.5" />
              <circle cx="32" cy="-6" r="6" fill="#FFFDF8" stroke="#C6A15B" stroke-width="2.5" />
              <circle cx="0" cy="100" r="6" fill="#4B193D" stroke="#E4CB91" stroke-width="2" />
            </g>
          </svg>
        `;
      }

      if (frameReadout) {
        frameReadout.textContent = `Frame ${String(frame + 1).padStart(2, '0')} / ${TOTAL_FRAMES} · ${currentDegrees}°`;
      }
      if (scrubber) {
        scrubber.value = String(frame);
      }
    }

    function renderInfo() {
      const config = getActiveConfig();
      if (titleEl) titleEl.textContent = config.label;
      if (subtitleEl) subtitleEl.textContent = config.subtitle;
      if (descEl) descEl.textContent = config.description;
      if (folderNoteEl) {
        folderNoteEl.textContent = `· Ready for 36-frame WebP sequences (${config.sequenceFolder})`;
      }
    }

    function renderAutoButton() {
      if (!autoBtn) return;
      autoBtn.innerHTML = autoRotate
        ? `<span style="color: #E4CB91; display: inline-flex;">${I.iconSvg('pause', 14)}</span><span>Pause Spin</span>`
        : `<span style="color: #E4CB91; display: inline-flex;">${I.iconSvg('play', 14)}</span><span>Auto Rotate</span>`;
    }

    function syncAutoTimer() {
      if (autoTimer) {
        window.clearInterval(autoTimer);
        autoTimer = null;
      }
      if (autoRotate && !isDragging && !prefersReducedMotion) {
        autoTimer = window.setInterval(() => {
          frame = (frame + 1) % TOTAL_FRAMES;
          renderStage();
        }, 110);
      }
      renderAutoButton();
    }

    function stepFrame(delta) {
      autoRotate = false;
      frame = (frame + delta + TOTAL_FRAMES) % TOTAL_FRAMES;
      syncAutoTimer();
      renderStage();
    }

    function renderAll() {
      renderTabs();
      renderInfo();
      renderStage();
      syncAutoTimer();
    }

    stage.addEventListener('pointerdown', (e) => {
      try {
        if (typeof stage.setPointerCapture === 'function') {
          stage.setPointerCapture(e.pointerId);
        }
      } catch (_) {}
      isDragging = true;
      autoRotate = false;
      stage.classList.add('is-dragging');
      dragStart = { x: e.clientX, startFrame: frame };
      syncAutoTimer();
    });

    stage.addEventListener('pointermove', (e) => {
      if (!isDragging || !dragStart) return;
      const dx = e.clientX - dragStart.x;
      const frameDelta = Math.round(dx / 10);
      frame = (((dragStart.startFrame + frameDelta) % TOTAL_FRAMES) + TOTAL_FRAMES) % TOTAL_FRAMES;
      renderStage();
    });

    function endStageDrag(e) {
      try {
        if (
          typeof stage.hasPointerCapture === 'function' &&
          stage.hasPointerCapture(e.pointerId)
        ) {
          stage.releasePointerCapture(e.pointerId);
        }
      } catch (_) {}
      isDragging = false;
      stage.classList.remove('is-dragging');
      dragStart = null;
      syncAutoTimer();
    }

    stage.addEventListener('pointerup', endStageDrag);
    stage.addEventListener('pointercancel', endStageDrag);

    stage.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') stepFrame(-1);
      if (e.key === 'ArrowRight') stepFrame(1);
    });

    if (prevBtn) prevBtn.addEventListener('click', () => stepFrame(-1));
    if (nextBtn) nextBtn.addEventListener('click', () => stepFrame(1));
    if (autoBtn) {
      autoBtn.addEventListener('click', () => {
        autoRotate = !autoRotate;
        syncAutoTimer();
      });
    }
    if (scrubber) {
      scrubber.addEventListener('input', (e) => {
        autoRotate = false;
        frame = Number(e.target.value);
        syncAutoTimer();
        renderStage();
      });
    }

    if (!prefersReducedMotion) {
      window.addEventListener(
        'scroll',
        () => {
          if (isDragging) return;
          const rect = section.getBoundingClientRect();
          const inViewport = rect.top < window.innerHeight && rect.bottom > 0;
          const dy = window.scrollY - lastScrollY;
          lastScrollY = window.scrollY;
          if (inViewport && Math.abs(dy) >= 12) {
            const step = dy > 0 ? 1 : -1;
            frame = (frame + step + TOTAL_FRAMES) % TOTAL_FRAMES;
            renderStage();
          }
        },
        { passive: true }
      );
    }

    probeWebpSequence(activeTab);
    renderAll();
  }

  /* =========================================================
     9. MEET LALA INTERACTIVE TIPS
     ========================================================= */
  function initMeetLala() {
    const tabsWrap = document.getElementById('lala-tips-tabs');
    const quoteText = document.getElementById('lala-tip-quote');
    if (!tabsWrap || !quoteText) return;

    let activeTipId = D.LALA_TIPS[0].id;

    function render() {
      const tip = D.LALA_TIPS.find((t) => t.id === activeTipId) || D.LALA_TIPS[0];
      tabsWrap.innerHTML = D.LALA_TIPS.map(
        (item) => `
        <button
          type="button"
          data-tip-id="${I.escapeHtml(item.id)}"
          class="lala-tip-tab ${item.id === activeTipId ? 'is-selected' : ''}"
        >
          ${I.escapeHtml(item.title)}
        </button>
      `
      ).join('');

      quoteText.textContent = `“${tip.quote}”`;

      tabsWrap.querySelectorAll('.lala-tip-tab').forEach((btn) => {
        btn.addEventListener('click', () => {
          activeTipId = btn.getAttribute('data-tip-id') || D.LALA_TIPS[0].id;
          render();
        });
      });
    }

    render();
  }

  /* =========================================================
     10. BILLING PRINTER & FAQ ACCORDION
     ========================================================= */
  function initBillingPrinter() {
    const printerWrap = document.getElementById('billing-printer-wrap');
    const linesWrap = document.getElementById('billing-lines-container');
    const replayBtn = document.getElementById('billing-replay-btn');
    const faqList = document.getElementById('billing-faq-list');

    if (linesWrap) {
      linesWrap.innerHTML = D.SAMPLE_BILL_LINES.map(
        (line) => `
        <div
          class="bill-line ${prefersReducedMotion ? 'is-printed' : ''}"
          style="display: flex; align-items: baseline; justify-content: space-between; gap: 1rem; border-radius: 0.75rem; padding: 0.5rem 0.75rem; ${line.isEmphasis ? 'background-color: #F8F3EA;' : ''}"
        >
          <div style="min-width: 0;">
            <p style="font-size: 0.875rem; font-weight: ${line.isEmphasis ? '700' : '600'}; color: ${line.isEmphasis ? '#321329' : '#4B193D'};">
              ${I.escapeHtml(line.label)}
            </p>
            <p style="font-size: 11px; color: #786A73;">${I.escapeHtml(line.detail)}</p>
          </div>
          <span
            class="tabular-nums"
            style="flex-shrink: 0; text-align: right; font-size: 0.875rem; font-weight: ${line.isEmphasis ? '800' : '600'}; color: ${line.isEmphasis ? '#321329' : '#67435D'};"
          >
            ${I.escapeHtml(line.value)}
          </span>
        </div>
      `
      ).join('');

      let timers = [];
      let hasPlayedOnce = false;

      function runPrintSequence() {
        timers.forEach((id) => window.clearTimeout(id));
        timers = [];
        const lineEls = linesWrap.querySelectorAll('.bill-line');
        if (prefersReducedMotion) {
          lineEls.forEach((el) => el.classList.add('is-printed'));
          return;
        }
        lineEls.forEach((el) => el.classList.remove('is-printed'));
        lineEls.forEach((el, idx) => {
          const id = window.setTimeout(() => {
            el.classList.add('is-printed');
          }, 220 + idx * 210);
          timers.push(id);
        });
      }

      if (replayBtn) {
        replayBtn.addEventListener('click', runPrintSequence);
      }

      if (printerWrap && !prefersReducedMotion && typeof IntersectionObserver !== 'undefined') {
        const obs = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting && !hasPlayedOnce) {
                hasPlayedOnce = true;
                runPrintSequence();
                obs.unobserve(entry.target);
              }
            });
          },
          { threshold: 0.35 }
        );
        obs.observe(printerWrap);
      } else {
        runPrintSequence();
      }
    }

    if (faqList) {
      let openFaqIndex = 0;

      function renderFaqs() {
        faqList.innerHTML = D.BILLING_FAQS.map((faq, idx) => {
          const isOpen = openFaqIndex === idx;
          return `
            <div class="faq-card ${isOpen ? 'is-open' : ''}">
              <button
                type="button"
                data-faq-idx="${idx}"
                aria-expanded="${isOpen ? 'true' : 'false'}"
                class="faq-trigger"
              >
                <span class="font-display" style="font-size: 0.95rem; font-weight: 700; color: #321329;">
                  ${I.escapeHtml(faq.question)}
                </span>
                <span class="faq-chevron" style="display: inline-flex;">${I.iconSvg('chevronDown', 16)}</span>
              </button>
              ${
                isOpen
                  ? `<div class="faq-answer">${I.escapeHtml(faq.answer)}</div>`
                  : ''
              }
            </div>
          `;
        }).join('');

        faqList.querySelectorAll('.faq-trigger').forEach((btn) => {
          btn.addEventListener('click', () => {
            const idx = Number(btn.getAttribute('data-faq-idx'));
            openFaqIndex = openFaqIndex === idx ? null : idx;
            renderFaqs();
          });
        });
      }

      renderFaqs();
    }
  }

  global.MEGHA_COMPONENTS = {
    initScrollReveals,
    initHeader,
    initHero,
    initCircularCategories,
    initQuoteMarquee,
    initCollections,
    initCatalogue,
    initViewer360,
    initMeetLala,
    initBillingPrinter,
  };
})(window);
