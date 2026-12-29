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
    navigator.serviceWorker.register('/sw.js?v=88').then((reg) => {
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
            <a href="/">Home</a>
            <a href="/b2b.html">B2B</a>
            <a href="/relocation.html">Relocation</a>
            <a href="/international.html">International</a>
            <a href="https://www.dtdc.com/track-your-shipment/" target="_blank" rel="noopener noreferrer">Track</a>
            <a href="/reviews.html">Reviews</a>
            <a href="/contact.html">Contact</a>
            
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
    panel.innerHTML = '<div style="background:#e31837;color:#fff;padding:12px 14px;font-weight:600;display:flex;justify-content:space-between;align-items:center;"><span>DK Enterprise Assistant</span><button type="button" id="ai-close" aria-label="Close" style="background:none;border:0;color:#fff;font-size:20px;cursor:pointer;">&times;</button></div>'
      + '<div id="ai-msgs" style="flex:1;overflow-y:auto;padding:12px;display:flex;flex-direction:column;gap:8px;background:#f8fafc;"></div>'
      + '<div class="ai-quick-chips">'
      + '<button type="button" class="ai-chip" data-q="What are your courier rates and pricing?">💰 Rates</button>'
      + '<button type="button" class="ai-chip" data-q="What are your store hours and opening timings?">🕒 Timings</button>'
      + '<button type="button" class="ai-chip" data-q="How can I book a doorstep parcel pickup?">📦 Pickup</button>'
      + '<button type="button" class="ai-chip" data-q="Tell me about international courier and medicine delivery abroad">🌍 International</button>'
      + '<button type="button" class="ai-chip" data-q="Where is your branch located and how do I reach?">📍 Location</button>'
      + '<button type="button" class="ai-chip" data-q="Tell me about B2B corporate monthly billing">🏢 B2B Account</button>'
      + '<button type="button" class="ai-chip" data-q="What are your student luggage relocation rates?">🎒 Luggage</button>'
      + '</div>'
      + '<div style="display:flex;gap:6px;padding:10px;border-top:1px solid #e2e8f0;background:#fff;"><input id="ai-input" type="text" maxlength="1000" placeholder="Ask about booking, rates..." style="flex:1;padding:9px 10px;border:1.5px solid #cbd5e1;border-radius:8px;font-size:14px;"><button type="button" id="ai-send" style="background:#e31837;color:#fff;border:0;border-radius:8px;padding:0 14px;cursor:pointer;font-weight:600;">Send</button></div>';
    
    document.body.appendChild(panel);
    document.body.appendChild(btn);
    document.body.appendChild(cloud);
    if (typeof initPbrRobot3D === 'function') {
      initPbrRobot3D(btn);
    }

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
        (who === 'user' ? 'align-self:flex-end;background:#d71920;color:#fff;' : 'align-self:flex-start;background:#fff;color:#222;border:1px solid #e5e5e5;');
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

/* ============================================================
   PBR TEXTURED & DETAILED-GEOMETRY 3D COMPANION ROBOT (WebGL)
   ============================================================ */

/**
 * Generates procedural PBR bump and roughness CanvasTextures for ceramic alloy,
 * brushed navy titanium, carbon micro-weave, and soft contact shadow.
 */
function createPbrRobotTextures(THREE) {
  function makeCanvas(size, drawFn, repeat) {
    const c = document.createElement('canvas');
    c.width = size;
    c.height = size;
    const ctx = c.getContext('2d');
    drawFn(ctx, size);
    const tex = new THREE.CanvasTexture(c);
    if (repeat > 1) {
      tex.wrapS = THREE.RepeatWrapping;
      tex.wrapT = THREE.RepeatWrapping;
      tex.repeat.set(repeat, repeat);
    }
    return tex;
  }

  // Pearl ceramic alloy bump + micro-seams + hex rivets
  const armorBump = makeCanvas(256, (ctx, s) => {
    ctx.fillStyle = '#c8c8c8';
    ctx.fillRect(0, 0, s, s);
    for (let y = 0; y < s; y += 2) {
      const v = 190 + Math.floor((Math.sin(y * 0.7) + 1) * 14);
      ctx.fillStyle = `rgb(${v},${v},${v})`;
      ctx.fillRect(0, y, s, 1);
    }
    // Panel seam lines
    ctx.strokeStyle = '#3a3a3a';
    ctx.lineWidth = 2;
    [64, 128, 192].forEach((pos) => {
      ctx.beginPath();
      ctx.moveTo(0, pos);
      ctx.lineTo(s, pos);
      ctx.stroke();
    });
    ctx.beginPath();
    ctx.moveTo(128, 0);
    ctx.lineTo(128, s);
    ctx.stroke();
    // Subtle corner rivets along panel seams
    ctx.fillStyle = '#555555';
    [24, 104, 152, 232].forEach((rx) => {
      [56, 72, 120, 136, 184, 200].forEach((ry) => {
        ctx.beginPath();
        ctx.arc(rx, ry, 2.2, 0, Math.PI * 2);
        ctx.fill();
      });
    });
  }, 1);

  const armorRough = makeCanvas(256, (ctx, s) => {
    ctx.fillStyle = '#323232';
    ctx.fillRect(0, 0, s, s);
    for (let i = 0; i < 600; i++) {
      const x = (i * 53) % s;
      const y = (i * 97) % s;
      ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.08)';
      ctx.fillRect(x, y, 16, 1);
    }
    ctx.strokeStyle = '#b0b0b0';
    ctx.lineWidth = 2.5;
    [64, 128, 192].forEach((pos) => {
      ctx.beginPath();
      ctx.moveTo(0, pos);
      ctx.lineTo(s, pos);
      ctx.stroke();
    });
  }, 1);

  // Brushed anodized titanium streaks
  const titaniumBump = makeCanvas(256, (ctx, s) => {
    ctx.fillStyle = '#909090';
    ctx.fillRect(0, 0, s, s);
    for (let i = 0; i < 900; i++) {
      const y = (i * 29) % s;
      const shade = 110 + (i % 70);
      ctx.fillStyle = `rgb(${shade},${shade},${shade})`;
      ctx.fillRect(0, y, s, 1);
    }
    ctx.strokeStyle = '#2d2d2d';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(8, 8, s - 16, s - 16);
  }, 2);

  // Carbon-fiber diagonal 2x2 weave
  const carbonBump = makeCanvas(64, (ctx, s) => {
    ctx.fillStyle = '#2a2a2a';
    ctx.fillRect(0, 0, s, s);
    for (let y = 0; y < s; y += 8) {
      for (let x = 0; x < s; x += 8) {
        const alt = ((x + y) / 8) % 2 === 0;
        ctx.fillStyle = alt ? '#888888' : '#4a4a4a';
        ctx.fillRect(x, y, 7, 3);
        ctx.fillStyle = alt ? '#4a4a4a' : '#888888';
        ctx.fillRect(x, y + 4, 3, 4);
      }
    }
  }, 6);

  // Soft hover contact shadow
  const shadowTex = makeCanvas(128, (ctx, s) => {
    const g = ctx.createRadialGradient(s / 2, s / 2, 4, s / 2, s / 2, s / 2);
    g.addColorStop(0, 'rgba(8, 22, 46, 0.55)');
    g.addColorStop(0.55, 'rgba(8, 22, 46, 0.22)');
    g.addColorStop(1, 'rgba(8, 22, 46, 0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, s, s);
  }, 1);

  return { armorBump, armorRough, titaniumBump, carbonBump, shadowTex };
}

/**
 * Generates an offline HDR-like studio reflection environment map via PMREMGenerator.
 */
function createPbrStudioEnv(THREE, renderer) {
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0x0c192c);

  const panels = [
    { pos: [0, 8, 2], rot: [Math.PI / 2, 0, 0], size: [12, 12], color: 0xffffff },
    { pos: [-7, 3, 5], rot: [0, Math.PI / 3, 0], size: [8, 10], color: 0xbae6fd },
    { pos: [7, 2, 4], rot: [0, -Math.PI / 3, 0], size: [8, 10], color: 0xffe4e6 },
    { pos: [0, 2, -8], rot: [0, 0, 0], size: [14, 10], color: 0x38bdf8 },
    { pos: [0, -7, 0], rot: [-Math.PI / 2, 0, 0], size: [14, 14], color: 0x1e3a8a }
  ];
  panels.forEach((p) => {
    const m = new THREE.Mesh(
      new THREE.PlaneGeometry(p.size[0], p.size[1]),
      new THREE.MeshBasicMaterial({ color: p.color, side: THREE.DoubleSide })
    );
    m.position.set(p.pos[0], p.pos[1], p.pos[2]);
    m.rotation.set(p.rot[0], p.rot[1], p.rot[2]);
    envScene.add(m);
  });

  const envRT = pmrem.fromScene(envScene, 0.04);
  pmrem.dispose();
  return envRT.texture;
}

/**
 * Builds the detailed multi-part articulated 3D PBR robot hierarchy.
 */
function buildDetailedRobotRig(THREE, textures) {
  const mats = {
    pearlArmor: new THREE.MeshPhysicalMaterial({
      color: 0xf8fafc,
      metalness: 0.28,
      roughness: 0.24,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
      bumpMap: textures.armorBump,
      bumpScale: 0.014,
      roughnessMap: textures.armorRough,
      envMapIntensity: 1.35
    }),
    navyTitanium: new THREE.MeshPhysicalMaterial({
      color: 0x0c2340,
      metalness: 0.84,
      roughness: 0.26,
      clearcoat: 0.65,
      clearcoatRoughness: 0.14,
      bumpMap: textures.titaniumBump,
      bumpScale: 0.012,
      envMapIntensity: 1.45
    }),
    crimsonMetal: new THREE.MeshPhysicalMaterial({
      color: 0xe31837,
      metalness: 0.68,
      roughness: 0.18,
      clearcoat: 1.0,
      clearcoatRoughness: 0.06,
      envMapIntensity: 1.5
    }),
    chromeServo: new THREE.MeshStandardMaterial({
      color: 0xdbe4f0,
      metalness: 0.94,
      roughness: 0.16,
      bumpMap: textures.titaniumBump,
      bumpScale: 0.008,
      envMapIntensity: 1.6
    }),
    carbonWeave: new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      metalness: 0.45,
      roughness: 0.42,
      bumpMap: textures.carbonBump,
      bumpScale: 0.016,
      envMapIntensity: 0.9
    }),
    obsidianGlass: new THREE.MeshPhysicalMaterial({
      color: 0x050b16,
      metalness: 0.15,
      roughness: 0.04,
      clearcoat: 1.0,
      clearcoatRoughness: 0.02,
      reflectivity: 1.0,
      envMapIntensity: 1.8
    }),
    cyanGlow: new THREE.MeshStandardMaterial({
      color: 0x7dd3fc,
      emissive: 0x38bdf8,
      emissiveIntensity: 2.2,
      roughness: 0.15,
      metalness: 0.1
    }),
    coreWhiteGlow: new THREE.MeshStandardMaterial({
      color: 0xffffff,
      emissive: 0xbae6fd,
      emissiveIntensity: 1.8,
      roughness: 0.1
    })
  };

  const rootGroup = new THREE.Group();
  const hoverGroup = new THREE.Group();
  rootGroup.add(hoverGroup);

  // Soft floor contact shadow
  const shadowMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(1.42, 0.46),
    new THREE.MeshBasicMaterial({ map: textures.shadowTex, transparent: true, depthWrite: false })
  );
  shadowMesh.rotation.x = -Math.PI / 2;
  shadowMesh.position.set(0, -1.52, 0);
  rootGroup.add(shadowMesh);

  // ---- TORSO ASSEMBLY ----
  const torsoGroup = new THREE.Group();
  torsoGroup.position.set(0, -0.35, 0);
  hoverGroup.add(torsoGroup);

  // Aerodynamic lathe chassis (flared chest -> tapered waist -> turbine pod base)
  const lathePts = [
    new THREE.Vector2(0.01, -0.82),
    new THREE.Vector2(0.24, -0.78),
    new THREE.Vector2(0.36, -0.58),
    new THREE.Vector2(0.34, -0.25),
    new THREE.Vector2(0.49, 0.08),
    new THREE.Vector2(0.55, 0.34),
    new THREE.Vector2(0.48, 0.50),
    new THREE.Vector2(0.24, 0.54),
    new THREE.Vector2(0.01, 0.55)
  ];
  const torsoMesh = new THREE.Mesh(new THREE.LatheGeometry(lathePts, 36), mats.pearlArmor);
  torsoMesh.scale.set(1.06, 1.0, 0.84);
  torsoGroup.add(torsoMesh);

  // Navy anodized shoulder yoke & collar
  const yoke = new THREE.Mesh(new THREE.TorusGeometry(0.31, 0.075, 16, 36), mats.navyTitanium);
  yoke.rotation.x = Math.PI / 2.2;
  yoke.position.set(0, 0.47, 0.02);
  yoke.scale.set(1.18, 0.88, 1.0);
  torsoGroup.add(yoke);

  // Crimson chest belt & armor trim rings
  const waistTrim = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.026, 12, 36), mats.crimsonMetal);
  waistTrim.rotation.x = Math.PI / 2;
  waistTrim.position.set(0, -0.30, 0);
  waistTrim.scale.set(1.05, 0.84, 1.0);
  torsoGroup.add(waistTrim);

  // Flank cooling louver ribs (3 per side)
  [-1, 1].forEach((side) => {
    for (let i = 0; i < 3; i++) {
      const vent = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.028, 0.06), mats.carbonWeave);
      vent.position.set(side * 0.44, 0.08 - i * 0.075, 0.14);
      vent.rotation.y = side * 0.58;
      vent.rotation.z = side * -0.14;
      torsoGroup.add(vent);
    }
  });

  // Recessed DTDC Delta Chest Core
  const chestCoreGroup = new THREE.Group();
  chestCoreGroup.position.set(0, 0.14, 0.43);
  chestCoreGroup.rotation.x = -0.14;
  torsoGroup.add(chestCoreGroup);

  const deltaSocket = new THREE.Mesh(new THREE.CylinderGeometry(0.21, 0.24, 0.07, 3), mats.carbonWeave);
  deltaSocket.rotation.x = Math.PI / 2;
  deltaSocket.rotation.y = Math.PI;
  chestCoreGroup.add(deltaSocket);

  const coreHalo = new THREE.Mesh(new THREE.TorusGeometry(0.155, 0.018, 12, 24), mats.cyanGlow);
  coreHalo.position.z = 0.022;
  chestCoreGroup.add(coreHalo);

  const deltaPrism = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.06, 3), mats.crimsonMetal);
  deltaPrism.rotation.x = Math.PI / 2;
  deltaPrism.rotation.y = Math.PI;
  deltaPrism.position.z = 0.038;
  chestCoreGroup.add(deltaPrism);

  // Bottom Hover Turbine Ring + Spinning Rotor Blades
  const thrusterHousing = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.18, 0.12, 24), mats.navyTitanium);
  thrusterHousing.position.set(0, -0.82, 0);
  torsoGroup.add(thrusterHousing);

  const plasmaRing = new THREE.Mesh(new THREE.TorusGeometry(0.20, 0.026, 12, 32), mats.cyanGlow);
  plasmaRing.rotation.x = Math.PI / 2;
  plasmaRing.position.set(0, -0.87, 0);
  torsoGroup.add(plasmaRing);

  const turbineRotor = new THREE.Group();
  turbineRotor.position.set(0, -0.86, 0);
  for (let b = 0; b < 4; b++) {
    const blade = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.015, 0.045), mats.chromeServo);
    blade.rotation.y = (b * Math.PI) / 4;
    turbineRotor.add(blade);
  }
  torsoGroup.add(turbineRotor);

  // ---- HYDRAULIC NECK COLUMN ----
  const neckGroup = new THREE.Group();
  neckGroup.position.set(0, 0.22, 0);
  hoverGroup.add(neckGroup);

  const mainNeck = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.16, 0.22, 20), mats.carbonWeave);
  neckGroup.add(mainNeck);

  [-0.12, 0.12].forEach((px) => {
    const piston = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.20, 12), mats.chromeServo);
    piston.position.set(px, 0, -0.02);
    neckGroup.add(piston);
  });

  // ---- DETAILED ARTICULATED HEAD ASSEMBLY ----
  const headGroup = new THREE.Group();
  headGroup.position.set(0, 0.68, 0);
  hoverGroup.add(headGroup);

  // Main contoured pearl helmet shell
  const helmet = new THREE.Mesh(new THREE.SphereGeometry(0.50, 36, 28), mats.pearlArmor);
  helmet.scale.set(1.12, 0.94, 0.96);
  headGroup.add(helmet);

  // Top brushed navy anodized armor crest + central pearl spine
  const topCrest = new THREE.Mesh(new THREE.SphereGeometry(0.515, 32, 20, 0, Math.PI * 2, 0, Math.PI * 0.36), mats.navyTitanium);
  topCrest.scale.set(1.06, 0.96, 0.94);
  topCrest.position.set(0, 0.02, -0.02);
  headGroup.add(topCrest);

  const dorsalFin = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.14, 0.56), mats.pearlArmor);
  dorsalFin.position.set(0, 0.44, -0.04);
  headGroup.add(dorsalFin);

  // Armored carbon visor bezel
  const visorBezel = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.038, 16, 36), mats.carbonWeave);
  visorBezel.position.set(0, -0.01, 0.31);
  visorBezel.scale.set(1.18, 0.74, 0.65);
  headGroup.add(visorBezel);

  // Glossy curved obsidian visor glass
  const visorGlass = new THREE.Mesh(new THREE.SphereGeometry(0.41, 32, 24), mats.obsidianGlass);
  visorGlass.scale.set(1.05, 0.66, 0.56);
  visorGlass.position.set(0, -0.01, 0.25);
  headGroup.add(visorGlass);

  // Glowing multi-layer optics inside visor (Eyes + Iris Halo + Friendly Smile)
  const leftEye = new THREE.Group();
  leftEye.position.set(-0.16, 0.02, 0.46);
  leftEye.rotation.y = -0.22;
  headGroup.add(leftEye);

  const rightEye = new THREE.Group();
  rightEye.position.set(0.16, 0.02, 0.46);
  rightEye.rotation.y = 0.22;
  headGroup.add(rightEye);

  [leftEye, rightEye].forEach((eyeGrp) => {
    const irisHalo = new THREE.Mesh(new THREE.TorusGeometry(0.068, 0.016, 12, 24), mats.cyanGlow);
    eyeGrp.add(irisHalo);
    const pupilCore = new THREE.Mesh(new THREE.SphereGeometry(0.044, 16, 14), mats.coreWhiteGlow);
    pupilCore.scale.set(1, 1.15, 0.45);
    eyeGrp.add(pupilCore);
  });

  // Subtle curved friendly cyber-smile arc
  const smileArc = new THREE.Mesh(new THREE.TorusGeometry(0.09, 0.012, 10, 20, Math.PI * 0.75), mats.cyanGlow);
  smileArc.position.set(0, -0.095, 0.455);
  smileArc.rotation.z = Math.PI * 1.125;
  headGroup.add(smileArc);

  // Chin micro-vent slats
  for (let c = -1; c <= 1; c++) {
    const chinSlat = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.015, 0.04), mats.navyTitanium);
    chinSlat.position.set(0, -0.34 + c * 0.028, 0.40);
    headGroup.add(chinSlat);
  }

  // Bilateral Comms Ear Pods + Whip Antennas + Crimson Spheres
  [-1, 1].forEach((side) => {
    const earCup = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.12, 24), mats.navyTitanium);
    earCup.rotation.z = Math.PI / 2;
    earCup.position.set(side * 0.56, 0.0, 0);
    headGroup.add(earCup);

    const earTrim = new THREE.Mesh(new THREE.TorusGeometry(0.135, 0.018, 12, 24), mats.crimsonMetal);
    earTrim.rotation.y = Math.PI / 2;
    earTrim.position.set(side * 0.62, 0.0, 0);
    headGroup.add(earTrim);

    const antGroup = new THREE.Group();
    antGroup.position.set(side * 0.56, 0.14, -0.02);
    antGroup.rotation.z = side * -0.26;
    headGroup.add(antGroup);

    const antBase = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.048, 0.06, 12), mats.chromeServo);
    antBase.position.y = 0.02;
    antGroup.add(antBase);

    const antMast = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.024, 0.28, 10), mats.chromeServo);
    antMast.position.y = 0.18;
    antGroup.add(antMast);

    const antOrb = new THREE.Mesh(new THREE.SphereGeometry(0.062, 18, 14), mats.crimsonMetal);
    antOrb.position.y = 0.34;
    antGroup.add(antOrb);
  });

  // ---- ARTICULATED MULTI-JOINT ARMS & HANDS ----
  function buildArm(side) {
    const armRoot = new THREE.Group();
    armRoot.position.set(side * 0.61, 0.02, 0.02);
    hoverGroup.add(armRoot);

    // Shoulder actuator ball + curved titanium pauldron
    const shoulderJoint = new THREE.Mesh(new THREE.SphereGeometry(0.13, 20, 16), mats.crimsonMetal);
    armRoot.add(shoulderJoint);

    const pauldron = new THREE.Mesh(
      new THREE.SphereGeometry(0.185, 22, 14, 0, Math.PI * 2, 0, Math.PI * 0.52),
      mats.navyTitanium
    );
    pauldron.position.set(side * 0.04, 0.03, 0);
    pauldron.rotation.z = side * -0.45;
    armRoot.add(pauldron);

    // Upper arm shell
    const upperArm = new THREE.Mesh(new THREE.CylinderGeometry(0.082, 0.072, 0.30, 18), mats.pearlArmor);
    upperArm.position.set(side * 0.04, -0.21, 0);
    upperArm.rotation.z = side * 0.12;
    armRoot.add(upperArm);

    // Chrome elbow servo pivot
    const elbowGroup = new THREE.Group();
    elbowGroup.position.set(side * 0.06, -0.37, 0.02);
    armRoot.add(elbowGroup);

    const elbowBall = new THREE.Mesh(new THREE.SphereGeometry(0.082, 16, 14), mats.chromeServo);
    elbowGroup.add(elbowBall);

    // Forearm gauntlet + crimson cuff
    const forearm = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.068, 0.28, 18), mats.pearlArmor);
    forearm.position.set(0, -0.16, 0.04);
    forearm.rotation.x = -0.22;
    elbowGroup.add(forearm);

    const wristCuff = new THREE.Mesh(new THREE.TorusGeometry(0.072, 0.014, 10, 20), mats.crimsonMetal);
    wristCuff.rotation.x = Math.PI / 2 - 0.22;
    wristCuff.position.set(0, -0.28, 0.065);
    elbowGroup.add(wristCuff);

    // Articulated Hand (Palm + Angled Thumb + 4 Multi-Finger Cylinders)
    const handGroup = new THREE.Group();
    handGroup.position.set(0, -0.34, 0.08);
    handGroup.rotation.x = -0.22;
    elbowGroup.add(handGroup);

    const palm = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.10, 0.055), mats.navyTitanium);
    handGroup.add(palm);

    const thumb = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.017, 0.08, 8), mats.pearlArmor);
    thumb.position.set(-side * 0.065, -0.01, 0.02);
    thumb.rotation.z = side * -0.65;
    handGroup.add(thumb);

    for (let f = 0; f < 4; f++) {
      const fx = -0.036 + f * 0.024;
      const finger = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.013, 0.075, 8), mats.pearlArmor);
      finger.position.set(fx, -0.08, 0.005);
      finger.rotation.x = 0.25;
      handGroup.add(finger);
    }

    return { armRoot, elbowGroup };
  }

  const leftArm = buildArm(-1);
  const rightArm = buildArm(1);

  return {
    rootGroup,
    hoverGroup,
    torsoGroup,
    headGroup,
    leftEye,
    rightEye,
    leftArm,
    rightArm,
    coreHalo,
    plasmaRing,
    turbineRotor,
    shadowMesh
  };
}

/**
 * Creates a glossy wet-surface planar reflection floor disc with animated raindrop ripples.
 */
function createPlanarReflectiveFloor(THREE, floorY) {
  const geo = new THREE.CircleGeometry(1.56, 48);
  const mat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: {
      uPlanarMap: { value: null },
      uTextureMatrix: { value: new THREE.Matrix4() },
      uTime: { value: 0 }
    },
    vertexShader: `
      uniform mat4 uTextureMatrix;
      varying vec4 vReflectUv;
      varying vec2 vUv;
      void main() {
        vUv = uv;
        vec4 worldPos = modelMatrix * vec4(position, 1.0);
        vReflectUv = uTextureMatrix * worldPos;
        gl_Position = projectionMatrix * viewMatrix * worldPos;
      }
    `,
    fragmentShader: `
      uniform sampler2D uPlanarMap;
      uniform float uTime;
      varying vec4 vReflectUv;
      varying vec2 vUv;
      void main() {
        vec2 centered = vUv * 2.0 - 1.0;
        float r = length(centered);
        if (r > 1.0) discard;

        // Animated dual-frequency concentric raindrop ripple perturbation
        float rippleA = sin(r * 34.0 - uTime * 5.2) * smoothstep(0.95, 0.1, r);
        float rippleB = cos(length(centered - vec2(0.32, -0.22)) * 42.0 - uTime * 6.4) * smoothstep(0.65, 0.0, length(centered - vec2(0.32, -0.22)));
        float rippleC = sin(length(centered - vec2(-0.36, 0.24)) * 38.0 - uTime * 5.8 + 1.4) * smoothstep(0.6, 0.0, length(centered - vec2(-0.36, 0.24)));
        vec2 distort = vec2(rippleA * 0.011 + rippleB * 0.009, rippleA * 0.008 + rippleC * 0.01);

        vec2 projUv = vReflectUv.xy / max(vReflectUv.w, 0.0001);
        vec4 refl = texture2D(uPlanarMap, clamp(projUv + distort, 0.002, 0.998));

        // Wet obsidian puddle tint + Fresnel gloss + thruster cyan pool reflection
        float edgeFade = smoothstep(1.0, 0.24, r);
        float centerGlow = smoothstep(0.68, 0.0, r);
        vec3 wetBase = vec3(0.03, 0.09, 0.19) + vec3(0.04, 0.26, 0.42) * centerGlow * 0.55;
        vec3 rippleSheen = vec3(0.22, 0.56, 0.85) * max(0.0, rippleA + rippleB * 0.7) * 0.22 * edgeFade;

        vec3 reflectedRgb = refl.rgb * (0.72 + 0.28 * centerGlow);
        vec3 finalRgb = mix(wetBase, reflectedRgb, clamp(refl.a * 0.78, 0.0, 0.78)) + rippleSheen;
        float finalAlpha = clamp((0.36 * edgeFade + refl.a * 0.52 * edgeFade), 0.0, 0.88);
        gl_FragColor = vec4(finalRgb, finalAlpha);
      }
    `
  });

  const mesh = new THREE.Mesh(geo, mat);
  mesh.rotation.x = -Math.PI / 2;
  mesh.position.set(0, floorY, 0);
  return { mesh, mat };
}

/**
 * Creates 3D wind-slanted atmospheric rain streaks and expanding puddle splash rings.
 */
function createRainAndSplashSystem(THREE, floorY) {
  const DROP_COUNT = 72;
  const positions = new Float32Array(DROP_COUNT * 6);
  const meta = [];

  for (let i = 0; i < DROP_COUNT; i++) {
    const x = (Math.random() - 0.5) * 3.1;
    const y = -1.35 + Math.random() * 3.1;
    const z = -0.8 + Math.random() * 2.1;
    const speed = 3.4 + Math.random() * 1.9;
    const len = 0.24 + Math.random() * 0.16;
    meta.push({ x, y, z, speed, len });
  }

  const lineGeo = new THREE.BufferGeometry();
  lineGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const lineMat = new THREE.LineBasicMaterial({
    color: 0xbae6fd,
    transparent: true,
    opacity: 0.42
  });
  const lines = new THREE.LineSegments(lineGeo, lineMat);

  // Expanding concentric splash rings on the wet floor
  const splashes = [];
  const splashGroup = new THREE.Group();
  for (let s = 0; s < 6; s++) {
    const rMat = new THREE.MeshBasicMaterial({
      color: 0x7dd3fc,
      transparent: true,
      opacity: 0.0,
      side: THREE.DoubleSide,
      depthWrite: false
    });
    const rMesh = new THREE.Mesh(new THREE.RingGeometry(0.06, 0.088, 24), rMat);
    rMesh.rotation.x = -Math.PI / 2;
    rMesh.position.set((Math.random() - 0.5) * 1.8, floorY + 0.015, (Math.random() - 0.5) * 1.5);
    splashGroup.add(rMesh);
    splashes.push({ mesh: rMesh, mat: rMat, phase: s / 6 });
  }

  const group = new THREE.Group();
  group.add(lines);
  group.add(splashGroup);

  function update(dt) {
    const posAttr = lineGeo.getAttribute('position');
    const arr = posAttr.array;
    const windSlope = -0.14;
    for (let i = 0; i < DROP_COUNT; i++) {
      const d = meta[i];
      d.y -= d.speed * dt;
      d.x += windSlope * d.speed * dt;
      if (d.y < floorY) {
        d.y = 1.75 + Math.random() * 0.45;
        d.x = (Math.random() - 0.5) * 3.1 + 0.25;
        d.z = -0.8 + Math.random() * 2.1;
      }
      const idx = i * 6;
      arr[idx] = d.x;
      arr[idx + 1] = d.y;
      arr[idx + 2] = d.z;
      arr[idx + 3] = d.x - windSlope * d.len;
      arr[idx + 4] = d.y + d.len;
      arr[idx + 5] = d.z;
    }
    posAttr.needsUpdate = true;

    for (let s = 0; s < splashes.length; s++) {
      const sp = splashes[s];
      sp.phase += dt * 1.35;
      if (sp.phase >= 1.0) {
        sp.phase -= 1.0;
        sp.mesh.position.set((Math.random() - 0.5) * 1.9, floorY + 0.015, (Math.random() - 0.5) * 1.5);
      }
      const sc = 0.55 + sp.phase * 2.6;
      sp.mesh.scale.set(sc, sc, 1);
      sp.mat.opacity = (1.0 - sp.phase) * 0.36;
    }
  }

  update(0.016);
  return { group, update };
}

/**
 * Self-contained WebGL multi-pass Emissive Bloom + ACES Filmic Color Grading composer.
 */
function createPbrPostPipeline(THREE, renderer, width, height) {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const rw = Math.max(Math.floor(width * dpr), 64);
  const rh = Math.max(Math.floor(height * dpr), 64);
  const bw = Math.max(Math.floor(rw * 0.5), 32);
  const bh = Math.max(Math.floor(rh * 0.5), 32);

  function makeRT(tw, th) {
    return new THREE.WebGLRenderTarget(tw, th, {
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
      format: THREE.RGBAFormat,
      type: THREE.UnsignedByteType,
      depthBuffer: true,
      stencilBuffer: false
    });
  }

  const sceneRT = makeRT(rw, rh);
  const bloomA = makeRT(bw, bh);
  const bloomB = makeRT(bw, bh);

  const postScene = new THREE.Scene();
  const postCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const quadGeo = new THREE.PlaneGeometry(2, 2);

  const extractMat = new THREE.ShaderMaterial({
    uniforms: {
      tScene: { value: sceneRT.texture },
      uThreshold: { value: 0.66 }
    },
    vertexShader: `
      varying vec2 vUv;
      void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
    `,
    fragmentShader: `
      uniform sampler2D tScene;
      uniform float uThreshold;
      varying vec2 vUv;
      void main() {
        vec4 tex = texture2D(tScene, vUv);
        vec3 col = tex.a > 0.004 ? tex.rgb / tex.a : vec3(0.0);
        float bright = max(col.r, max(col.g, col.b));
        float soft = smoothstep(uThreshold, uThreshold + 0.34, bright);
        gl_FragColor = vec4(col * soft * tex.a, 1.0);
      }
    `
  });

  const blurMat = new THREE.ShaderMaterial({
    uniforms: {
      tDiffuse: { value: null },
      uDirection: { value: new THREE.Vector2(1.0 / bw, 0.0) }
    },
    vertexShader: `
      varying vec2 vUv;
      void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
    `,
    fragmentShader: `
      uniform sampler2D tDiffuse;
      uniform vec2 uDirection;
      varying vec2 vUv;
      void main() {
        vec3 sum = texture2D(tDiffuse, vUv).rgb * 0.227027;
        sum += texture2D(tDiffuse, vUv + uDirection * 1.3846).rgb * 0.316216;
        sum += texture2D(tDiffuse, vUv - uDirection * 1.3846).rgb * 0.316216;
        sum += texture2D(tDiffuse, vUv + uDirection * 3.2308).rgb * 0.070270;
        sum += texture2D(tDiffuse, vUv - uDirection * 3.2308).rgb * 0.070270;
        gl_FragColor = vec4(sum, 1.0);
      }
    `
  });

  const compositeMat = new THREE.ShaderMaterial({
    transparent: true,
    depthTest: false,
    depthWrite: false,
    uniforms: {
      tScene: { value: sceneRT.texture },
      tBloom: { value: bloomA.texture },
      uBloomStrength: { value: 1.28 }
    },
    vertexShader: `
      varying vec2 vUv;
      void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
    `,
    fragmentShader: `
      uniform sampler2D tScene;
      uniform sampler2D tBloom;
      uniform float uBloomStrength;
      varying vec2 vUv;

      vec3 acesFilm(vec3 x) {
        return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0);
      }

      void main() {
        vec4 sTex = texture2D(tScene, vUv);
        vec3 bloom = texture2D(tBloom, vUv).rgb * uBloomStrength;

        vec3 base = sTex.a > 0.004 ? sTex.rgb / sTex.a : vec3(0.0);

        // Rainy-night cinematic color grading: cool sapphire shadows + crisp cyan/crimson vibrance
        float luma = dot(base, vec3(0.2126, 0.7152, 0.0722));
        vec3 shadowTint = vec3(0.90, 0.97, 1.12);
        vec3 highTint   = vec3(1.03, 1.02, 1.04);
        base *= mix(shadowTint, highTint, smoothstep(0.05, 0.85, luma));

        // Gentle filmic contrast + saturation boost
        base = mix(vec3(luma), base, 1.14);
        base = clamp((base - 0.5) * 1.07 + 0.5, 0.0, 1.2);

        vec3 gradedBase = acesFilm(base);
        vec3 finalRgb = gradedBase * sTex.a + bloom;
        float bloomAlpha = clamp(max(bloom.r, max(bloom.g, bloom.b)) * 0.82, 0.0, 1.0);
        float outAlpha = clamp(max(sTex.a, bloomAlpha), 0.0, 1.0);
        gl_FragColor = vec4(finalRgb, outAlpha);
      }
    `
  });

  const quad = new THREE.Mesh(quadGeo, extractMat);
  postScene.add(quad);

  function render(mainScene, mainCam) {
    renderer.setRenderTarget(sceneRT);
    renderer.setClearColor(0x000000, 0);
    renderer.clear();
    renderer.render(mainScene, mainCam);

    // 1. Threshold emissive highlights
    quad.material = extractMat;
    renderer.setRenderTarget(bloomA);
    renderer.clear();
    renderer.render(postScene, postCam);

    // 2. Separable 2-pass Gaussian blur (wide smooth emissive halo)
    const cw = Math.max(Math.floor(bloomA.width), 32);
    const ch = Math.max(Math.floor(bloomA.height), 32);
    for (let pass = 0; pass < 2; pass++) {
      quad.material = blurMat;
      blurMat.uniforms.tDiffuse.value = bloomA.texture;
      blurMat.uniforms.uDirection.value.set((pass + 1) / cw, 0);
      renderer.setRenderTarget(bloomB);
      renderer.clear();
      renderer.render(postScene, postCam);

      blurMat.uniforms.tDiffuse.value = bloomB.texture;
      blurMat.uniforms.uDirection.value.set(0, (pass + 1) / ch);
      renderer.setRenderTarget(bloomA);
      renderer.clear();
      renderer.render(postScene, postCam);
    }

    // 3. Final composite + filmic color grading to transparent screen canvas
    quad.material = compositeMat;
    renderer.setRenderTarget(null);
    renderer.clear();
    renderer.render(postScene, postCam);
  }

  function resize(newW, newH) {
    const ndpr = Math.min(window.devicePixelRatio || 1, 2);
    const nrw = Math.max(Math.floor(newW * ndpr), 64);
    const nrh = Math.max(Math.floor(newH * ndpr), 64);
    sceneRT.setSize(nrw, nrh);
    bloomA.setSize(Math.max(Math.floor(nrw * 0.5), 32), Math.max(Math.floor(nrh * 0.5), 32));
    bloomB.setSize(Math.max(Math.floor(nrw * 0.5), 32), Math.max(Math.floor(nrh * 0.5), 32));
  }

  return { render, resize };
}

/**
 * Mounts the WebGL PBR 3D Companion Robot inside #ai-float with planar reflections,
 * emissive bloom, filmic color grading, and 3D rain.
 */
function initPbrRobot3D(btn) {
  if (!btn || btn.dataset.pbrMounted) return;
  btn.dataset.pbrMounted = '1';

  try {
    const testCanvas = document.createElement('canvas');
    const gl = testCanvas.getContext('webgl') || testCanvas.getContext('experimental-webgl');
    if (!gl) return;
  } catch (e) {
    return;
  }

  function startScene() {
    if (!window.THREE || btn.querySelector('.robot-3d-canvas')) return;
    const THREE = window.THREE;
    const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' });
    } catch (e) {
      return;
    }

    const w = Math.max(btn.clientWidth || 116, 72);
    const h = Math.max(btn.clientHeight || 134, 84);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(w, h, false);
    renderer.setClearColor(0x000000, 0);
    renderer.autoClear = false;

    const canvas = renderer.domElement;
    canvas.className = 'robot-3d-canvas';
    canvas.setAttribute('aria-hidden', 'true');

    const scene = new THREE.Scene();
    scene.environment = createPbrStudioEnv(THREE, renderer);

    const camera = new THREE.PerspectiveCamera(34, w / h, 0.1, 30);
    camera.position.set(0, 0.25, 5.55);
    camera.lookAt(0, -0.26, 0);

    // Three-point rainy-night studio lighting
    const hemi = new THREE.HemisphereLight(0xdbeafe, 0x071a30, 0.92);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.48);
    keyLight.position.set(3.2, 4.6, 4.8);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x38bdf8, 1.55);
    rimLight.position.set(-4.2, 2.4, -2.8);
    scene.add(rimLight);

    const crimsonKick = new THREE.PointLight(0xe31837, 0.95, 7);
    crimsonKick.position.set(2.4, -0.8, 2.2);
    scene.add(crimsonKick);

    const textures = createPbrRobotTextures(THREE);
    const rig = buildDetailedRobotRig(THREE, textures);
    scene.add(rig.rootGroup);

    // Planar reflective wet puddle floor + real-time mirrored render target
    const FLOOR_Y = -1.42;
    rig.shadowMesh.position.y = FLOOR_Y + 0.008;
    const planarRT = new THREE.WebGLRenderTarget(256, 256, {
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
      format: THREE.RGBAFormat
    });
    const wetFloor = createPlanarReflectiveFloor(THREE, FLOOR_Y);
    wetFloor.mat.uniforms.uPlanarMap.value = planarRT.texture;
    scene.add(wetFloor.mesh);

    const reflectCam = new THREE.PerspectiveCamera(34, w / h, 0.1, 30);
    const biasMatrix = new THREE.Matrix4().set(
      0.5, 0, 0, 0.5,
      0, 0.5, 0, 0.5,
      0, 0, 0.5, 0.5,
      0, 0, 0, 1
    );
    const texMatrix = new THREE.Matrix4();

    // 3D rain streaks & splash rings
    const rainSystem = createRainAndSplashSystem(THREE, FLOOR_Y);
    scene.add(rainSystem.group);

    // Self-contained Emissive Bloom + Color Grading composer
    const composer = createPbrPostPipeline(THREE, renderer, w, h);

    // Swap SVG fallback out cleanly once PBR pipeline is ready
    btn.innerHTML = '';
    btn.appendChild(canvas);
    btn.classList.add('is-webgl');

    let targetYaw = 0.08;
    let targetPitch = 0;
    let isHovered = false;

    if (!reducedMotion) {
      window.addEventListener('pointermove', (e) => {
        const rect = btn.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const dx = (e.clientX - cx) / Math.max(window.innerWidth * 0.55, 220);
        const dy = (e.clientY - cy) / Math.max(window.innerHeight * 0.55, 220);
        targetYaw = Math.max(-0.28, Math.min(0.32, dx * 0.35));
        targetPitch = Math.max(-0.14, Math.min(0.16, dy * 0.22));
      }, { passive: true });
      btn.addEventListener('pointerenter', () => { isHovered = true; });
      btn.addEventListener('pointerleave', () => { isHovered = false; });
    }

    window.addEventListener('resize', () => {
      const nw = Math.max(btn.clientWidth || 116, 72);
      const nh = Math.max(btn.clientHeight || 134, 84);
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
      reflectCam.aspect = nw / nh;
      reflectCam.updateProjectionMatrix();
      renderer.setSize(nw, nh, false);
      composer.resize(nw, nh);
    });

    rig.rightArm.armRoot.rotation.z = 0.32;
    rig.rightArm.elbowGroup.rotation.z = 0.45;
    rig.rightArm.elbowGroup.rotation.x = -0.35;
    rig.leftArm.armRoot.rotation.z = -0.14;
    rig.leftArm.elbowGroup.rotation.x = -0.15;

    function renderFrame(elapsedSec) {
      // Pass A: Planar reflection render from mirrored camera across FLOOR_Y
      wetFloor.mesh.visible = false;
      rainSystem.group.visible = false;
      rig.shadowMesh.visible = false;

      reflectCam.position.set(camera.position.x, 2 * FLOOR_Y - camera.position.y, camera.position.z);
      reflectCam.up.set(0, 1, 0);
      reflectCam.lookAt(0, 2 * FLOOR_Y - (-0.26), 0);
      reflectCam.updateMatrixWorld();

      texMatrix.copy(biasMatrix);
      texMatrix.multiply(reflectCam.projectionMatrix);
      texMatrix.multiply(reflectCam.matrixWorldInverse);
      wetFloor.mat.uniforms.uTextureMatrix.value.copy(texMatrix);
      wetFloor.mat.uniforms.uTime.value = elapsedSec;

      renderer.setRenderTarget(planarRT);
      renderer.setClearColor(0x000000, 0);
      renderer.clear();
      renderer.render(scene, reflectCam);

      wetFloor.mesh.visible = true;
      rainSystem.group.visible = true;
      rig.shadowMesh.visible = true;

      // Pass B: Scene + Emissive Bloom + Filmic Color Grading to canvas
      composer.render(scene, camera);
    }

    if (reducedMotion) {
      renderFrame(0.4);
      return;
    }

    let rafId = null;
    let lastNow = performance.now();
    const startTime = lastNow;

    function animate(now) {
      rafId = requestAnimationFrame(animate);
      if (document.hidden || btn.classList.contains('robot-hidden')) {
        lastNow = now;
        return;
      }

      const dt = Math.min(0.05, Math.max(0.001, (now - lastNow) * 0.001));
      lastNow = now;
      const t = (now - startTime) * 0.001;

      // Hover levitation + contact shadow scale
      const hoverY = Math.sin(t * 2.1) * 0.085;
      rig.hoverGroup.position.y = hoverY;
      const shScale = 1 - hoverY * 1.4;
      rig.shadowMesh.scale.set(shScale, shScale, 1);

      // Gentle torso sway & spinning thruster turbine
      rig.torsoGroup.rotation.y = Math.sin(t * 0.9) * 0.06;
      rig.turbineRotor.rotation.y = t * 6.5;

      // Cursor tracking + subtle head bob
      rig.headGroup.rotation.y += (targetYaw + Math.sin(t * 1.1) * 0.05 - rig.headGroup.rotation.y) * 0.08;
      rig.headGroup.rotation.x += (targetPitch + Math.sin(t * 1.8) * 0.03 - rig.headGroup.rotation.x) * 0.08;

      // Smooth blink
      const blinkCycle = t % 4.6;
      const eyeScaleY = (blinkCycle > 4.42 && blinkCycle < 4.56) ? 0.14 : 1.0;
      rig.leftEye.scale.y += (eyeScaleY - rig.leftEye.scale.y) * 0.45;
      rig.rightEye.scale.y = rig.leftEye.scale.y;

      // Articulated wave
      const waveAmp = isHovered ? 0.34 : 0.16;
      const waveSpd = isHovered ? 5.6 : 2.6;
      rig.rightArm.armRoot.rotation.z = 0.28 + Math.sin(t * 1.6) * 0.08;
      rig.rightArm.elbowGroup.rotation.z = 0.42 + Math.sin(t * waveSpd) * waveAmp;
      rig.rightArm.elbowGroup.rotation.x = isHovered ? -0.68 : -0.35;

      rig.leftArm.armRoot.rotation.z = -0.14 - Math.sin(t * 1.6) * 0.05;
      rig.leftArm.elbowGroup.rotation.x = -0.18 + Math.cos(t * 1.4) * 0.06;

      // Emissive bloom pulse
      const pulse = 2.05 + Math.sin(t * 2.4) * 0.35;
      rig.coreHalo.material.emissiveIntensity = isHovered ? pulse + 0.65 : pulse;
      rig.plasmaRing.material.emissiveIntensity = pulse + 0.25;

      // Update 3D rain + puddle splash ripples
      rainSystem.update(dt);

      renderFrame(t);
    }

    rafId = requestAnimationFrame(animate);
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden && !rafId) {
        lastNow = performance.now();
        rafId = requestAnimationFrame(animate);
      }
    });
  }

  if (window.THREE) {
    startScene();
    return;
  }

  const existingScript = document.querySelector('script[data-threejs-pbr]');
  if (existingScript) {
    existingScript.addEventListener('load', startScene, { once: true });
    return;
  }

  const script = document.createElement('script');
  script.src = 'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';
  script.async = true;
  script.crossOrigin = 'anonymous';
  script.setAttribute('data-threejs-pbr', '1');
  script.addEventListener('load', startScene, { once: true });
  document.head.appendChild(script);
}

