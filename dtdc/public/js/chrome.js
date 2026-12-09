// Client-side launch guard: launches on 20 October 2026 at 2:20 PM IST (UTC+05:30)
(function() {
  const params = new URLSearchParams(window.location.search);
  const isLock = params.get('preview') === 'false' || params.get('lock') === 'true';
  if (isLock) {
    try { localStorage.removeItem('dev_preview'); } catch(e){}
    document.cookie = "dev_preview=; path=/; max-age=0";
  }

  const isDevHost = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
  const hasQuery = params.get('preview') === 'true';
  if (hasQuery) {
    try { localStorage.setItem('dev_preview', '1'); } catch(e){}
    document.cookie = "dev_preview=1; path=/; max-age=2592000";
  }
  let hasStorage = false;
  try { hasStorage = localStorage.getItem('dev_preview') === '1'; } catch(e){}
  const hasCookie = document.cookie.indexOf('dev_preview=1') !== -1;

  const launchTime = new Date('2026-10-20T14:20:00+05:30').getTime();
  const path = window.location.pathname.toLowerCase();
  const isBypassed = !isLock && (isDevHost || hasQuery || hasStorage || hasCookie);

  if (!isBypassed && Date.now() < launchTime && !path.startsWith('/admin') && !path.includes('launching.html')) {
    window.location.replace('/launching.html');
    return;
  }

  // Show subtle dev preview banner if site is in preview mode prior to launch
  if (isBypassed && Date.now() < launchTime && !path.startsWith('/admin') && !path.includes('launching.html')) {
    document.addEventListener('DOMContentLoaded', function() {
      const pill = document.createElement('div');
      pill.id = 'dev-preview-pill';
      pill.innerHTML = `
        <span>🛠️ <strong>Dev Preview Mode</strong> (Launch: 20 Oct 2:20 PM)</span>
        <a href="/launching.html" style="color:#38bdf8;text-decoration:underline;margin-left:8px;">View Countdown</a>
        <a href="/launching.html?lock=true" style="color:#f87171;text-decoration:underline;margin-left:8px;" onclick="try{localStorage.removeItem('dev_preview');}catch(e){}">Lock Site</a>
      `;
      pill.style.cssText = 'position:fixed;bottom:12px;left:12px;z-index:99999;background:rgba(15,23,42,0.92);color:#e2e8f0;font-size:12px;padding:7px 14px;border-radius:20px;border:1px solid rgba(56,189,248,0.4);box-shadow:0 4px 15px rgba(0,0,0,0.5);display:flex;align-items:center;font-family:sans-serif;backdrop-filter:blur(6px);';
      document.body.appendChild(pill);
    });
  }
})();

/* ============================================================
   DIWALI THEME TIME-GATING:
   Active through Monday night, Nov 9, 2026, 11:59:59 PM IST (UTC+05:30)
   Automatically reverts to normal classic theme immediately after.
   ============================================================ */
function isDiwaliThemeActive() {
  const DIWALI_EXPIRY_IST = new Date('2026-11-09T23:59:59+05:30').getTime();
  return Date.now() <= DIWALI_EXPIRY_IST;
}

/* ============================================================
   MULTI-LANGUAGE (i18n): Kannada, Hindi, English
   ============================================================ */
const I18N = {
  en: {
    callUs: "Call Us Now",
    openNow: "Open Now",
    closed: "Closed",
    closesAt: "Closes at 8:30 PM",
    officialSite: "Official Franchise Site: DK Enterprise Kudlu New Franchise",
    navHome: "Home",
    navTrack: "Track",
    navReviews: "Reviews",
    navWhatsApp: "WhatsApp",
    servicesHead: "Our Services",
    servicesOffer: "What we offer",
    heroEyebrow: "Kudlu · Bengaluru",
    heroLead: "Domestic & national courier services — fast, safe, and fully tracked from booking to doorstep.",
    safeDelivery: "Safe Delivery",
    onTimeService: "On-Time Service",
    responsiveSupport: "Responsive Support",
    trackYourParcel: "Track Your Parcel",
    trackLead: "Track your shipment live with your booking ID.",
    trackBtn: "Track Now",
    reqPickupPin: "Request Pickup by Map Pin",
    storeHours: "Store Hours",
    phoneSupport: "Phone Support",
    emailSupport: "Email Support",
    branchAddress: "Branch Address",
    whyChooseUs: "Why Choose Us?",
    trustedPartner: "Trusted Courier & Cargo Partner",
    quickDelivery: "Quick & Safe Delivery",
    realtimeTracking: "Real-Time Tracking",
    affordablePricing: "Affordable Pricing",
    b2bTitle: "Corporate & E-Commerce B2B",
    b2bSub: "Daily Doorstep Evening Pickups",
    relocationTitle: "Student & IT Luggage Relocation",
    relocationSub: "Cheap Per-Kg Surface Cargo",
    exploreB2B: "Explore B2B Solutions →",
    bookLuggage: "Book Luggage Pickup →",
    chatGreeting: "Hi! I’m the DK Enterprise AI assistant. Ask me about booking, rates or services.",
    installApp: "Install App"
  },
  kn: {
    callUs: "ಈಗಲೇ ಕರೆ ಮಾಡಿ",
    openNow: "ತೆರೆದಿದೆ",
    closed: "ಮುಚ್ಚಲಾಗಿದೆ",
    closesAt: "ರಾತ್ರಿ 8:30 ಕ್ಕೆ ಮುಕ್ತಾಯ",
    officialSite: "ಅಧಿಕೃತ ಫ್ರಾಂಚೈಸಿ: ಡಿಕೆ ಎಂಟರ್‌ಪ್ರೈಸ್ ಕುಡ್ಲು ಹೊಸ ಫ್ರಾಂಚೈಸಿ",
    navHome: "ಮುಖಪುಟ",
    navTrack: "ಟ್ರ್ಯಾಕ್ ಮಾಡಿ",
    navReviews: "ವಿಮರ್ಶೆಗಳು",
    navWhatsApp: "ವಾಟ್ಸಾಪ್",
    servicesHead: "ನಮ್ಮ ಸೇವೆಗಳು",
    servicesOffer: "ನಾವು ಒದಗಿಸುವ ಸೇವೆಗಳು",
    heroEyebrow: "ಕುಡ್ಲು ಗೇಟ್ · ಬೆಂಗಳೂರು",
    heroLead: "ದೇಶೀಯ ಮತ್ತು ರಾಷ್ಟ್ರೀಯ ಕೊರಿಯರ್ ಸೇವೆಗಳು — ವೇಗ, ಸುರಕ್ಷಿತ ಮತ್ತು ನೇರ ಮನೆ ಬಾಗಿಲಿಗೆ ವಿತರಣೆ.",
    safeDelivery: "ಸುರಕ್ಷಿತ ವಿತರಣೆ",
    onTimeService: "ಸಮಯಕ್ಕೆ ಸರಿಯಾಗಿ ಸೇವೆ",
    responsiveSupport: "ತ್ವರಿತ ಗ್ರಾಹಕ ಬೆಂಬಲ",
    trackYourParcel: "ಪಾರ್ಸೆಲ್ ಟ್ರ್ಯಾಕ್ ಮಾಡಿ",
    trackLead: "ಬುಕಿಂಗ್ ಐಡಿ ಬಳಸಿ ನಿಮ್ಮ ಪಾರ್ಸೆಲ್ ಲೈವ್ ಸ್ಥಿತಿಯನ್ನು ಪರಿಶೀಲಿಸಿ.",
    trackBtn: "ಈಗ ಟ್ರ್ಯಾಕ್ ಮಾಡಿ",
    reqPickupPin: "ಮ್ಯಾಪ್ ಪಿನ್ ಮೂಲಕ ಪಿಕಪ್ ಕೋರಿಕೆ",
    storeHours: "ಶಾಖೆಯ ಸಮಯ",
    phoneSupport: "ದೂರವಾಣಿ ಬೆಂಬಲ",
    emailSupport: "ಇಮೇಲ್ ಬೆಂಬಲ",
    branchAddress: "ಶಾಖೆಯ ವಿಳಾಸ",
    whyChooseUs: "ನಮ್ಮನ್ನೇಕೆ ಆಯ್ಕೆ ಮಾಡಬೇಕು?",
    trustedPartner: "ವಿಶ್ವಾಸಾರ್ಹ ಕೊರಿಯರ್ ಮತ್ತು ಕಾರ್ಗೋ ಪಾಲುದಾರ",
    quickDelivery: "ವೇಗವಾದ ಮತ್ತು ಸುರಕ್ಷಿತ ವಿತರಣೆ",
    realtimeTracking: "ಲೈವ್ ಟ್ರ್ಯಾಕಿಂಗ್ ಲಭ್ಯವಿದೆ",
    affordablePricing: "ಕೈಗೆಟುಕುವ ದರಗಳು",
    b2bTitle: "ಕಾರ್ಪೊರೇಟ್ ಮತ್ತು ಇ-ಕಾಮರ್ಸ್ B2B",
    b2bSub: "ದೈನಂದಿನ ಸಂಜೆ ಮನೆ ಬಾಗಿಲ ಸಂಗ್ರಹ",
    relocationTitle: "ವಿದ್ಯಾರ್ಥಿ ಮತ್ತು ಐಟಿ ಲಗೇಜ್ ಸ್ಥಳಾಂತರ",
    relocationSub: "ಕಡಿಮೆ ದರದ ಮೇಲ್ಮೈ ಸರಕು ಸಾಗಣೆ",
    exploreB2B: "B2B ಸೇವೆಗಳನ್ನು ವೀಕ್ಷಿಸಿ →",
    bookLuggage: "ಲಗೇಜ್ ಪಿಕಪ್ ಬುಕ್ ಮಾಡಿ →",
    chatGreeting: "ನಮಸ್ಕಾರ! ನಾನು ಡಿಕೆ ಎಂಟರ್‌ಪ್ರೈಸ್ ಎಐ ಸಹಾಯಕ. ಕೊರಿಯರ್ ದರ, ಸಮಯ ಅಥವಾ ಬುಕಿಂಗ್ ಬಗ್ಗೆ ಕೇಳಿ.",
    installApp: "ಆ್ಯಪ್ ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಿ"
  },
  hi: {
    callUs: "अभी कॉल करें",
    openNow: "खुला है",
    closed: "बंद है",
    closesAt: "रात 8:30 बजे तक खुला",
    officialSite: "आधिकारिक फ्रैंचाइज़ी: डीके एंटरप्राइज कुडलू न्यू फ्रैंचाइज़ी",
    navHome: "होम",
    navTrack: "ट्रैक करें",
    navReviews: "समीक्षाएं",
    navWhatsApp: "व्हाट्सएप",
    servicesHead: "हमारी सेवाएं",
    servicesOffer: "हम क्या प्रदान करते हैं",
    heroEyebrow: "कुडलू · बेंगलुरु",
    heroLead: "घरेलू और राष्ट्रीय कूरियर सेवाएं — तेज़, सुरक्षित और डोरस्टेप डिलीवरी।",
    safeDelivery: "सुरक्षित डिलीवरी",
    onTimeService: "समय पर सेवा",
    responsiveSupport: "त्वरित सहायता",
    trackYourParcel: "अपना पार्सल ट्रैक करें",
    trackLead: "बुकिंग आईडी से पार्सल का लाइव स्टेटस देखें।",
    trackBtn: "अभी ट्रैक करें",
    reqPickupPin: "मैप पिन से पिकअप अनुरोध",
    storeHours: "दुकान का समय",
    phoneSupport: "फ़ोन सहायता",
    emailSupport: "ईमेल सहायता",
    branchAddress: "शाखा का पता",
    whyChooseUs: "हमें क्यों चुनें?",
    trustedPartner: "विश्वसनीय कूरियर एवं कार्गो पार्टनर",
    quickDelivery: "तेज़ और सुरक्षित डिलीवरी",
    realtimeTracking: "रियल-टाइम लाइव ट्रैकिंग",
    affordablePricing: "किफायती दरें",
    b2bTitle: "कॉर्पोरेट और ई-कॉमर्स B2B",
    b2bSub: "दैनिक शाम डोरस्टेप पिकअप",
    relocationTitle: "विद्यार्थी एवं आईटी लगेज शिफ्टिंग",
    relocationSub: "सस्ता प्रति-किलो सरफेस कार्गो",
    exploreB2B: "B2B समाधान देखें →",
    bookLuggage: "लगेज पिकअप बुक करें →",
    chatGreeting: "नमस्ते! मैं डीके एंटरप्राइज का एआई सहायक हूँ। कूरियर दरें, पिकअप या समय के बारे में पूछें।",
    installApp: "ऐप इंस्टॉल करें"
  }
};

function getCurrentLang() {
  try {
    const cookieMatch = document.cookie.match(/googtrans=\/en\/([a-z]{2})/i);
    if (cookieMatch && (cookieMatch[1] === 'kn' || cookieMatch[1] === 'hi' || cookieMatch[1] === 'en')) {
      return cookieMatch[1].toLowerCase();
    }
    return localStorage.getItem('dtdc_lang') || 'en';
  } catch(e) {
    return 'en';
  }
}

/* ============================================================
   WHOLE-SITE TRANSLATOR ENGINE (Kannada, Hindi, English)
   Translates 100% of DOM content across the entire website
   ============================================================ */
function initWholeSiteTranslator() {
  if (document.getElementById('google-translate-script')) return;

  let el = document.getElementById('google_translate_element');
  if (!el) {
    el = document.createElement('div');
    el.id = 'google_translate_element';
    el.style.display = 'none';
    document.body.appendChild(el);
  }

  window.googleTranslateElementInit = function() {
    try {
      new window.google.translate.TranslateElement({
        pageLanguage: 'en',
        includedLanguages: 'en,kn,hi',
        autoDisplay: false
      }, 'google_translate_element');
    } catch(err) {
      console.warn('Translate element init:', err);
    }
  };

  const script = document.createElement('script');
  script.id = 'google-translate-script';
  script.type = 'text/javascript';
  script.src = 'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
  script.async = true;
  document.head.appendChild(script);
}

function setGoogleTransCookie(lang) {
  const cookieVal = (lang === 'en') ? '/en/en' : `/en/${lang}`;
  const host = window.location.hostname;
  
  // Clean first
  document.cookie = 'googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
  if (host && host !== 'localhost') {
    document.cookie = `googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; domain=${host};`;
    document.cookie = `googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; domain=.${host};`;
  }

  // Set new cookie across session and subdomains
  document.cookie = `googtrans=${cookieVal}; path=/; max-age=31536000;`;
  if (host && host !== 'localhost') {
    document.cookie = `googtrans=${cookieVal}; path=/; domain=${host}; max-age=31536000;`;
    document.cookie = `googtrans=${cookieVal}; path=/; domain=.${host}; max-age=31536000;`;
  }
}

function updateKannadaLayoutState(lang) {
  const isKn = lang === 'kn' || (document.documentElement.lang && document.documentElement.lang.startsWith('kn')) || (document.cookie && document.cookie.includes('/en/kn')) || (localStorage.getItem('dtdc_lang') === 'kn');
  const targetLang = isKn ? 'kn' : (lang || localStorage.getItem('dtdc_lang') || 'en');
  document.documentElement.setAttribute('data-lang', targetLang);
  if (document.body) document.body.setAttribute('data-lang', targetLang);
  document.documentElement.classList.toggle('lang-kn', isKn);
  if (document.body) document.body.classList.toggle('lang-kn', isKn);
}

function initLanguageObserver() {
  updateKannadaLayoutState(getCurrentLang());
  try {
    const observer = new MutationObserver(() => {
      updateKannadaLayoutState(getCurrentLang());
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['lang', 'class'] });
  } catch(e){}
}

function applyLanguage(lang, userInitiated = false) {
  try { localStorage.setItem('dtdc_lang', lang); } catch(e){}

  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });

  document.documentElement.lang = lang === 'kn' ? 'kn-IN' : (lang === 'hi' ? 'hi-IN' : 'en-IN');
  updateKannadaLayoutState(lang);

  // Instant pre-fill for prominent header labels for 0ms visual responsiveness
  const dict = I18N[lang] || I18N.en;
  const callText = document.querySelector('.call-text');
  if (callText) callText.textContent = dict.callUs;

  const pwaLabel = document.getElementById('pwa-btn-label');
  if (pwaLabel) pwaLabel.textContent = dict.installApp;

  // Update Diwali banner multilingual text (Active through Monday night 11:59 PM IST)
  if (isDiwaliThemeActive()) {
    const diwaliTexts = {
      en: {
        badge: "✨ HAPPY DEEPAVALI / DIWALI ✨",
        msg: "Festival Express Courier: Sending sweets, dry fruits & gifts to family? Fast doorstep pickup in Kudlu!",
        cta: "Book Festival Pickup →"
      },
      kn: {
        badge: "✨ ದೀಪಾವಳಿ ಹಬ್ಬದ ಹಾರ್ದಿಕ ಶುಭಾಶಯಗಳು ✨",
        msg: "ಹಬ್ಬದ ಎಕ್ಸ್‌ಪ್ರೆಸ್ ಕೊರಿಯರ್: ಸಿಹಿ ತಿಂಡಿಗಳು ಮತ್ತು ಉಡುಗೊರೆಗಳನ್ನು ಕುಟುಂಬಕ್ಕೆ ಕಳುಹಿಸಿ! ಕುಡ್ಲುನಲ್ಲಿ ಮನೆ ಬಾಗಿಲಿಗೆ ಪಿಕಪ್!",
        cta: "ಹಬ್ಬದ ಪಿಕಪ್ ಬುಕ್ ಮಾಡಿ →"
      },
      hi: {
        badge: "✨ दीपावली की हार्दिक शुभकामनाएँ ✨",
        msg: "फेस्टिवल एक्सप्रेस कूरियर: घर की बनी मिठाइयाँ और उपहार अपनों तक पहुँचाएँ! कुडलू में डोरस्टेप पिकअप उपलब्ध!",
        cta: "त्योहार पिकअप बुक करें →"
      }
    };
    const dText = diwaliTexts[lang] || diwaliTexts.en;
    const dBadge = document.querySelector('.diwali-banner-badge');
    const dMsg = document.getElementById('diwali-banner-text');
    const dCta = document.querySelector('.diwali-banner-cta');
    if (dBadge) dBadge.textContent = dText.badge;
    if (dMsg) dMsg.textContent = dText.msg;
    if (dCta) dCta.textContent = dText.cta;

    // Also update Diwali card on index.html if present
    const dCardTitle = document.querySelector('.diwali-card-title');
    const dCardDesc = document.querySelector('.diwali-card-desc');
    const dCardBadge = document.querySelector('.diwali-badge-text');
    const dCardCta = document.querySelector('.diwali-cta-btn');
    if (dCardTitle && lang === 'kn') {
      if (dCardBadge) dCardBadge.textContent = "ದೀಪಾವಳಿ ಹಬ್ಬದ ವಿಶೇಷ · ೨೦೨೬";
      dCardTitle.textContent = "ಮನೆಯಲ್ಲಿ ತಯಾರಿಸಿದ ಸಿಹಿ ತಿಂಡಿಗಳು, ಡ್ರೈ ಫ್ರೂಟ್ಸ್ & ಹಬ್ಬದ ಉಡುಗೊರೆಗಳನ್ನು ಭಾರತದಾದ್ಯಂತ ಕಳುಹಿಸಿ";
      if (dCardDesc) dCardDesc.textContent = "ಕುಟುಂಬದೊಂದಿಗೆ ದೀಪಾವಳಿ ಆಚರಿಸಿ! ಉಚಿತ ವಾಟರ್‌ಪ್ರೂಫ್ ಪ್ಯಾಕಿಂಗ್, ಬಬಲ್ ರಾಪ್ ಮತ್ತು ಕುಡ್ಲು ಗೇಟ್ ಸುತ್ತಮುತ್ತ ಮನೆ ಬಾಗಿಲಿಗೆ ಪಿಕಪ್‌ನೊಂದಿಗೆ ಎಕ್ಸ್‌ಪ್ರೆಸ್ ವಿತರಣೆ!";
      if (dCardCta) dCardCta.innerHTML = "<span>🪔</span> ಹಬ್ಬದ ಪಿಕಪ್ ಬುಕ್ ಮಾಡಿ";
    } else if (dCardTitle && lang === 'hi') {
      if (dCardBadge) dCardBadge.textContent = "दीपावली स्पेशल · 2026";
      dCardTitle.textContent = "घर की बनी मिठाइयाँ, ड्राय फ्रूट्स और उपहार अपनों तक पहुँचाएँ";
      if (dCardDesc) dCardDesc.textContent = "अपनों के साथ मनाएँ दीपोत्सव! वाटरप्रूफ श्रिंक रैप और मजबूत क्रश-प्रूफ पैकेजिंग के साथ कुडलू गेट में फास्ट डोरस्टेप पिकअप!";
      if (dCardCta) dCardCta.innerHTML = "<span>🪔</span> दिवाली पिकअप बुक करें";
    } else if (dCardTitle) {
      if (dCardBadge) dCardBadge.textContent = "DIWALI FESTIVAL SPECIAL · 2026";
      dCardTitle.textContent = "Send Homemade Sweets, Dry Fruits & Festival Gifts Across India";
      if (dCardDesc) dCardDesc.textContent = "Celebrating Deepavali away from home? Ship sweets, snacks, festival attire & gift hampers to your loved ones with tamper-proof packaging, waterproof bubble wrap & express doorstep collection across Kudlu Gate & Kudlu Main Road!";
      if (dCardCta) dCardCta.innerHTML = "<span>🪔</span> Book Diwali Sweets Pickup";
    }
  } else {
    // Revert to normal theme elements automatically
    const dTop = document.getElementById('diwali-top-banner');
    if (dTop) dTop.style.display = 'none';
    const dSec = document.querySelector('.diwali-section-wrap');
    if (dSec) dSec.style.display = 'none';
  }

  try { if (window.__updateAiCloudMsg) window.__updateAiCloudMsg(0); } catch(e){}

  // Execute whole-site full DOM translation
  if (lang === 'en') {
    setGoogleTransCookie('en');
    const combo = document.querySelector('.goog-te-combo');
    if (combo) {
      combo.value = 'en';
      combo.dispatchEvent(new Event('change'));
    }
    if (userInitiated) {
      setTimeout(() => { location.reload(); }, 120);
      return;
    }
  } else {
    setGoogleTransCookie(lang);
    const combo = document.querySelector('.goog-te-combo');
    if (combo) {
      combo.value = lang;
      combo.dispatchEvent(new Event('change'));
    } else {
      let tries = 0;
      const interval = setInterval(() => {
        tries++;
        const c = document.querySelector('.goog-te-combo');
        if (c) {
          clearInterval(interval);
          c.value = lang;
          c.dispatchEvent(new Event('change'));
        } else if (tries > 10) {
          clearInterval(interval);
          if (userInitiated) {
            location.reload();
          }
        }
      }, 150);
    }
  }
}

/* ============================================================
   DARK / LIGHT THEME CONTROLLER
   ============================================================ */
function initTheme() {
  let savedTheme = 'light';
  try {
    savedTheme = localStorage.getItem('dtdc_theme') || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  } catch(e){}
  document.documentElement.setAttribute('data-theme', savedTheme);
}

function toggleTheme() {
  const current = document.documentElement.getAttribute('data-theme') || 'light';
  const next = current === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  try { localStorage.setItem('dtdc_theme', next); } catch(e){}
}

/* ============================================================
   PWA (PROGRESSIVE WEB APP) INSTALLATION
   ============================================================ */
let deferredPrompt = null;
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredPrompt = e;
  const pwaBtn = document.getElementById('pwa-install-btn');
  if (pwaBtn) pwaBtn.style.display = 'inline-flex';
});

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    if ('caches' in window) {
      caches.delete('dk-dtdc-cache-v1').catch(() => {});
    }
    navigator.serviceWorker.register('/sw.js?v=81').then((reg) => {
      if (reg && typeof reg.update === 'function') reg.update().catch(() => {});
    }).catch(() => {});
  });
}

/**
 * Calculates live store status in Indian Standard Time (IST, UTC+05:30).
 * Store hours: Monday to Saturday, 9:30 AM to 8:30 PM (Sunday closed).
 */
function getShopStatus() {
  try {
    const now = new Date();
    const istString = now.toLocaleString("en-US", { timeZone: "Asia/Kolkata" });
    const istDate = new Date(istString);
    const day = istDate.getDay(); // 0 = Sunday, 1 = Mon, ..., 6 = Sat
    const currentMinutes = istDate.getHours() * 60 + istDate.getMinutes();
    const openMinutes = 9 * 60 + 30;   // 9:30 AM = 570 mins
    const closeMinutes = 20 * 60 + 30; // 8:30 PM = 1230 mins

    const isSunday = (day === 0);
    const isOpen = !isSunday && (currentMinutes >= openMinutes && currentMinutes < closeMinutes);

    let label = isOpen ? 'Open Now' : 'Closed';
    let detail = '';
    let badgeClass = isOpen ? 'status-open' : 'status-closed';

    if (isOpen) {
      detail = 'Closes at 8:30 PM';
    } else if (isSunday) {
      detail = 'Opens Mon 9:30 AM';
    } else if (currentMinutes < openMinutes) {
      detail = 'Opens today at 9:30 AM';
    } else {
      detail = (day === 6) ? 'Opens Mon 9:30 AM' : 'Opens tomorrow at 9:30 AM';
    }

    return { isOpen, label, detail, badgeClass };
  } catch (e) {
    return { isOpen: true, label: 'Open Now', detail: 'Mon–Sat 9:30 AM–8:30 PM', badgeClass: 'status-open' };
  }
}

// Injects the site nav and footer into #site-header / #site-footer placeholders.
let isChromeRendered = false;
function renderChrome() {
  if (isChromeRendered) return;
  isChromeRendered = true;
  const currentUser = typeof Session !== 'undefined' ? Session.getUser() : null;
  const shop = getShopStatus();

  const header = document.getElementById('site-header');
  if (header) {
    header.innerHTML = `
      ${isDiwaliThemeActive() ? `
      <div class="diwali-top-banner notranslate" id="diwali-top-banner">
        <div class="wrap diwali-banner-wrap">
          <span class="diwali-diya" aria-hidden="true">🪔</span>
          <span class="diwali-banner-badge">✨ HAPPY DEEPAVALI / DIWALI ✨</span>
          <span class="diwali-banner-text" id="diwali-banner-text">
            Festival Express Courier: Sending sweets, dry fruits &amp; gifts to family? Fast doorstep pickup in Kudlu!
          </span>
          <a href="https://wa.me/916366118850?text=Hello%20DK%20Enterprise%2C%20I%20want%20to%20send%20Diwali%20festival%20parcels" target="_blank" rel="noopener noreferrer" class="diwali-banner-cta">Book Festival Pickup &rarr;</a>
          <span class="diwali-diya" aria-hidden="true">🪔</span>
        </div>
      </div>` : ''}
      <div class="topbar">
        <div class="wrap">
          <div class="topbar-ticker">
            <div class="topbar-status-badge ${shop.badgeClass}" title="Store Hours: Mon–Sat 9:30 AM – 8:30 PM IST">
              <span class="status-pulse-dot"></span>
              <span class="status-label"><strong>${shop.label}</strong></span>
              <span class="status-sub">· ${shop.detail}</span>
            </div>
            <span style="opacity:0.35;margin:0 4px;">|</span>
            <strong>DK Enterprise Kudlu New Franchise</strong> · Kudlu Gate, Bengaluru
          </div>
          <div style="display:flex;align-items:center;gap:12px;">
            <button type="button" id="pwa-install-btn" class="pwa-install-pill" style="display:none;" title="Install DK DTDC App">
              <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.3"><rect x="5" y="2" width="14" height="20" rx="2" ry="2"></rect><line x1="12" y1="18" x2="12.01" y2="18"></line></svg>
              <span id="pwa-btn-label">Install App</span>
            </button>
            <div class="call-cta">
              <span class="phone-icon"><svg viewBox="0 0 24 24" width="14" height="14" fill="#ffffff" aria-hidden="true"><path d="M20.01 15.38c-1.23 0-2.42-.2-3.53-.56a.977.977 0 0 0-1.01.24l-2.2 2.2a15.053 15.053 0 0 1-6.59-6.59l2.2-2.21a.96.96 0 0 0 .25-1A11.36 11.36 0 0 1 8.57 3.99c0-.55-.45-1-1-1H4.01c-.55 0-1 .45-1 1 0 9.39 7.61 17 17 17 .55 0 1-.45 1-1v-3.61c0-.55-.45-1-1-1z"/></svg></span>
              <span>
                <span class="call-text">Call Us Now</span><br>
                <a href="tel:+916366118850" class="call-number notranslate">+91 63661 18850</a>
              </span>
            </div>
          </div>
        </div>
      </div>
      <nav class="site-nav">
        <div class="wrap">
          <a href="/" class="brand">
            <span class="brand-mark notranslate">DK</span>
            <span class="brand-text">DK Enterprise<small>DTDC Kudlu Gate · Bengaluru</small></span>
          </a>
          <button class="nav-toggle" aria-label="Menu">&#9776;</button>
          <div class="nav-links" data-nav-links>
            <a href="/#slide-overview" data-scroll-target="slide-overview">Home</a>
            <a href="/#slide-services" data-scroll-target="slide-services">Services</a>
            <a href="/#slide-solutions" data-scroll-target="slide-solutions">B2B &amp; Global</a>
            <a href="/#slide-hub" data-scroll-target="slide-hub">Kudlu Hub</a>
            <a href="/#slide-reviews" data-scroll-target="slide-reviews">Reviews</a>
            <a href="/#slide-contact" data-scroll-target="slide-contact">Contact</a>
            <a href="https://www.dtdc.com/track-your-shipment/" target="_blank" rel="noopener noreferrer">Track</a>
            
            <div class="lang-switcher notranslate" id="lang-switcher" title="Language / ಭಾಷೆ / भाषा">
              <button type="button" class="lang-btn active" data-lang="en">EN</button>
              <button type="button" class="lang-btn" data-lang="kn">ಕನ್ನಡ</button>
              <button type="button" class="lang-btn" data-lang="hi">हिन्दी</button>
            </div>

            <button type="button" class="theme-toggle-btn notranslate" id="theme-toggle" aria-label="Toggle Dark / Light Theme" title="Toggle Dark/Light Mode">
              <span class="theme-icon-sun">☀️</span>
              <span class="theme-icon-moon">🌙</span>
            </button>

            <span data-auth-slot style="display:flex;gap:6px;align-items:center;"></span>
          </div>
        </div>
      </nav>`;
  }

  // Update any Store Hours card with the live status badge
  try {
    const heroBadge = document.getElementById('hero-live-badge');
    const heroText = document.getElementById('hero-live-status-text');
    if (heroBadge && heroText) {
      const dot = heroBadge.querySelector('.status-pulse-dot');
      if (shop.isOpen) {
        heroBadge.style.background = 'rgba(34, 197, 94, 0.22)';
        heroBadge.style.borderColor = 'rgba(34, 197, 94, 0.55)';
        if (dot) dot.style.background = '#22c55e';
        heroText.textContent = `Store Open Now · ${shop.detail}`;
      } else {
        heroBadge.style.background = 'rgba(239, 68, 68, 0.22)';
        heroBadge.style.borderColor = 'rgba(239, 68, 68, 0.55)';
        if (dot) dot.style.background = '#ef4444';
        heroText.textContent = `Counter Closed · ${shop.detail} (WhatsApp Open)`;
      }
    }

    document.querySelectorAll('.contact-item-card').forEach(card => {
      const label = card.querySelector('.contact-label');
      if (label && label.textContent.trim().toLowerCase().includes('store hours')) {
        const val = card.querySelector('.contact-val');
        if (val && !val.querySelector('.live-status-pill')) {
          const pill = document.createElement('span');
          pill.className = `live-status-pill ${shop.isOpen ? 'open' : 'closed'}`;
          pill.style.marginLeft = '8px';
          pill.innerHTML = `<span class="pulse-dot"></span>${shop.label}`;
          val.appendChild(pill);
        }
      }
    });
  } catch(e){}

  const footer = document.getElementById('site-footer');
  if (footer) {
    footer.innerHTML = `
      <footer>
        <div class="wrap">
          <div>
            <div class="brand" style="margin-bottom:10px;">
              <span class="brand-mark notranslate">DK</span>
              <span class="brand-text" style="color:#fff;">DK Enterprise Kudlu New Franchise<small>Courier &amp; Cargo</small></span>
            </div>
            <p style="max-width:280px;font-size:13.5px;">Kudlu Gate, Bengaluru, Karnataka. Booking, tracking and delivery for local, state and national shipments.</p>
          </div>
          <div class="cols">
            <div>
              <h4>Services</h4>
              <div style="display:flex;flex-direction:column;gap:8px;margin-top:10px;">
                <a href="https://www.dtdc.com/track-your-shipment/" target="_blank" rel="noopener noreferrer">Track a parcel</a>
                <a href="/international.html">International Courier &amp; Cargo</a>
                <a href="/b2b.html">B2B &amp; Corporate Courier</a>
                <a href="/relocation.html">Student &amp; IT Relocation</a>
                <a href="/reviews.html">Customer reviews</a>
              </div>
            </div>
            <div>
              <h4>Account</h4>
              <div style="display:flex;flex-direction:column;gap:8px;margin-top:10px;">
                <a href="/login.html">Customer login</a>
                <a href="/register.html">Create account</a>
              </div>
            </div>
            <div>
              <h4>Support</h4>
              <div style="display:flex;flex-direction:column;gap:8px;margin-top:10px;">
                <a href="/contact.html">Branch &amp; Coverage Map</a>
                <a href="tel:+916366118850">Call Support</a>
                <a href="https://wa.me/916366118850?text=${encodeURIComponent('Hello DK Enterprise, I need assistance.')}" target="_blank" rel="noopener noreferrer">WhatsApp</a>
              </div>
            </div>
          </div>
        </div>
        <div class="fine">&copy; ${new Date().getFullYear()} DK Enterprise Kudlu New Franchise. Franchise site — independently operated.</div>
      </footer>`;
  }
  // AI assistant chat (bottom-left, all customer pages)
  if (!document.getElementById('ai-float')) {
    const btn = document.createElement('button');
    btn.id = 'ai-float';
    btn.type = 'button';
    btn.className = 'robot-ai-btn';
    btn.setAttribute('aria-label', 'Chat with AI Assistant');
    btn.innerHTML = `
      <svg class="robot-svg" viewBox="0 0 100 115" aria-hidden="true">
        <defs>
          <linearGradient id="bodyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#FFFFFF"/>
            <stop offset="60%" stop-color="#F1F5F9"/>
            <stop offset="100%" stop-color="#CBD5E1"/>
          </linearGradient>
          <linearGradient id="blueCapGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#2563EB"/>
            <stop offset="100%" stop-color="#1D4ED8"/>
          </linearGradient>
          <linearGradient id="visorGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#1E3A8A"/>
            <stop offset="100%" stop-color="#0F172A"/>
          </linearGradient>
          <radialGradient id="eyeGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#38BDF8"/>
            <stop offset="65%" stop-color="#0284C7"/>
            <stop offset="100%" stop-color="#0F172A"/>
          </radialGradient>
          <linearGradient id="redBallGrad" x1="30%" y1="20%" x2="80%" y2="80%">
            <stop offset="0%" stop-color="#FF4D4D"/>
            <stop offset="40%" stop-color="#E31837"/>
            <stop offset="100%" stop-color="#880000"/>
          </linearGradient>
        </defs>

        <!-- Ground Hover Shadow -->
        <ellipse cx="50" cy="110" rx="22" ry="4" fill="#0C2340" class="robot-shadow"/>

        <!-- Dual Antennas with Red Glossy Spheres -->
        <path d="M28 26 L19 12" stroke="#CBD5E1" stroke-width="2.5" stroke-linecap="round"/>
        <circle cx="18" cy="11" r="5" fill="url(#redBallGrad)"/>
        <circle cx="16.5" cy="9.5" r="1.5" fill="#FFFFFF" opacity="0.85"/>

        <path d="M72 26 L81 12" stroke="#CBD5E1" stroke-width="2.5" stroke-linecap="round"/>
        <circle cx="82" cy="11" r="5" fill="url(#redBallGrad)"/>
        <circle cx="80.5" cy="9.5" r="1.5" fill="#FFFFFF" opacity="0.85"/>

        <!-- Earphone modules with red trim -->
        <rect x="14" y="27" width="9" height="19" rx="4.5" fill="url(#bodyGrad)" stroke="#CBD5E1" stroke-width="1.2"/>
        <path d="M16 32 L16 41" stroke="#E31837" stroke-width="2" stroke-linecap="round"/>
        
        <rect x="77" y="27" width="9" height="19" rx="4.5" fill="url(#bodyGrad)" stroke="#CBD5E1" stroke-width="1.2"/>
        <path d="M84 32 L84 41" stroke="#E31837" stroke-width="2" stroke-linecap="round"/>

        <!-- Head Group with subtle bob -->
        <g class="robot-head-bob">
          <!-- Helmet -->
          <rect x="21" y="16" width="58" height="46" rx="23" fill="url(#bodyGrad)" stroke="#CBD5E1" stroke-width="1.3"/>
          
          <!-- Blue Top Crest -->
          <path d="M30 25 C30 17, 70 17, 70 25 C66 31, 34 31, 30 25 Z" fill="url(#blueCapGrad)"/>
          <!-- White Forehead Plate -->
          <path d="M43 16.5 L57 16.5 L54 27 L46 27 Z" fill="#FFFFFF"/>

          <!-- Blue Visor Mask -->
          <rect x="25" y="26" width="50" height="24" rx="11" fill="url(#visorGrad)" stroke="#1D4ED8" stroke-width="1.4"/>

          <!-- Eyebrows -->
          <path d="M31 23 Q36 20 42 23" stroke="#0F172A" stroke-width="2.2" stroke-linecap="round" fill="none"/>
          <path d="M58 23 Q64 20 69 23" stroke="#0F172A" stroke-width="2.2" stroke-linecap="round" fill="none"/>

          <!-- Left Anime Eye -->
          <ellipse cx="37" cy="38" rx="6.5" ry="8" fill="url(#eyeGlow)"/>
          <ellipse cx="37" cy="38.5" rx="5" ry="6.5" fill="#061224"/>
          <circle cx="35" cy="35.5" r="2.2" fill="#FFFFFF" class="robot-eye-shine"/>
          <circle cx="39" cy="41.5" r="1.1" fill="#FFFFFF"/>

          <!-- Right Anime Eye -->
          <ellipse cx="63" cy="38" rx="6.5" ry="8" fill="url(#eyeGlow)"/>
          <ellipse cx="63" cy="38.5" rx="5" ry="6.5" fill="#061224"/>
          <circle cx="61" cy="35.5" r="2.2" fill="#FFFFFF" class="robot-eye-shine"/>
          <circle cx="65" cy="41.5" r="1.1" fill="#FFFFFF"/>

          <!-- Chin Speaker Accent -->
          <rect x="47" y="54" width="6" height="2" rx="1" fill="#E31837"/>
        </g>

        <!-- Neck Joint -->
        <rect x="45" y="60" width="10" height="4" rx="2" fill="#64748B"/>

        <!-- Glossy Hover Pod Torso -->
        <path d="M30 63 C30 59, 70 59, 70 63 C74 78, 62 100, 50 104 C38 100, 26 78, 30 63 Z" fill="url(#bodyGrad)" stroke="#CBD5E1" stroke-width="1.3"/>
        
        <!-- Chest Red Trim Curve -->
        <path d="M35 67 Q50 77 65 67" stroke="#E31837" stroke-width="2" stroke-linecap="round" fill="none"/>

        <!-- Red Triangular DTDC Chest Core -->
        <polygon points="50,71 44,80 56,80" fill="url(#redBallGrad)"/>

        <!-- Left Articulated Arm (Magnetic Shoulder) -->
        <g class="robot-arm-left">
          <circle cx="27" cy="69" r="4.5" fill="url(#redBallGrad)"/>
          <path d="M26 70 Q16 75 18 88" stroke="url(#bodyGrad)" stroke-width="7" stroke-linecap="round" fill="none"/>
          <circle cx="18" cy="88" r="3.8" fill="#1D4ED8"/>
        </g>

        <!-- Right Articulated Arm (Magnetic Shoulder) -->
        <g class="robot-arm-right">
          <circle cx="73" cy="69" r="4.5" fill="url(#redBallGrad)"/>
          <path d="M74 70 Q84 75 82 88" stroke="url(#bodyGrad)" stroke-width="7" stroke-linecap="round" fill="none"/>
          <circle cx="82" cy="88" r="3.8" fill="#1D4ED8"/>
        </g>
      </svg>`;

    // Speech / Thought Cloud Bubble above Robot Head
    const cloud = document.createElement('div');
    cloud.id = 'ai-cloud-bubble';
    cloud.className = 'robot-cloud-bubble notranslate';
    cloud.setAttribute('role', 'button');
    cloud.setAttribute('aria-label', 'AI Assistant suggestions');

    const diwaliActive = isDiwaliThemeActive();
    const CLOUD_PROMPTS = {
      en: diwaliActive ? [
        "🪔 Happy Diwali! Sending sweets & gifts?",
        "🎁 Express courier for Diwali hampers!",
        "📦 Need to book a parcel?",
        "🔍 Need to find your parcel?",
        "⚡ Doorstep pickup in Kudlu?",
        "💰 Check courier rates?",
        "📍 Pin your location for rider!",
        "💬 Tap me to chat anytime!"
      ] : [
        "📦 Need to book a parcel?",
        "🔍 Need to find your parcel?",
        "⚡ Doorstep pickup in Kudlu?",
        "💰 Check courier rates?",
        "📍 Pin your location for rider!",
        "💬 Tap me to chat anytime!"
      ],
      kn: diwaliActive ? [
        "🪔 ದೀಪಾವಳಿ ಹಬ್ಬದ ಶುಭಾಶಯಗಳು!",
        "🎁 ಸಿಹಿ ತಿಂಡಿ & ಗಿಫ್ಟ್ ಕೊರಿಯರ್ ಮಾಡಿ!",
        "📦 ಪಾರ್ಸೆಲ್ ಬುಕ್ ಮಾಡಬೇಕೇ?",
        "🔍 ನಿಮ್ಮ ಪಾರ್ಸೆಲ್ ಟ್ರ್ಯಾಕ್ ಮಾಡಿ!",
        "⚡ ಮನೆ ಬಾಗಿಲಿಗೆ ಪಿಕಪ್ ಬೇಕೇ?",
        "💰 ಕೊರಿಯರ್ ದರ ತಿಳಿಯಿರಿ!",
        "💬 ಸಹಾಯಕ್ಕಾಗಿ ನನ್ನನ್ನು ಟ್ಯಾಪ್ ಮಾಡಿ!"
      ] : [
        "📦 ಪಾರ್ಸೆಲ್ ಬುಕ್ ಮಾಡಬೇಕೇ?",
        "🔍 ನಿಮ್ಮ ಪಾರ್ಸೆಲ್ ಟ್ರ್ಯಾಕ್ ಮಾಡಿ!",
        "⚡ ಮನೆ ಬಾಗಿಲಿಗೆ ಪಿಕಪ್ ಬೇಕೇ?",
        "💰 ಕೊರಿಯರ್ ದರ ತಿಳಿಯಿರಿ!",
        "💬 ಸಹಾಯಕ್ಕಾಗಿ ನನ್ನನ್ನು ಟ್ಯಾಪ್ ಮಾಡಿ!"
      ],
      hi: diwaliActive ? [
        "🪔 शुभ दीपावली! मिठाइयाँ और उपहार भेजें",
        "🎁 दिवाली स्पेशल एक्सप्रेस पार्सल",
        "📦 पार्सल बुक करना है?",
        "🔍 अपना पार्सल ट्रैक करें!",
        "⚡ डोरस्टेप पिकअप चाहिए?",
        "💰 कूरियर रेट्स जानें!",
        "💬 चैट करने के लिए मुझे टैप करें!"
      ] : [
        "📦 पार्सल बुक करना है?",
        "🔍 अपना पार्सल ट्रैक करें!",
        "⚡ डोरस्टेप पिकअप चाहिए?",
        "💰 कूरियर रेट्स जानें!",
        "💬 चैट करने के लिए मुझे टैप करें!"
      ]
    };

    const CLOUD_SVG_PATH = "M 35 30 A 26 24 0 0 1 75 14 A 34 28 0 0 1 130 8 A 34 28 0 0 1 185 12 A 26 24 0 0 1 228 26 A 20 20 0 0 1 252 48 A 22 22 0 0 1 234 68 A 26 24 0 0 1 195 78 A 34 28 0 0 1 140 82 A 34 28 0 0 1 85 78 A 26 24 0 0 1 45 68 A 22 22 0 0 1 16 48 A 20 20 0 0 1 35 30 Z";

    function buildCloudHtml(text) {
      return '<svg class="cloud-svg" viewBox="0 0 270 90" preserveAspectRatio="none" aria-hidden="true">' +
        '<path class="cloud-path" d="' + CLOUD_SVG_PATH + '"/>' +
        '</svg>' +
        '<span class="cloud-text">' + text + '</span>' +
        '<div class="cloud-tail">' +
        '<span class="cloud-dot dot-1"></span>' +
        '<span class="cloud-dot dot-2"></span>' +
        '<span class="cloud-dot dot-3"></span>' +
        '</div>';
    }

    let cloudIdx = 0;
    function updateCloudMessage(forceIdx) {
      const lang = getCurrentLang() || 'en';
      const list = CLOUD_PROMPTS[lang] || CLOUD_PROMPTS.en;
      if (typeof forceIdx === 'number') {
        cloudIdx = forceIdx % list.length;
      } else {
        cloudIdx = (cloudIdx + 1) % list.length;
      }
      const textEl = cloud.querySelector('.cloud-text');
      if (textEl) {
        textEl.style.opacity = '0';
        textEl.style.transform = 'translateY(3px)';
        setTimeout(() => {
          textEl.textContent = list[cloudIdx];
          textEl.style.opacity = '1';
          textEl.style.transform = 'translateY(0)';
        }, 220);
      } else {
        cloud.innerHTML = buildCloudHtml(list[cloudIdx]);
      }
    }
    const initialLang = getCurrentLang() || 'en';
    const initList = CLOUD_PROMPTS[initialLang] || CLOUD_PROMPTS.en;
    cloud.innerHTML = buildCloudHtml(initList[0]);
    setInterval(updateCloudMessage, 3800);
    window.__updateAiCloudMsg = updateCloudMessage;

    const panel = document.createElement('div');
    panel.id = 'ai-panel';
    panel.style.cssText = 'position:fixed;left:24px;right:auto;bottom:90px;z-index:9999;width:340px;max-width:calc(100vw - 36px);height:440px;max-height:calc(100vh - 110px);background:#fff;border-radius:14px;box-shadow:0 8px 30px rgba(12,35,64,.3);display:none;flex-direction:column;overflow:hidden;font-family:inherit;border:1px solid #e2e8f0;';
    panel.innerHTML = '<div style="background:linear-gradient(135deg,#09101D 0%,#1E293B 100%);color:#fff;padding:12px 14px;font-weight:600;display:flex;justify-content:space-between;align-items:center;"><span>DK Enterprise Assistant</span><button type="button" id="ai-close" aria-label="Close" style="background:none;border:0;color:#fff;font-size:20px;cursor:pointer;">&times;</button></div>'
      + '<div id="ai-msgs" style="flex:1;overflow-y:auto;padding:12px;display:flex;flex-direction:column;gap:8px;background:#f1f5f9;"></div>'
      + '<div class="ai-quick-chips">'
      + '<button type="button" class="ai-chip" data-q="What are your courier rates and pricing?">Rates</button>'
      + '<button type="button" class="ai-chip" data-q="What are your store hours and opening timings?">Timings</button>'
      + '<button type="button" class="ai-chip" data-q="How can I book a doorstep parcel pickup?">Pickup</button>'
      + '<button type="button" class="ai-chip" data-q="Tell me about international courier and medicine delivery abroad">International</button>'
      + '<button type="button" class="ai-chip" data-q="Where is your branch located and how do I reach?">Location</button>'
      + '<button type="button" class="ai-chip" data-q="Tell me about B2B corporate monthly billing">B2B Account</button>'
      + '<button type="button" class="ai-chip" data-q="What are your student luggage relocation rates?">Relocation</button>'
      + '</div>'
      + '<div style="display:flex;gap:6px;padding:10px;border-top:1px solid #CBD5E1;background:#fff;"><input id="ai-input" type="text" maxlength="1000" placeholder="Ask about booking, dispatch or services..." style="flex:1;padding:9px 10px;border:1.5px solid #CBD5E1;border-radius:8px;font-size:14px;"><button type="button" id="ai-send" style="background:#0D9488;color:#fff;border:0;border-radius:8px;padding:0 14px;cursor:pointer;font-weight:600;">Send</button></div>';
    
    document.body.appendChild(panel);
    document.body.appendChild(btn);
    document.body.appendChild(cloud);

    // Clicking Cloud Bubble opens chat
    cloud.addEventListener('click', () => {
      panel.style.display = 'flex';
      cloud.classList.add('cloud-hidden');
      input.focus();
    });

    const msgsEl = panel.querySelector('#ai-msgs');
    const input = panel.querySelector('#ai-input');
    const history = [];
    function addMsg(text, who) {
      const d = document.createElement('div');
      d.textContent = text;
      d.style.cssText = 'max-width:85%;padding:8px 11px;border-radius:12px;font-size:14px;line-height:1.4;white-space:pre-wrap;word-break:break-word;' +
        (who === 'user' ? 'align-self:flex-end;background:#0F172A;color:#fff;' : 'align-self:flex-start;background:#fff;color:#0F172A;border:1px solid #CBD5E1;');
      msgsEl.appendChild(d);
      msgsEl.scrollTop = msgsEl.scrollHeight;
      return d;
    }
    addMsg('Hi! I\u2019m the DK Enterprise AI assistant. Ask me about booking, rates or services.', 'bot');
    let busy = false;
    async function send() {
      const text = input.value.trim();
      if (!text || busy) return;
      busy = true; input.value = '';
      addMsg(text, 'user'); history.push({ role: 'user', content: text });
      const typing = addMsg('Typing\u2026', 'bot');
      try {
        const res = await fetch('/api/chat', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ messages: history }) });
        const data = await res.json().catch(() => ({}));
        if (!res.ok) throw new Error(data.error || 'Something went wrong.');
        typing.textContent = data.reply;
        history.push({ role: 'assistant', content: data.reply });
      } catch (e) {
        typing.textContent = e.message;
        history.pop();
      }
      msgsEl.scrollTop = msgsEl.scrollHeight;
      busy = false; input.focus();
    }
    panel.querySelector('#ai-send').addEventListener('click', send);
    input.addEventListener('keydown', e => { if (e.key === 'Enter') send(); });

    panel.querySelectorAll('.ai-chip').forEach(chip => {
      chip.addEventListener('click', () => {
        input.value = chip.getAttribute('data-q');
        send();
      });
    });
    btn.addEventListener('click', () => {
      const isOpen = panel.style.display === 'flex';
      panel.style.display = isOpen ? 'none' : 'flex';
      if (!isOpen) {
        cloud.classList.add('cloud-hidden');
        input.focus();
        const waP = document.getElementById('wa-quick-panel');
        const waB = document.getElementById('wa-float-btn');
        if (waP) waP.classList.remove('is-visible');
        if (waB) waB.classList.remove('is-open');
      } else {
        cloud.classList.remove('cloud-hidden');
      }
    });
    panel.querySelector('#ai-close').addEventListener('click', () => {
      panel.style.display = 'none';
      cloud.classList.remove('cloud-hidden');
    });
  }

  // Floating WhatsApp Quick Action Widget (bottom-right, all customer pages)
  if (!document.getElementById('wa-float-btn')) {
    const waBtn = document.createElement('button');
    waBtn.id = 'wa-float-btn';
    waBtn.type = 'button';
    waBtn.className = 'wa-float-btn';
    waBtn.setAttribute('aria-label', 'WhatsApp Quick Actions');
    waBtn.innerHTML = `
      <span class="wa-online-pulse"></span>
      <span class="wa-icon-holder">
        <svg class="wa-brand-svg" viewBox="0 0 24 24" width="28" height="28" fill="#ffffff">
          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.705 1.754zm6.097-4.148l.437.259c1.554.921 3.33 1.409 5.145 1.41 5.46 0 9.902-4.442 9.904-9.9 0-2.645-1.03-5.132-2.903-7.006-1.874-1.874-4.362-2.903-7.007-2.903-5.462 0-9.903 4.442-9.905 9.9-.001 1.887.521 3.727 1.51 5.323l.285.457-1.002 3.662 3.746-.982z"/>
        </svg>
        <svg class="wa-close-svg" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#ffffff" stroke-width="2.6" stroke-linecap="round">
          <line x1="18" y1="6" x2="6" y2="18"></line>
          <line x1="6" y1="6" x2="18" y2="18"></line>
        </svg>
      </span>`;

    const waPanel = document.createElement('div');
    waPanel.id = 'wa-quick-panel';
    waPanel.className = 'wa-quick-panel';
    waPanel.innerHTML = `
      <div class="wa-panel-head">
        <div class="wa-panel-avatar">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="#ffffff">
            <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.705 1.754zm6.097-4.148l.437.259c1.554.921 3.33 1.409 5.145 1.41 5.46 0 9.902-4.442 9.904-9.9 0-2.645-1.03-5.132-2.903-7.006-1.874-1.874-4.362-2.903-7.007-2.903-5.462 0-9.903 4.442-9.905 9.9-.001 1.887.521 3.727 1.51 5.323l.285.457-1.002 3.662 3.746-.982z"/>
          </svg>
        </div>
        <div class="wa-panel-title">
          <div class="wa-panel-name">DK Enterprise Kudlu Gate</div>
          <div class="wa-panel-status">
            <span class="wa-status-dot" style="background:${shop.isOpen ? '#22c55e' : '#ef4444'};box-shadow:0 0 0 2px rgba(255,255,255,0.25);"></span>
            ${shop.isOpen ? 'Open Now · Closes 8:30 PM' : 'Closed · ' + shop.detail}
          </div>
        </div>
        <button type="button" class="wa-panel-close-btn" id="wa-panel-close" aria-label="Close">&times;</button>
      </div>

      <div class="wa-panel-body">
        <div class="wa-chat-bubble">
          <p class="wa-bubble-text">Hello! 👋 Welcome to DK Enterprise Kudlu New Franchise. How can we help you today?</p>
          <span class="wa-bubble-time">Just now</span>
        </div>

        <div class="wa-actions-label">Quick Actions</div>
        <div class="wa-actions-list">
          <a href="https://wa.me/916366118850?text=${encodeURIComponent('Hello DK Enterprise Kudlu Gate, I want to schedule a doorstep parcel pickup from my address. Please let me know the available time slots.')}" target="_blank" rel="noopener noreferrer" class="wa-action-item">
            <span class="wa-action-icon">📦</span>
            <div class="wa-action-texts">
              <span class="wa-action-main">Schedule a Pickup</span>
              <span class="wa-action-sub">Doorstep collection at Kudlu Gate</span>
            </div>
            <span class="wa-action-arrow">→</span>
          </a>

          <button type="button" class="wa-action-item" id="wa-btn-location-pickup" style="width:100%;text-align:left;background:none;border:none;padding:12px;font:inherit;cursor:pointer;">
            <span class="wa-action-icon">📍</span>
            <div class="wa-action-texts">
              <span class="wa-action-main">Pickup by Map Pin / GPS</span>
              <span class="wa-action-sub">Send doorstep pin to courier rider</span>
            </div>
            <span class="wa-action-arrow">→</span>
          </button>

          <a href="https://wa.me/916366118850?text=${encodeURIComponent('Hello DK Enterprise Kudlu Gate, I need a courier rate estimate. My destination pincode is: [  ] and parcel weight is approx: [  ] kg.')}" target="_blank" rel="noopener noreferrer" class="wa-action-item">
            <span class="wa-action-icon">💰</span>
            <div class="wa-action-texts">
              <span class="wa-action-main">Get Price Estimate</span>
              <span class="wa-action-sub">Domestic &amp; International courier</span>
            </div>
            <span class="wa-action-arrow">→</span>
          </a>

          <a href="https://maps.app.goo.gl/Bp4kTUK2omVuxT347?g_st=awb" target="_blank" rel="noopener noreferrer" class="wa-action-item">
            <span class="wa-action-icon">📍</span>
            <div class="wa-action-texts">
              <span class="wa-action-main">Store Directions</span>
              <span class="wa-action-sub">Bren Palms, Kudlu · Open 9:30 AM–8:30 PM</span>
            </div>
            <span class="wa-action-arrow">↗</span>
          </a>

          <a href="https://wa.me/916366118850?text=${encodeURIComponent('Hello DK Enterprise Kudlu Gate, I have an inquiry about courier services.')}" target="_blank" rel="noopener noreferrer" class="wa-action-item">
            <span class="wa-action-icon">💬</span>
            <div class="wa-action-texts">
              <span class="wa-action-main">Direct Chat</span>
              <span class="wa-action-sub">Talk directly with store staff</span>
            </div>
            <span class="wa-action-arrow">→</span>
          </a>
        </div>
      </div>

      <div class="wa-panel-footer">
        DK Enterprise Kudlu New Franchise · Fast &amp; Safe Delivery
      </div>`;

    document.body.appendChild(waPanel);
    document.body.appendChild(waBtn);

    // Setup Pickup by Map Pin action in WA panel
    const waLocBtn = waPanel.querySelector('#wa-btn-location-pickup');
    if (waLocBtn) {
      waLocBtn.addEventListener('click', (e) => {
        e.preventDefault();
        toggleWa(false);
        if (typeof window.openLocationPicker === 'function') {
          window.openLocationPicker();
        }
      });
    }

    function toggleWa(open) {
      const show = open !== undefined ? open : !waPanel.classList.contains('is-visible');
      if (show) {
        waPanel.classList.add('is-visible');
        waBtn.classList.add('is-open');
        const aiP = document.getElementById('ai-panel');
        if (aiP) aiP.style.display = 'none';
      } else {
        waPanel.classList.remove('is-visible');
        waBtn.classList.remove('is-open');
      }
    }

    waBtn.addEventListener('click', () => toggleWa());
    waPanel.querySelector('#wa-panel-close').addEventListener('click', (e) => {
      e.stopPropagation();
      toggleWa(false);
    });
  }
  // re-run the active-link + auth-slot logic now that nav exists
  if (typeof window.initNavChrome === 'function') {
    window.initNavChrome();
  }

  // Initialize dynamic scroll up/down animations & content reveals
  initScrollAnimations();
}

/**
 * Dynamic Directional Scroll Animations:
 * 1. Scroll Down: Top header hides smoothly ("above part should be invisible").
 * 2. Scroll Up: Bottom floating widgets hide smoothly ("down part should be invisible"), top header returns.
 * 3. At top/bottom: Natural accessible states.
 * 4. Elements reveal smoothly into view as you scroll up and down.
 */
function initScrollAnimations() {
  let lastScrollY = Math.max(0, window.pageYOffset || document.documentElement.scrollTop || 0);
  let isTicking = false;
  const nav = document.querySelector('.site-nav');
  const waBtn = document.getElementById('wa-float-btn');
  const aiBtn = document.getElementById('ai-float');
  const aiCloud = document.getElementById('ai-cloud-bubble');
  const waPanel = document.getElementById('wa-quick-panel');
  const aiPanel = document.getElementById('ai-panel');

  function handleScroll() {
    const currentScrollY = Math.max(0, window.pageYOffset || document.documentElement.scrollTop || 0);
    const scrollDelta = currentScrollY - lastScrollY;
    const windowHeight = window.innerHeight;
    const docHeight = document.documentElement.scrollHeight;
    const isNearBottom = (currentScrollY + windowHeight) >= (docHeight - 60);

    // Keep nav visible if mobile menu drawer is open
    const isMobileNavOpen = !!document.querySelector('.nav-links.open');

    // Hysteresis threshold to prevent vibration/micro-movement triggers
    if (Math.abs(scrollDelta) > 5 || currentScrollY <= 40 || isNearBottom) {
      if (currentScrollY <= 60) {
        // At top of page: header and bottom widgets are visible
        if (nav) nav.classList.remove('nav-hidden');
        if (waBtn) waBtn.classList.remove('wa-hidden');
        if (aiBtn) aiBtn.classList.remove('robot-hidden');
        if (aiCloud && (!aiPanel || aiPanel.style.display !== 'flex')) aiCloud.classList.remove('cloud-hidden');
      } else if (isNearBottom) {
        // Near page bottom: bottom quick widgets stay visible
        if (waBtn) waBtn.classList.remove('wa-hidden');
        if (aiBtn) aiBtn.classList.remove('robot-hidden');
        if (aiCloud && (!aiPanel || aiPanel.style.display !== 'flex')) aiCloud.classList.remove('cloud-hidden');
      } else if (scrollDelta > 0) {
        // SCROLLING DOWN: Keep sticky nav visible for pure-scroll navigation
        if (nav) nav.classList.remove('nav-hidden');
        // Bottom widgets become visible
        if (waBtn) waBtn.classList.remove('wa-hidden');
        if (aiBtn) aiBtn.classList.remove('robot-hidden');
        if (aiCloud && (!aiPanel || aiPanel.style.display !== 'flex')) aiCloud.classList.remove('cloud-hidden');
      } else {
        // SCROLLING UP:
        // Top header becomes visible
        if (nav) nav.classList.remove('nav-hidden');
        // Bottom widgets become invisible
        if (waBtn) {
          waBtn.classList.add('wa-hidden');
          if (waPanel && waPanel.classList.contains('is-visible')) {
            waPanel.classList.remove('is-visible');
            waBtn.classList.remove('is-open');
          }
        }
        if (aiBtn) {
          aiBtn.classList.add('robot-hidden');
          if (aiPanel && aiPanel.style.display === 'flex') {
            aiPanel.style.display = 'none';
          }
        }
        if (aiCloud) aiCloud.classList.add('cloud-hidden');
      }
      lastScrollY = currentScrollY;
    }
    isTicking = false;
  }

  window.addEventListener('scroll', () => {
    if (!isTicking) {
      window.requestAnimationFrame(handleScroll);
      isTicking = true;
    }
  }, { passive: true });

  // Initial trigger to configure visibility based on load position
  handleScroll();

  // Scroll reveal observer for slide-style entrances across the website
  initScrollReveal();
  initSlidePresentationNav();
}

function initScrollReveal() {
  const revealClasses = ['scroll-reveal', 'scroll-reveal-left', 'scroll-reveal-right', 'scroll-reveal-scale'];
  const explicit = Array.from(document.querySelectorAll('.scroll-reveal, .scroll-reveal-left, .scroll-reveal-right, .scroll-reveal-scale'));
  const autoTargets = Array.from(document.querySelectorAll(
    '.metric-pill-card, .service-bullet-item, .solution-card, .facility-card, .review-corp-card, .b2b-feature-card, .relocation-card, .b2b-card, .contact-item-card, .why-list li, .trust-score-card, .review-card-modern, .info-grid > div, .map-embed'
  ));

  const allElements = Array.from(new Set([...explicit, ...autoTargets]));
  allElements.forEach((el) => {
    const hasReveal = revealClasses.some(cls => el.classList.contains(cls));
    if (!hasReveal) {
      el.classList.add('scroll-reveal');
      const parent = el.parentElement;
      if (parent) {
        const idx = Array.from(parent.children).indexOf(el);
        if (idx >= 0 && idx < 6) {
          el.classList.add('stagger-' + ((idx % 6) + 1));
        }
      }
    }
  });

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
        } else if (entry.boundingClientRect.top > window.innerHeight + 50) {
          // Re-arm slide animation when well below viewport so scrolling down slides in again
          entry.target.classList.remove('in-view');
        }
      });
    }, {
      rootMargin: '0px 0px -30px 0px',
      threshold: 0.06
    });

    allElements.forEach(el => observer.observe(el));

    // Reveal elements already above or in initial viewport smoothly after first paint
    requestAnimationFrame(() => {
      const triggerY = window.innerHeight * 0.98;
      allElements.forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top < triggerY) {
          el.classList.add('in-view');
        }
      });
    });
  } else {
    allElements.forEach(el => el.classList.add('in-view'));
  }
}

function initSlidePresentationNav() {
  // 1. Sleek Top Scroll Progress Bar
  let progressBar = document.getElementById('scroll-progress-bar');
  if (!progressBar) {
    progressBar = document.createElement('div');
    progressBar.id = 'scroll-progress-bar';
    progressBar.className = 'scroll-progress-bar';
    document.body.appendChild(progressBar);
  }

  const slides = Array.from(document.querySelectorAll('[data-slide-title]'));
  let dotButtons = [];

  // 2. Desktop Right-Margin Slide Navigator Dots (only when slide sections exist)
  if (slides.length > 1 && !document.getElementById('slide-dot-rail')) {
    const rail = document.createElement('nav');
    rail.id = 'slide-dot-rail';
    rail.className = 'slide-dot-rail notranslate';
    rail.setAttribute('aria-label', 'Page slides');

    slides.forEach((sec, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'slide-dot-btn' + (idx === 0 ? ' active' : '');
      const title = sec.getAttribute('data-slide-title') || ('Section ' + (idx + 1));
      btn.setAttribute('data-label', title);
      btn.setAttribute('aria-label', 'Jump to ' + title);
      btn.addEventListener('click', () => {
        sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
      rail.appendChild(btn);
      dotButtons.push({ btn, sec });
    });

    document.body.appendChild(rail);
  }

  const navLinks = Array.from(document.querySelectorAll('.nav-links a[data-scroll-target]'));
  const path = window.location.pathname;
  const isHomePage = path === '/' || path === '/index.html' || path === '';

  if (isHomePage && navLinks.length > 0) {
    navLinks.forEach((link) => {
      link.addEventListener('click', (e) => {
        const targetId = link.getAttribute('data-scroll-target');
        const targetEl = targetId ? document.getElementById(targetId) : null;
        if (targetEl) {
          e.preventDefault();
          const openDrawer = document.querySelector('.nav-links.open');
          if (openDrawer) openDrawer.classList.remove('open');
          targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
          history.replaceState(null, '', '#' + targetId);
        }
      });
    });
  }

  function updateSlideProgress() {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop || 0;
    const docHeight = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const pct = Math.min(100, Math.max(0, (scrollTop / docHeight) * 100));
    progressBar.style.width = pct.toFixed(2) + '%';

    if (dotButtons.length > 0) {
      const midY = window.innerHeight * 0.42;
      let activeIdx = 0;
      dotButtons.forEach((item, idx) => {
        const rect = item.sec.getBoundingClientRect();
        if (rect.top <= midY) {
          activeIdx = idx;
        }
      });
      dotButtons.forEach((item, idx) => {
        item.btn.classList.toggle('active', idx === activeIdx);
      });

      if (isHomePage && navLinks.length > 0) {
        const activeSecId = dotButtons[activeIdx] && dotButtons[activeIdx].sec ? dotButtons[activeIdx].sec.id : 'slide-overview';
        navLinks.forEach((link) => {
          const targetId = link.getAttribute('data-scroll-target');
          const matches = targetId === activeSecId || (activeSecId === 'slide-coverage' && targetId === 'slide-hub');
          link.classList.toggle('active', matches);
        });
      }
    }
  }

  let rafPending = false;
  window.addEventListener('scroll', () => {
    if (!rafPending) {
      rafPending = true;
      window.requestAnimationFrame(() => {
        updateSlideProgress();
        rafPending = false;
      });
    }
  }, { passive: true });
  updateSlideProgress();
}

/* ============================================================
   LOCATION PICKER MODAL (Map Pin & GPS Coordinates)
   ============================================================ */
let activeLocationCallback = null;

function initLocationPickerModal() {
  if (document.getElementById('location-picker-modal')) return;

  const modal = document.createElement('div');
  modal.id = 'location-picker-modal';
  modal.className = 'loc-modal-overlay';
  modal.innerHTML = `
    <div class="loc-modal-card">
      <div class="loc-modal-header">
        <h3>
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#E31837" stroke-width="2.3">
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
            <circle cx="12" cy="10" r="3"></circle>
          </svg>
          Pickup Location Pin (GPS)
        </h3>
        <button type="button" class="loc-modal-close" id="loc-modal-close" aria-label="Close">&times;</button>
      </div>

      <div class="loc-modal-body">
        <p style="margin:0;font-size:13px;color:#475569;line-height:1.45;">
          Pin your home or office location so the DK DTDC pickup rider arrives at the exact spot without calling for directions.
        </p>

        <button type="button" class="loc-detect-btn-large" id="btn-gps-detect">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.3">
            <circle cx="12" cy="12" r="10"></circle>
            <polygon points="12 2 15 9 22 12 15 15 12 22 9 15 2 12 9 9 12 2"></polygon>
          </svg>
          <span id="gps-btn-text">Detect My Live GPS Location</span>
        </button>

        <div>
          <div class="loc-chips-title">Or Choose Nearby Landmark</div>
          <div class="loc-chips-row">
            <button type="button" class="loc-chip-btn is-selected" data-lat="12.8872" data-lng="77.6534" data-name="Bren Palms / Kudlu Main Rd">Bren Palms (Kudlu)</button>
            <button type="button" class="loc-chip-btn" data-lat="12.8452" data-lng="77.6602" data-name="Electronic City Phase 1">Electronic City Ph 1</button>
            <button type="button" class="loc-chip-btn" data-lat="12.8798" data-lng="77.6508" data-name="Singasandra Metro Station">Singasandra Metro</button>
            <button type="button" class="loc-chip-btn" data-lat="12.9116" data-lng="77.6389" data-name="HSR Layout Sector 2">HSR Layout Sec 2</button>
            <button type="button" class="loc-chip-btn" data-lat="12.9025" data-lng="77.6610" data-name="Haralur / Reliable Woods">Haralur Road</button>
          </div>
        </div>

        <div class="loc-map-container">
          <iframe id="loc-map-iframe" src="https://www.google.com/maps?q=12.8872,77.6534&z=16&output=embed" title="Selected Pickup Pin Location" loading="lazy"></iframe>
        </div>

        <div class="loc-coords-box">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <strong style="font-size:12px;color:#0F172A;">📍 Selected Coordinates:</strong>
            <span id="loc-coords-val" style="font-family:monospace;font-size:12px;color:#2563EB;font-weight:600;">12.887200, 77.653400</span>
          </div>
          <div>
            <span style="font-size:11.5px;color:#64748B;">Rider Map Link:</span>
            <a id="loc-link-val" href="https://maps.google.com/?q=12.8872,77.6534" target="_blank" rel="noopener noreferrer" class="loc-link">https://maps.google.com/?q=12.8872,77.6534</a>
          </div>
        </div>

        <div>
          <label for="loc-extra-note" style="display:block;font-size:12px;font-weight:600;color:#334155;margin-bottom:4px;">Building / Flat / Gate Instructions (Optional)</label>
          <input type="text" id="loc-extra-note" placeholder="e.g. Flat 302, Bren Palms Tower B or Landmark opposite bakery" style="width:100%;padding:9px 12px;border:1.5px solid #CBD5E1;border-radius:8px;font-size:13.5px;">
        </div>
      </div>

      <div class="loc-modal-footer">
        <button type="button" class="loc-btn-secondary" id="loc-modal-cancel">Cancel</button>
        <button type="button" class="loc-btn-confirm" id="loc-modal-confirm">
          <span id="loc-confirm-text">Send Pickup Pin via WhatsApp →</span>
        </button>
      </div>
    </div>
  `;

  document.body.appendChild(modal);

  let currentLat = 12.8872;
  let currentLng = 77.6534;
  let currentLocationName = "Bren Palms / Kudlu Main Rd";

  function updateMapAndCoords(lat, lng, name) {
    currentLat = Number(lat);
    currentLng = Number(lng);
    currentLocationName = name || `${currentLat.toFixed(4)}, ${currentLng.toFixed(4)}`;

    const iframe = document.getElementById('loc-map-iframe');
    const coordsVal = document.getElementById('loc-coords-val');
    const linkVal = document.getElementById('loc-link-val');

    if (iframe) iframe.src = `https://www.google.com/maps?q=${currentLat},${currentLng}&z=16&output=embed`;
    if (coordsVal) coordsVal.textContent = `${currentLat.toFixed(6)}, ${currentLng.toFixed(6)}`;
    if (linkVal) {
      const gUrl = `https://maps.google.com/?q=${currentLat.toFixed(6)},${currentLng.toFixed(6)}`;
      linkVal.href = gUrl;
      linkVal.textContent = gUrl;
    }
  }

  // Preset chips click
  modal.querySelectorAll('.loc-chip-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      modal.querySelectorAll('.loc-chip-btn').forEach(b => b.classList.remove('is-selected'));
      btn.classList.add('is-selected');
      updateMapAndCoords(btn.dataset.lat, btn.dataset.lng, btn.dataset.name);
    });
  });

  // GPS Auto-detect button
  const gpsBtn = modal.querySelector('#btn-gps-detect');
  const gpsText = modal.querySelector('#gps-btn-text');
  if (gpsBtn) {
    gpsBtn.addEventListener('click', () => {
      if (!navigator.geolocation) {
        alert('Geolocation is not supported by your browser. You can select one of the landmark chips instead.');
        return;
      }
      gpsBtn.disabled = true;
      gpsText.textContent = 'Acquiring GPS Satellite Pin...';

      navigator.geolocation.getCurrentPosition(
        (pos) => {
          gpsBtn.disabled = false;
          gpsText.textContent = '✔ GPS Location Found!';
          setTimeout(() => { gpsText.textContent = 'Detect My Live GPS Location'; }, 3000);
          modal.querySelectorAll('.loc-chip-btn').forEach(b => b.classList.remove('is-selected'));
          updateMapAndCoords(pos.coords.latitude, pos.coords.longitude, 'Live Current Location');
        },
        (err) => {
          gpsBtn.disabled = false;
          gpsText.textContent = 'Detect My Live GPS Location';
          let msg = 'Unable to retrieve your location.';
          if (err.code === 1) msg = 'Location permission was denied. Please allow location access or select a nearby landmark.';
          else if (err.code === 2) msg = 'Location unavailable. Please select a nearby landmark.';
          alert(msg);
        },
        { enableHighAccuracy: true, timeout: 10000, maximumAge: 30000 }
      );
    });
  }

  // Close handlers
  function closeModal() {
    modal.classList.remove('is-open');
    activeLocationCallback = null;
  }

  modal.querySelector('#loc-modal-close').addEventListener('click', closeModal);
  modal.querySelector('#loc-modal-cancel').addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  // Confirm button
  modal.querySelector('#loc-modal-confirm').addEventListener('click', () => {
    const note = (document.getElementById('loc-extra-note')?.value || '').trim();
    const gUrl = `https://maps.google.com/?q=${currentLat.toFixed(6)},${currentLng.toFixed(6)}`;
    const locationData = {
      lat: currentLat.toFixed(6),
      lng: currentLng.toFixed(6),
      name: currentLocationName,
      note: note,
      mapUrl: gUrl
    };

    if (typeof activeLocationCallback === 'function') {
      activeLocationCallback(locationData);
      closeModal();
    } else {
      // Default: Direct WhatsApp message to DK DTDC Kudlu Gate
      let waText = `*DTDC Kudlu Gate — Doorstep Pickup Location* 📍\n` +
        `• *GPS Pin:* ${gUrl}\n` +
        `• *Area:* ${currentLocationName}\n` +
        (note ? `• *Door / Flat Details:* ${note}\n` : '') +
        `Please assign a pickup rider to collect my parcel.`;

      window.open(`https://wa.me/916366118850?text=${encodeURIComponent(waText)}`, '_blank');
      closeModal();
    }
  });
}

/**
 * Opens the location picker modal.
 * @param {Function} [onConfirmCallback] Optional callback function when user selects and confirms a location.
 */
window.openLocationPicker = function(onConfirmCallback) {
  initLocationPickerModal();
  activeLocationCallback = onConfirmCallback || null;

  const modal = document.getElementById('location-picker-modal');
  const confirmText = modal.querySelector('#loc-confirm-text');
  if (confirmText) {
    confirmText.textContent = onConfirmCallback ? '✔ Attach Location to Form Address' : 'Send Pickup Pin via WhatsApp →';
  }
  modal.classList.add('is-open');
};

/* ============================================================
   SECURITY BASICS: reCAPTCHA ANTI-BOT WIDGETS
   ============================================================ */
function initRecaptchaWidgets() {
  document.querySelectorAll('.recaptcha-widget-card').forEach(box => {
    if (box.dataset.initialized) return;
    box.dataset.initialized = 'true';

    const checkInput = box.querySelector('.recaptcha-input');
    const label = box.querySelector('.recaptcha-checkbox-label');

    if (label) {
      label.addEventListener('click', function(e) {
        if (box.classList.contains('is-verified') || box.classList.contains('is-loading')) return;
        e.preventDefault();
        box.classList.remove('is-invalid');
        box.classList.add('is-loading');

        // Human verification simulation (550ms delay)
        setTimeout(() => {
          box.classList.remove('is-loading');
          box.classList.add('is-verified');
          if (checkInput) checkInput.checked = true;
          box.setAttribute('data-verified', 'true');
          box.setAttribute('data-verified-at', Date.now().toString());
        }, 550);
      });
    }
  });
}

/**
 * Validates whether the reCAPTCHA box is checked before form submission.
 * Triggers gentle red shake animation if unchecked.
 */
window.verifyRecaptcha = function(cardOrFormId) {
  let card = null;
  if (cardOrFormId) {
    const target = document.getElementById(cardOrFormId);
    if (target && target.classList.contains('recaptcha-widget-card')) {
      card = target;
    } else if (target) {
      card = target.querySelector('.recaptcha-widget-card');
    }
  }
  if (!card) {
    card = document.querySelector('.recaptcha-widget-card');
  }
  if (!card) return true; // If not present on page, allow submission

  if (card.getAttribute('data-verified') === 'true') {
    card.classList.remove('is-invalid');
    return true;
  }

  // Trigger invalid animation
  card.classList.remove('is-invalid');
  void card.offsetWidth; // Force CSS reflow
  card.classList.add('is-invalid');
  return false;
};

/**
 * Ambient Diwali Golden Sparkles Atmosphere
 * Floating warm diya light motes, sparkles, and festival embers.
 */
function initDiwaliAtmosphere() {
  if (!isDiwaliThemeActive()) return;
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return;
  }
  if (document.getElementById('diwali-ambient-canvas')) return;

  const canvas = document.createElement('canvas');
  canvas.id = 'diwali-ambient-canvas';
  canvas.setAttribute('aria-hidden', 'true');
  canvas.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;pointer-events:none;z-index:9990;';
  document.body.appendChild(canvas);

  const ctx = canvas.getContext('2d');
  let width = 0, height = 0;
  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize, { passive: true });

  const count = Math.min(36, Math.max(16, Math.floor(window.innerWidth / 36)));
  const particles = [];
  const COLORS = ['#FFD700', '#F59E0B', '#FBBF24', '#F43F5E', '#FFFFFF', '#FFA500', '#FEF08A'];

  for (let i = 0; i < count; i++) {
    particles.push({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 2.2 + 0.8,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      vx: (Math.random() - 0.5) * 0.45,
      vy: -(Math.random() * 0.55 + 0.25),
      alpha: Math.random() * 0.7 + 0.2,
      dAlpha: (Math.random() * 0.015 + 0.005) * (Math.random() < 0.5 ? 1 : -1),
      sparklePhase: Math.random() * Math.PI * 2
    });
  }

  let animId = null;
  let isPageVisible = !document.hidden;

  document.addEventListener('visibilitychange', () => {
    isPageVisible = !document.hidden;
    if (isPageVisible && !animId) loop();
  });

  function loop() {
    if (!isPageVisible) { animId = null; return; }
    ctx.clearRect(0, 0, width, height);
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.sparklePhase += 0.04;
      p.alpha += p.dAlpha;
      if (p.alpha <= 0.15 || p.alpha >= 0.85) p.dAlpha = -p.dAlpha;

      if (p.y < -10) {
        p.y = height + 10;
        p.x = Math.random() * width;
      }
      if (p.x < -10) p.x = width + 10;
      if (p.x > width + 10) p.x = -10;

      const currentAlpha = Math.max(0.1, Math.min(0.85, p.alpha * (0.8 + 0.2 * Math.sin(p.sparklePhase))));
      ctx.save();
      ctx.globalAlpha = currentAlpha;
      ctx.fillStyle = p.color;
      ctx.shadowColor = '#F59E0B';
      ctx.shadowBlur = 6;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    animId = requestAnimationFrame(loop);
  }
  loop();
}

// Global bootstrap
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  renderChrome();
  if (isDiwaliThemeActive()) {
    initDiwaliAtmosphere();
  }
  initRecaptchaWidgets();
  initLocationPickerModal();
  initWholeSiteTranslator();
  initLanguageObserver();

  const initLang = getCurrentLang();
  if (initLang && initLang !== 'en') {
    setGoogleTransCookie(initLang);
  }
  applyLanguage(initLang, false);

  // Global delegation for lang switcher, theme toggle, and PWA install
  document.addEventListener('click', (e) => {
    const langBtn = e.target.closest('.lang-btn');
    if (langBtn && langBtn.dataset.lang) {
      applyLanguage(langBtn.dataset.lang, true);
      return;
    }
    const themeBtn = e.target.closest('#theme-toggle');
    if (themeBtn) {
      toggleTheme();
      return;
    }
    const pwaBtn = e.target.closest('#pwa-install-btn');
    if (pwaBtn && deferredPrompt) {
      deferredPrompt.prompt();
      deferredPrompt.userChoice.then((choiceResult) => {
        if (choiceResult.outcome === 'accepted') {
          pwaBtn.style.display = 'none';
        }
        deferredPrompt = null;
      });
    }
  });
}, { once: true });

