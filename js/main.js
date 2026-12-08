// Main Entry Point — Initializes interactive modules across index.html & html/*.html
(function () {
  'use strict';

  function safeRun(label, fn) {
    if (typeof fn !== 'function') return null;
    try {
      return fn();
    } catch (err) {
      console.error(`[MEGHA] Failed to initialize ${label}:`, err);
      return null;
    }
  }

  function bootstrap() {
    const C = window.MEGHA_COMPONENTS;
    if (!C) {
      console.warn('[MEGHA] Interactive components script did not load.');
      return;
    }

    // Set dynamic copyright year in footer
    const yearEl = document.getElementById('footer-year');
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }

    // Read ?category= query param if navigating directly to catalogue.html?category=...
    let initialCategory = 'All';
    try {
      const params = new URLSearchParams(window.location.search);
      initialCategory = params.get('category') || 'All';
    } catch (_) {
      initialCategory = 'All';
    }

    let circularController = null;
    let catalogueController = null;

    function handleCategorySelection(val) {
      if (circularController && typeof circularController.updateSelected === 'function') {
        circularController.updateSelected(val);
      }
      if (catalogueController && typeof catalogueController.setCategoryFilter === 'function') {
        catalogueController.setCategoryFilter(val);
      }
    }

    safeRun('header', () => C.initHeader());
    safeRun('scroll reveals', () => C.initScrollReveals());
    safeRun('hero & Lala stage', () => C.initHero());
    circularController = safeRun('circular categories', () =>
      C.initCircularCategories(handleCategorySelection)
    );
    safeRun('quote marquee', () => C.initQuoteMarquee());
    safeRun('collections & reels', () => C.initCollections(handleCategorySelection));
    catalogueController = safeRun('catalogue', () =>
      C.initCatalogue(initialCategory, (val) => {
        if (circularController && typeof circularController.updateSelected === 'function') {
          circularController.updateSelected(val);
        }
      })
    );

    if (
      circularController &&
      typeof circularController.updateSelected === 'function' &&
      initialCategory !== 'All'
    ) {
      safeRun('initial category sync', () => circularController.updateSelected(initialCategory));
    }

    safeRun('360 viewer', () => C.initViewer360());
    safeRun('Meet Lala tips', () => C.initMeetLala());
    safeRun('billing printer & FAQ', () => C.initBillingPrinter());
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootstrap);
  } else {
    bootstrap();
  }
})();
