// SVG Icon Helpers & Jewellery Silhouette Fallbacks — MEGHA CHAINS & JEWELLERS
(function (global) {
  'use strict';

  const ICON_PATHS = {
    menu: '<line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/>',
    x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    messageCircle: '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>',
    sparkles:
      '<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/><path d="M20 3v4"/><path d="M22 5h-4"/><path d="M4 17v2"/><path d="M5 18H3"/>',
    mapPin:
      '<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>',
    arrowDown: '<path d="M12 5v14"/><path d="m19 12-7 7-7-7"/>',
    arrowLeft: '<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',
    arrowRight: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
    arrowUpRight: '<path d="M7 7h10v10"/><path d="M7 17 17 7"/>',
    instagram:
      '<rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>',
    play: '<polygon points="6 3 20 12 6 21 6 3"/>',
    pause: '<rect x="14" y="4" width="4" height="16" rx="1"/><rect x="6" y="4" width="4" height="16" rx="1"/>',
    volume2:
      '<path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"/><path d="M16 9a5 5 0 0 1 0 6"/><path d="M19.364 18.364a9 9 0 0 0 0-12.728"/>',
    volumeX:
      '<path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"/><line x1="22" x2="16" y1="9" y2="15"/><line x1="16" x2="22" y1="9" y2="15"/>',
    search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    heart:
      '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
    slidersHorizontal:
      '<line x1="21" x2="14" y1="4" y2="4"/><line x1="10" x2="3" y1="4" y2="4"/><line x1="21" x2="12" y1="12" y2="12"/><line x1="8" x2="3" y1="12" y2="12"/><line x1="21" x2="16" y1="20" y2="20"/><line x1="12" x2="3" y1="20" y2="20"/><line x1="14" x2="14" y1="2" y2="6"/><line x1="8" x2="8" y1="10" y2="14"/><line x1="16" x2="16" y1="18" y2="22"/>',
    rotateCcw:
      '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',
    rotateCw:
      '<path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/>',
    moveHorizontal: '<polyline points="18 8 22 12 18 16"/><polyline points="6 8 2 12 6 16"/><line x1="2" x2="22" y1="12" y2="12"/>',
    chevronLeft: '<path d="m15 18-6-6 6-6"/>',
    chevronRight: '<path d="m9 18 6-6-6-6"/>',
    chevronDown: '<path d="m6 9 6 6 6-6"/>',
    printer:
      '<path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><path d="M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6"/><rect x="6" y="14" width="12" height="8" rx="1"/>',
    clock: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
    phone:
      '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>',
    navigation: '<polygon points="3 11 22 2 13 21 11 13 3 11"/>',
  };

  function iconSvg(name, sizePx, extraStyle, fillCurrent) {
    const d = ICON_PATHS[name] || '';
    const size = sizePx || 16;
    const fill = fillCurrent ? 'currentColor' : 'none';
    const styleAttr = extraStyle ? ` style="${extraStyle}"` : '';
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="${fill}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"${styleAttr}>${d}</svg>`;
  }

  function silhouetteSvg(silhouette) {
    switch (silhouette) {
      case 'bangle':
        return `<svg viewBox="0 0 160 160" width="112" height="112" fill="none" aria-hidden="true">
          <ellipse cx="80" cy="84" rx="50" ry="38" stroke="#A98646" stroke-width="9" />
          <ellipse cx="80" cy="80" rx="50" ry="38" stroke="#C6A15B" stroke-width="7" />
          <ellipse cx="80" cy="78" rx="44" ry="32" stroke="#E4CB91" stroke-width="1.5" />
          <circle cx="48" cy="52" r="3" fill="#4B193D" />
          <circle cx="80" cy="42" r="3.5" fill="#4B193D" />
          <circle cx="112" cy="52" r="3" fill="#4B193D" />
        </svg>`;
      case 'chain':
        return `<svg viewBox="0 0 160 160" width="112" height="112" fill="none" aria-hidden="true">
          <path d="M38 30C38 85 56 122 80 122C104 122 122 85 122 30" stroke="#C6A15B" stroke-width="6" stroke-linecap="round" stroke-dasharray="6 4" />
          <path d="M46 30C46 78 60 112 80 112C100 112 114 78 114 30" stroke="#A98646" stroke-width="2" />
          <circle cx="80" cy="126" r="6" fill="#4B193D" stroke="#E4CB91" stroke-width="2" />
        </svg>`;
      case 'earring':
        return `<svg viewBox="0 0 160 160" width="112" height="112" fill="none" aria-hidden="true">
          <g transform="translate(-18,0)">
            <circle cx="80" cy="46" r="8" stroke="#C6A15B" stroke-width="3" fill="#FFFDF8" />
            <path d="M64 84C64 68 96 68 96 84L100 96H60L64 84Z" fill="#C6A15B" />
            <circle cx="66" cy="102" r="2.5" fill="#4B193D" />
            <circle cx="80" cy="104" r="2.5" fill="#4B193D" />
            <circle cx="94" cy="102" r="2.5" fill="#4B193D" />
          </g>
          <g transform="translate(26,6)">
            <circle cx="80" cy="46" r="8" stroke="#C6A15B" stroke-width="3" fill="#FFFDF8" />
            <path d="M64 84C64 68 96 68 96 84L100 96H60L64 84Z" fill="#C6A15B" />
            <circle cx="66" cy="102" r="2.5" fill="#4B193D" />
            <circle cx="80" cy="104" r="2.5" fill="#4B193D" />
            <circle cx="94" cy="102" r="2.5" fill="#4B193D" />
          </g>
        </svg>`;
      case 'ring':
        return `<svg viewBox="0 0 160 160" width="112" height="112" fill="none" aria-hidden="true">
          <circle cx="80" cy="92" r="34" stroke="#C6A15B" stroke-width="7" />
          <circle cx="80" cy="92" r="29" stroke="#E4CB91" stroke-width="1.5" />
          <polygon points="80,38 94,54 80,68 66,54" fill="#FFFDF8" stroke="#4B193D" stroke-width="2.5" />
          <circle cx="80" cy="53" r="4" fill="#C6A15B" />
        </svg>`;
      case 'pendant':
      case 'stone':
        return `<svg viewBox="0 0 160 160" width="112" height="112" fill="none" aria-hidden="true">
          <path d="M46 24L80 68L114 24" stroke="#C6A15B" stroke-width="2.5" />
          <path d="M80 68L98 92L80 120L62 92L80 68Z" fill="#FFFDF8" stroke="#C6A15B" stroke-width="4" />
          <path d="M80 78L90 92L80 108L70 92L80 78Z" fill="#4B193D" fill-opacity="0.85" />
        </svg>`;
      case 'bracelet':
        return `<svg viewBox="0 0 160 160" width="112" height="112" fill="none" aria-hidden="true">
          <ellipse cx="80" cy="82" rx="46" ry="28" stroke="#C6A15B" stroke-width="5" stroke-dasharray="10 5" />
          <circle cx="52" cy="60" r="4" fill="#4B193D" />
          <circle cx="80" cy="54" r="4" fill="#4B193D" />
          <circle cx="108" cy="60" r="4" fill="#4B193D" />
        </svg>`;
      default:
        return `<svg viewBox="0 0 160 160" width="112" height="112" fill="none" aria-hidden="true">
          <path d="M36 44C40 94 60 116 80 116C100 116 120 94 124 44" stroke="#C6A15B" stroke-width="5" stroke-linecap="round" />
          <circle cx="54" cy="96" r="5" fill="#FFFDF8" stroke="#C6A15B" stroke-width="2" />
          <circle cx="80" cy="118" r="8" fill="#4B193D" stroke="#E4CB91" stroke-width="2.5" />
          <circle cx="106" cy="96" r="5" fill="#FFFDF8" stroke="#C6A15B" stroke-width="2" />
          <circle cx="80" cy="132" r="3" fill="#C6A15B" />
        </svg>`;
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function renderJewelleryVisualHtml(opts) {
    const {
      imageSrc,
      alt,
      silhouette,
      expectedFilename,
      extraClass = '',
      hoverZoom = false,
      showFilenameHint = true,
    } = opts;

    if (imageSrc) {
      const resolved =
        global.MEGHA_DATA && typeof global.MEGHA_DATA.assetUrl === 'function'
          ? global.MEGHA_DATA.assetUrl(imageSrc)
          : imageSrc;
      const isLifestyleChain = imageSrc.includes('Bangles_01_00191ff0');
      const imgClasses = [
        'jewellery-visual-img',
        isLifestyleChain ? 'lifestyle-chain-crop' : '',
        hoverZoom ? 'hover-zoom' : '',
      ]
        .filter(Boolean)
        .join(' ');
      return `
        <div class="jewellery-visual-box ${extraClass}" data-fallback-alt="${escapeHtml(alt)}" data-fallback-silhouette="${escapeHtml(silhouette)}" data-fallback-filename="${escapeHtml(expectedFilename || '')}" data-show-hint="${showFilenameHint ? '1' : '0'}">
          <img
            src="${escapeHtml(resolved)}"
            alt="${escapeHtml(alt)}"
            referrerpolicy="no-referrer"
            loading="lazy"
            class="${imgClasses}"
            onerror="if(window.MEGHA_ICONS){window.MEGHA_ICONS.handleVisualError(this)}"
          />
        </div>
      `;
    }

    return `
      <div class="jewellery-fallback-box ${extraClass}" role="img" aria-label="${escapeHtml(alt)}">
        <div class="jewellery-fallback-ring"></div>
        ${silhouetteSvg(silhouette)}
        ${
          showFilenameHint && expectedFilename
            ? `<span class="jewellery-fallback-hint">Asset slot: ${escapeHtml(expectedFilename)}</span>`
            : ''
        }
      </div>
    `;
  }

  function handleVisualError(imgEl) {
    const box = imgEl.parentElement;
    if (!box) return;
    const alt = box.getAttribute('data-fallback-alt') || '';
    const silhouette = box.getAttribute('data-fallback-silhouette') || 'set';
    const expectedFilename = box.getAttribute('data-fallback-filename') || '';
    const showHint = box.getAttribute('data-show-hint') === '1';

    box.className = box.className.replace('jewellery-visual-box', 'jewellery-fallback-box');
    box.setAttribute('role', 'img');
    box.setAttribute('aria-label', alt);
    box.innerHTML = `
      <div class="jewellery-fallback-ring"></div>
      ${silhouetteSvg(silhouette)}
      ${
        showHint && expectedFilename
          ? `<span class="jewellery-fallback-hint">Asset slot: ${escapeHtml(expectedFilename)}</span>`
          : ''
      }
    `;
  }

  global.MEGHA_ICONS = {
    iconSvg,
    silhouetteSvg,
    escapeHtml,
    renderJewelleryVisualHtml,
    handleVisualError,
  };
})(window);
