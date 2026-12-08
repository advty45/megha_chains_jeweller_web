// Complete Brand, Catalogue, Media, 360°, Lala, and Billing Data — MEGHA CHAINS & JEWELLERS
(function (global) {
  'use strict';

  function getBasePrefix() {
    if (typeof document !== 'undefined' && document.body && document.body.dataset.base) {
      return document.body.dataset.base;
    }
    return '';
  }

  function assetUrl(relPath) {
    return getBasePrefix() + relPath;
  }

  const GENERATED_IMAGES = {
    heroGold: 'assets/images/megha_hero_gold_1796628000800.jpg',
    lala3D: 'assets/images/lala_jeweller_3d_1796628000431.jpg',
    chainsKada: 'assets/images/cat_chains_kada_1796628001379.jpg',
    kundanBridal: 'assets/images/cat_kundan_bridal_1796628002813.jpg',
    showroomInterior: 'assets/images/showroom_megha_signage_1796664054304.jpg',
  };

  const UPLOADED_ASSETS = {
    logoMegha: 'assets/images/IMG-20261013-WA0002_1__6669da91.jpg',
    raniHaar360: 'assets/images/IMG-20261207-WA0007_025327ae.jpg',
    raniHaarVideo: 'assets/videos/VID-20261207-WA0002_ae25c148.mp4',
    cubanChainsVideo: 'assets/videos/VID-20261207-WA0003_5a4aa04a.mp4',
    fancySetsVideo: 'assets/videos/VID-20261207-WA0004_f9c2e969.mp4',
    diwaliGreetingVideo: 'assets/videos/VID-20261207-WA0006_27d5e17d.mp4',
    antiqueFloralBangles: 'assets/images/Bangles_03_28b893e1.jpg',
    filigreeFloralBanglesEnhanced: 'assets/images/enhanced_filigree_bangles_1796630351902.jpg',
    layeredBeadNecklaceEnhanced: 'assets/images/enhanced_layered_haar_1796630354163.jpg',
    flutedBarChainEnhanced: 'assets/images/enhanced_bar_chain_1796630354243.jpg',
    wheatLinkChain: 'assets/images/Bangles_01_00191ff0.jpg',
    kundanPolkiSet: 'assets/images/Necklace_Sets_02_aa9a40fc.jpg',
    emeraldLotusChoker: 'assets/images/IMG-20261207-WA0012_37409cc1.jpg',
    mintKundanBridalSet: 'assets/images/IMG-20261207-WA0022_2cf592eb.jpg',
    solitaireBypassRing: 'assets/images/IMG-20261207-WA0015_9fe9fbba.jpg',
    swirlClusterRing: 'assets/images/IMG-20261207-WA0021_94e1f8da.jpg',
    dualTeardropRing: 'assets/images/IMG-20261207-WA0013_aef6a3cd.jpg',
    chevronWishboneRing: 'assets/images/IMG-20261207-WA0019_386fb746.jpg',
    filigreeLatticeBandRing: 'assets/images/IMG-20261207-WA0020_5bd67367.jpg',
    beadedClaspRing: 'assets/images/IMG-20261207-WA0016_9dbd1e93.jpg',
  };

  const BRAND_INFO = {
    name: 'MEGHA CHAINS & JEWELLERS',
    shortName: 'MEGHA',
    city: 'Kanpur',
    established: '2017',
    familyExperience: '30–35 years',
    owner: 'Nishant Verma',
    inaugurationDate: '1 November 2026',
    showroomStatus: 'OUR SHOWROOM IS NOW OPEN',
    hours: 'Monday to Saturday: 11:00 AM – 8:30 PM',
    address: '38/112, Gilish Bazaar, Meston Road, Chowk Sarafa, Kanpur, Uttar Pradesh, India',
    phoneDisplay: '799193291',
    phoneHref: 'tel:799193291',
    whatsappHref: 'https://wa.me/917991932919?s=t',
    instagramHref: 'https://www.instagram.com/meghaheritage',
    instagramHandle: '@meghaheritage',
    directionsHref:
      'https://www.google.com/maps/search/?api=1&query=38%2F112%2C+Gilish+Bazaar%2C+Meston+Road%2C+Chowk+Sarafa%2C+Kanpur%2C+Uttar+Pradesh%2C+India',
  };

  function getWhatsappUrl(message) {
    if (!message) return BRAND_INFO.whatsappHref;
    const separator = BRAND_INFO.whatsappHref.includes('?') ? '&' : '?';
    return `${BRAND_INFO.whatsappHref}${separator}text=${encodeURIComponent(message)}`;
  }

  const QUOTE_BANDS = [
    {
      en: 'Gold remembers every celebration.',
      hi: 'सोना हर खुशी को याद रखता है।',
    },
    {
      en: 'Every piece begins as a promise.',
      hi: 'हर गहना एक वादे से शुरू होता है।',
    },
    {
      en: 'Rooted in trust, shining in every detail.',
      hi: 'भरोसे में जड़ें, हर बारीकी में चमक।',
    },
    {
      en: 'Come as you are. Leave glowing.',
      hi: 'जैसे हैं, वैसे आइए। चमक लेकर जाइए।',
    },
  ];

  const ADDITIONAL_QUOTES = {
    kanpur: 'Kanpur, Your Glow Grows.',
    weightMeaning: 'Weight is measured in grams. Meaning is measured in memories.',
    simpleChains: 'Simple chains. Lasting stories.',
  };

  const CIRCULAR_CATEGORIES = [
    {
      id: 'rings',
      label: 'Rings',
      filterValue: 'Rings',
      silhouette: 'ring',
      imageSrc: UPLOADED_ASSETS.solitaireBypassRing,
    },
    {
      id: 'sets',
      label: 'Jewellery Sets',
      filterValue: 'Jewellery Sets',
      silhouette: 'set',
      imageSrc: UPLOADED_ASSETS.mintKundanBridalSet,
    },
    {
      id: 'chains',
      label: 'Gold Chains',
      filterValue: 'Chains',
      silhouette: 'chain',
      imageSrc: UPLOADED_ASSETS.flutedBarChainEnhanced,
    },
    {
      id: 'bangles',
      label: 'Bangles',
      filterValue: 'Bangles',
      silhouette: 'bangle',
      imageSrc: UPLOADED_ASSETS.antiqueFloralBangles,
    },
  ];

  const MAIN_COLLECTIONS = [
    {
      number: '01',
      id: 'chains',
      name: 'Gold Chains',
      description:
        'Fluted bar-link profiles and supple twisted wheat-link yellow-gold chains crafted for comfortable everyday wear.',
      filterKey: 'Chains',
      silhouette: 'chain',
      imageSrc: UPLOADED_ASSETS.flutedBarChainEnhanced,
    },
    {
      number: '02',
      id: 'kundan',
      name: 'Kundan Sets',
      description:
        'Uncut kundan and polki bridal chokers finished with seed pearls, emerald-green beads, chandbali earrings, and maang tikka.',
      filterKey: 'Kundan',
      silhouette: 'kundan',
      imageSrc: UPLOADED_ASSETS.mintKundanBridalSet,
    },
    {
      number: '03',
      id: 'rings',
      name: 'Rings',
      description:
        'Bypass solitaire rings, swirling pave-stone cocktail designs, chevron wishbone pairs, and diamond-cut filigree gold bands.',
      filterKey: 'Rings',
      silhouette: 'ring',
      imageSrc: UPLOADED_ASSETS.solitaireBypassRing,
    },
    {
      number: '04',
      id: 'bangles',
      name: 'Bangles & Kadas',
      description:
        'Antique matte floral engraved kadas and three-tone openwork filigree bangles balancing heritage craft with daily poise.',
      filterKey: 'Bangles',
      silhouette: 'bangle',
      imageSrc: UPLOADED_ASSETS.antiqueFloralBangles,
    },
    {
      number: '05',
      id: 'temple',
      name: 'Bridal & Festive Sets',
      description:
        'Three-layer golden bead satlada necklaces and showroom Rani Haar ensembles curated for auspicious weddings and celebrations.',
      filterKey: 'Jewellery Sets',
      silhouette: 'set',
      imageSrc: UPLOADED_ASSETS.layeredBeadNecklaceEnhanced,
      videoSrc: UPLOADED_ASSETS.raniHaarVideo,
      loopEndSeconds: 28.5,
    },
  ];

  const INSTAGRAM_REELS = [
    {
      id: 'reel-01',
      title: 'Bridal Rani Haar & Kadas',
      caption: 'Showroom showcase of our sculpted bridal Rani Haar and stone-accented kadas.',
      silhouette: 'temple',
      videoSrc: UPLOADED_ASSETS.raniHaarVideo,
      loopEndSeconds: 28.5,
      posterSrc: UPLOADED_ASSETS.mintKundanBridalSet,
    },
    {
      id: 'reel-02',
      title: 'Exclusive Cuban Gold Chains',
      caption: 'Hand-selected heavyweight and sleek Cuban chain profiles currently in stock.',
      silhouette: 'chain',
      videoSrc: UPLOADED_ASSETS.cubanChainsVideo,
      loopEndSeconds: 6.1,
      posterSrc: UPLOADED_ASSETS.flutedBarChainEnhanced,
    },
    {
      id: 'reel-03',
      title: 'Lightweight Fancy Sets (10g–30g)',
      caption: 'Delicate 10gm to 30gm festive gold necklace sets ready to explore at our showroom.',
      silhouette: 'set',
      videoSrc: UPLOADED_ASSETS.fancySetsVideo,
      loopEndSeconds: 7.4,
      posterSrc: UPLOADED_ASSETS.layeredBeadNecklaceEnhanced,
    },
    {
      id: 'reel-04',
      title: 'Megha Festive Showcase',
      caption: 'Warm Diwali wishes from Megha Chains & Jewellers, Chowk Sarafa, Kanpur.',
      silhouette: 'set',
      videoSrc: UPLOADED_ASSETS.diwaliGreetingVideo,
      posterSrc: GENERATED_IMAGES.showroomInterior,
    },
  ];

  const CATALOGUE_SHELVES = [
    {
      id: 'Rings',
      titleEn: 'Rings',
      titleHi: 'अंगूठियाँ',
      quote: 'A ring captures a promise in every curve.',
    },
    {
      id: 'Jewellery Sets',
      titleEn: 'Jewellery Sets',
      titleHi: 'गहनों के सेट',
      quote: 'A set is a whole story, told in gold.',
    },
    {
      id: 'Yellow Gold',
      titleEn: 'Gold Chains',
      titleHi: 'सोने की चेन',
      quote: 'Simple chains. Lasting stories.',
    },
    {
      id: 'Bangles',
      titleEn: 'Bangles',
      titleHi: 'कंगन',
      quote: "Bangles don't just ring. They announce you.",
    },
  ];

  const CATALOGUE_PRODUCTS = [
    // 1. Rings (6 uploaded photos)
    {
      id: 'rg-801',
      sku: 'MCJ-RG-801',
      name: 'Oval Solitaire Stone Bypass Gold Ring',
      description:
        'Four-prong oval white solitaire stone framed between sweeping pave-stone bypass shoulders on a polished gold band.',
      shelf: 'Rings',
      categories: ['Rings', 'Stone Rings', 'Yellow Gold'],
      productType: 'Rings',
      varietyName: 'Bypass Solitaire Ring',
      metalName: 'Yellow Gold',
      availability: 'Enquire at Showroom',
      silhouette: 'ring',
      imageSrc: UPLOADED_ASSETS.solitaireBypassRing,
      expectedFilename: 'IMG-20261207-WA0015_9fe9fbba.jpg',
    },
    {
      id: 'rg-802',
      sku: 'MCJ-RG-802',
      name: 'Sculpted Swirl & Pave Stone Cocktail Ring',
      description:
        'Layered spiral ribbons of pave-set white stones circling a raised round center stone on a slender yellow-gold shank.',
      shelf: 'Rings',
      categories: ['Rings', 'Stone Rings', 'Yellow Gold'],
      productType: 'Rings',
      varietyName: 'Swirl Halo Ring',
      metalName: 'Yellow Gold',
      availability: 'Enquire at Showroom',
      silhouette: 'ring',
      imageSrc: UPLOADED_ASSETS.swirlClusterRing,
      expectedFilename: 'IMG-20261207-WA0021_94e1f8da.jpg',
    },
    {
      id: 'rg-803',
      sku: 'MCJ-RG-803',
      name: 'Dual Teardrop Open-Loop Gold Ring',
      description:
        'Openwork bypass ring pairing twin polished gold teardrop frames, each cradling a pear-shaped white stone cluster.',
      shelf: 'Rings',
      categories: ['Rings', 'Stone Rings', 'Yellow Gold'],
      productType: 'Rings',
      varietyName: 'Open-Loop Teardrop Ring',
      metalName: 'Yellow Gold',
      availability: 'Enquire at Showroom',
      silhouette: 'ring',
      imageSrc: UPLOADED_ASSETS.dualTeardropRing,
      expectedFilename: 'IMG-20261207-WA0013_aef6a3cd.jpg',
    },
    {
      id: 'rg-804',
      sku: 'MCJ-RG-804',
      name: 'Chevron V-Shaped Stone Wishbone Ring',
      description:
        'Slim double-chevron wishbone ring combining a row of micro-pave white stones with a sleek plain gold V-band.',
      shelf: 'Rings',
      categories: ['Rings', 'Stone Rings', 'Yellow Gold'],
      productType: 'Rings',
      varietyName: 'Double Chevron Ring',
      metalName: 'Yellow Gold',
      availability: 'Enquire at Showroom',
      silhouette: 'ring',
      imageSrc: UPLOADED_ASSETS.chevronWishboneRing,
      expectedFilename: 'IMG-20261207-WA0019_386fb746.jpg',
    },
    {
      id: 'rg-805',
      sku: 'MCJ-RG-805',
      name: 'Openwork Gold Filigree Lattice Wide Band',
      description:
        'Wide domed yellow-gold band crafted with an airy diamond-cut intersecting petal filigree lattice.',
      shelf: 'Rings',
      categories: ['Rings', 'Yellow Gold'],
      productType: 'Rings',
      varietyName: 'Filigree Lattice Band',
      metalName: 'Yellow Gold',
      availability: 'Enquire at Showroom',
      silhouette: 'ring',
      imageSrc: UPLOADED_ASSETS.filigreeLatticeBandRing,
      expectedFilename: 'IMG-20261207-WA0020_5bd67367.jpg',
    },
    {
      id: 'rg-806',
      sku: 'MCJ-RG-806',
      name: 'Double-Band Beaded Gold Ribbed Ring',
      description:
        'Twin beaded yellow-gold bands joined by a sculpted ribbed centerpiece set with sparkling pave stone rows.',
      shelf: 'Rings',
      categories: ['Rings', 'Stone Rings', 'Yellow Gold'],
      productType: 'Rings',
      varietyName: 'Ribbed Double-Band Ring',
      metalName: 'Yellow Gold',
      availability: 'Enquire at Showroom',
      silhouette: 'ring',
      imageSrc: UPLOADED_ASSETS.beadedClaspRing,
      expectedFilename: 'IMG-20261207-WA0016_9dbd1e93.jpg',
    },

    // 2. Jewellery Sets (4 uploaded photos)
    {
      id: 'js-401',
      sku: 'MCJ-JS-401',
      name: 'Kundan & Polki Choker, Chandbali & Tikka Set',
      description:
        'Hand-set uncut kundan and polki choker with pearl drops, paired with matching chandbali earrings and maang tikka.',
      shelf: 'Jewellery Sets',
      categories: ['Jewellery Sets', 'Kundan', 'Yellow Gold'],
      productType: 'Jewellery Sets',
      varietyName: 'Kundan & Polki Bridal',
      metalName: 'Yellow Gold',
      availability: 'Enquire at Showroom',
      silhouette: 'kundan',
      imageSrc: UPLOADED_ASSETS.kundanPolkiSet,
      expectedFilename: 'Necklace_Sets_02_aa9a40fc.jpg',
    },
    {
      id: 'js-402',
      sku: 'MCJ-JS-402',
      name: 'Three-Layer Beaded Gold Necklace (Satlada)',
      description:
        'Graduated three-strand yellow-gold necklace woven with faceted golden beads and textured gold stations.',
      shelf: 'Jewellery Sets',
      categories: ['Jewellery Sets', 'Yellow Gold'],
      productType: 'Jewellery Sets',
      varietyName: 'Layered Gold Bead Haar',
      metalName: 'Yellow Gold',
      availability: 'Enquire at Showroom',
      silhouette: 'set',
      imageSrc: UPLOADED_ASSETS.layeredBeadNecklaceEnhanced,
      expectedFilename: 'enhanced_layered_haar_1796630354163.jpg',
    },
    {
      id: 'js-403',
      sku: 'MCJ-JS-403',
      name: 'Uncut Kundan & Mint Bead Bridal Necklace Set',
      description:
        'Curved uncut kundan collar edged with seed-pearl clusters and pastel mint-green bead drops, complete with chandbali earrings and maang tikka.',
      shelf: 'Jewellery Sets',
      categories: ['Jewellery Sets', 'Kundan', 'Yellow Gold'],
      productType: 'Jewellery Sets',
      varietyName: 'Mint Bead Polki Set',
      metalName: 'Yellow Gold',
      availability: 'Enquire at Showroom',
      silhouette: 'kundan',
      imageSrc: UPLOADED_ASSETS.mintKundanBridalSet,
      expectedFilename: 'IMG-20261207-WA0022_2cf592eb.jpg',
    },
    {
      id: 'js-404',
      sku: 'MCJ-JS-404',
      name: 'Multi-Strand Pearl & Kundan Emerald Choker',
      description:
        'Five-row seed pearl choker centered with an oval green stone and kundan-red meena lotus drops finished in emerald-green beads.',
      shelf: 'Jewellery Sets',
      categories: ['Jewellery Sets', 'Kundan', 'Yellow Gold'],
      productType: 'Jewellery Sets',
      varietyName: 'Pearl & Kundan Choker',
      metalName: 'Yellow Gold',
      availability: 'Enquire at Showroom',
      silhouette: 'kundan',
      imageSrc: UPLOADED_ASSETS.emeraldLotusChoker,
      expectedFilename: 'IMG-20261207-WA0012_37409cc1.jpg',
    },

    // 3. Gold Chains (2 uploaded photos)
    {
      id: 'yg-201',
      sku: 'MCJ-YG-201',
      name: 'Fluted Rectangular Bar & Curb Gold Chain',
      description:
        'Polished yellow-gold curb chain alternating with crisp fluted rectangular bar links for a clean, contemporary profile.',
      shelf: 'Yellow Gold',
      categories: ['Yellow Gold', 'Chains'],
      productType: 'Chains',
      varietyName: 'Fluted Bar Link Chain',
      metalName: 'Yellow Gold',
      availability: 'Enquire at Showroom',
      silhouette: 'chain',
      imageSrc: UPLOADED_ASSETS.flutedBarChainEnhanced,
      expectedFilename: 'enhanced_bar_chain_1796630354243.jpg',
    },
    {
      id: 'yg-202',
      sku: 'MCJ-YG-202',
      name: 'Twisted Wheat-Link Everyday Gold Chain',
      description:
        'Fluid woven wheat-link yellow-gold chain with smooth rounded links suited for daily wear.',
      shelf: 'Yellow Gold',
      categories: ['Yellow Gold', 'Chains'],
      productType: 'Chains',
      varietyName: 'Twisted Wheat Chain',
      metalName: 'Yellow Gold',
      availability: 'Enquire at Showroom',
      silhouette: 'chain',
      imageSrc: UPLOADED_ASSETS.wheatLinkChain,
      expectedFilename: 'Bangles_01_00191ff0.jpg',
    },

    // 4. Bangles (2 uploaded photos)
    {
      id: 'bg-301',
      sku: 'MCJ-BG-301',
      name: 'Antique Engraved Floral Gold Kada Pair',
      description:
        'Pair of broad matte-finished yellow-gold kadas carved with traditional floral scrollwork and beaded edges.',
      shelf: 'Bangles',
      categories: ['Bangles', 'Yellow Gold'],
      productType: 'Bangles',
      varietyName: 'Antique Floral Kada',
      metalName: 'Yellow Gold',
      availability: 'Enquire at Showroom',
      silhouette: 'bangle',
      imageSrc: UPLOADED_ASSETS.antiqueFloralBangles,
      expectedFilename: 'Bangles_03_28b893e1.jpg',
    },
    {
      id: 'bg-302',
      sku: 'MCJ-BG-302',
      name: 'Three-Tone Openwork Filigree Floral Bangles',
      description:
        'Matched pair of openwork lattice gold bangles accented with delicate three-tone floral motifs around the band.',
      shelf: 'Bangles',
      categories: ['Bangles', 'Yellow Gold'],
      productType: 'Bangles',
      varietyName: 'Filigree Floral Pair',
      metalName: 'Yellow Gold',
      availability: 'Enquire at Showroom',
      silhouette: 'bangle',
      imageSrc: UPLOADED_ASSETS.filigreeFloralBanglesEnhanced,
      expectedFilename: 'enhanced_filigree_bangles_1796630351902.jpg',
    },
  ];

  const PRODUCT_TYPE_OPTIONS = [
    'All',
    'Rings',
    'Jewellery Sets',
    'Chains',
    'Bangles',
    'Kundan',
    'Stone Rings',
    'Yellow Gold',
  ];

  const SAMPLE_BILL_LINES = [
    {
      label: 'Gross Weight',
      detail: 'Total piece weight including stones (sample)',
      value: '24.500 g',
      isEmphasis: false,
    },
    {
      label: 'Less Weight',
      detail: 'Non-gold stone / meena weight deducted (sample)',
      value: '2.500 g',
      isEmphasis: false,
    },
    {
      label: 'Net Weight',
      detail: 'Pure gold weight billed (Gross - Less)',
      value: '22.000 g',
      isEmphasis: true,
    },
    {
      label: 'Gold Rate (Sample)',
      detail: 'Illustrative constant per gram only',
      value: 'Sample Constant × 1 g',
      isEmphasis: false,
    },
    {
      label: 'Gold Value',
      detail: 'Net Weight × Daily Gold Rate',
      value: 'Sample Base Value',
      isEmphasis: false,
    },
    {
      label: 'Making Charges',
      detail: 'Craftsmanship charge (varies by design)',
      value: 'Sample Craft Charge',
      isEmphasis: false,
    },
    {
      label: 'Subtotal',
      detail: 'Gold Value + Making Charges',
      value: 'Sample Subtotal',
      isEmphasis: false,
    },
    {
      label: 'GST (3%)',
      detail: 'Applicable statutory jewellery tax',
      value: '3% on Subtotal',
      isEmphasis: false,
    },
    {
      label: 'Total',
      detail: 'Final transparent showroom invoice',
      value: 'Sample Invoice Total',
      isEmphasis: true,
    },
  ];

  const BILLING_FAQS = [
    {
      question: 'Why is Less Weight subtracted from Gross Weight?',
      answer:
        'When a design includes pearls, Kundan, or stones, their weight is recorded separately as Less Weight so you only pay the gold rate on the actual Net Gold Weight.',
    },
    {
      question: 'How is Gold Value calculated on the day of purchase?',
      answer:
        'Gold Value is simply the Net Weight multiplied by the prevailing daily gold rate for the purity (such as 22K or 18K) at our Kanpur showroom.',
    },
    {
      question: 'Why do Making Charges differ between chains and bridal sets?',
      answer:
        'Handcrafted bridal pieces, intricate filigree kadas, and machine-woven chains require different hours of artisan skill. We always clarify making charges upfront before billing.',
    },
    {
      question: 'What taxes appear on a formal Indian jewellery bill?',
      answer:
        'Statutory GST (currently 3% on gold jewellery) is clearly itemized on your invoice alongside the weight breakdown.',
    },
    {
      question: 'Can I verify weights and details in person before finalizing?',
      answer:
        'Yes. At Megha Chains & Jewellers, every piece is weighed in front of you on calibrated showroom scales with full transparency before invoicing.',
    },
  ];

  const LALA_TIPS = [
    {
      id: 'trust',
      title: 'Choosing with Confidence',
      quote:
        'Take your time, feel the clasp, check the finish, and ask every question you wish. Good jewellery never rushes you.',
    },
    {
      id: 'weight',
      title: 'Understanding Net Weight',
      quote:
        'Whenever a piece holds stones or pearls, we weigh them separately as Less Weight—so your gold rate applies only to Net Weight.',
    },
    {
      id: 'showroom',
      title: 'A Warm Chowk Sarafa Welcome',
      quote:
        'Step into our Kanpur showroom for a cup of chai and see chains, kadas, and bridal sets up close under honest lighting.',
    },
  ];

  const VIEWER_ITEMS = [
    {
      id: 'rani-haar',
      label: 'Rani Haar Set',
      subtitle: 'Bridal Rani Haar & Carved Kadas',
      sequenceFolder: 'IMG-20261207-WA0007_025327ae.jpg (360° Orbital Stage)',
      description:
        'Rotate 360 degrees via drag, arrows, auto-spin, or scroll to admire our bridal Rani Haar choker and matching gold kadas from every angle.',
    },
    {
      id: 'stone',
      label: 'Stone-Set Jewellery',
      subtitle: 'Moissanite & Kundan Setting',
      sequenceFolder: 'assets/360/stone/frame_01.webp – frame_36.webp',
      description:
        'Observe how light travels across bezel-set stones and sculpted gold galleries from every perspective.',
    },
  ];

  global.MEGHA_DATA = {
    assetUrl,
    GENERATED_IMAGES,
    UPLOADED_ASSETS,
    BRAND_INFO,
    getWhatsappUrl,
    QUOTE_BANDS,
    ADDITIONAL_QUOTES,
    CIRCULAR_CATEGORIES,
    MAIN_COLLECTIONS,
    INSTAGRAM_REELS,
    CATALOGUE_SHELVES,
    CATALOGUE_PRODUCTS,
    PRODUCT_TYPE_OPTIONS,
    SAMPLE_BILL_LINES,
    BILLING_FAQS,
    LALA_TIPS,
    VIEWER_ITEMS,
  };
})(window);
