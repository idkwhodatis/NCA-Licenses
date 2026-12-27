(function () {
  var NCA = (window.NCA = window.NCA || {});
  var LOCALES = (window.NCA_LOCALES = window.NCA_LOCALES || {});

  var LANGUAGES = [
    { code: 'en', short: 'EN', label: 'English' },
    { code: 'ar', short: 'AR', label: 'العربية' },
    { code: 'zh-CN', short: '简', label: '简体中文' },
    { code: 'zh-TW', short: '繁', label: '繁體中文' },
    { code: 'fr', short: 'FR', label: 'Français' },
    { code: 'de', short: 'DE', label: 'Deutsch' },
    { code: 'hi', short: 'HI', label: 'हिन्दी' },
    { code: 'id', short: 'ID', label: 'Bahasa Indonesia' },
    { code: 'it', short: 'IT', label: 'Italiano' },
    { code: 'ja', short: 'JA', label: '日本語' },
    { code: 'ko', short: 'KO', label: '한국어' },
    { code: 'pl', short: 'PL', label: 'Polski' },
    { code: 'pt', short: 'PT', label: 'Português' },
    { code: 'ru', short: 'RU', label: 'Русский' },
    { code: 'es', short: 'ES', label: 'Español' },
    { code: 'tr', short: 'TR', label: 'Türkçe' },
    { code: 'uk', short: 'UK', label: 'Українська' },
    { code: 'vi', short: 'VI', label: 'Tiếng Việt' },
  ];

  var SUPPORTED = new Set(LANGUAGES.map(function (l) { return l.code; }));
  var en = LOCALES.en || {};
  var localeCache = new Map([['en', en]]);
  var inflight = new Map();

  function deepMerge(base, override) {
    if (!override || typeof override !== 'object') return base;
    var out = Array.isArray(base) ? base.slice() : Object.assign({}, base);
    Object.keys(override).forEach(function (key) {
      var baseVal = base ? base[key] : undefined;
      var nextVal = override[key];
      if (
        nextVal &&
        typeof nextVal === 'object' &&
        !Array.isArray(nextVal) &&
        baseVal &&
        typeof baseVal === 'object' &&
        !Array.isArray(baseVal)
      ) {
        out[key] = deepMerge(baseVal, nextVal);
      } else if (nextVal !== undefined && nextVal !== null && nextVal !== '') {
        out[key] = nextVal;
      }
    });
    return out;
  }

  function detectInitialLanguage() {
    try {
      var saved = localStorage.getItem('nca-lang');
      if (saved && SUPPORTED.has(saved)) return saved;
    } catch (e) {}

    var prefs =
      (typeof navigator !== 'undefined' &&
        (navigator.languages && navigator.languages.length
          ? navigator.languages
          : [navigator.language])) ||
      [];

    for (var i = 0; i < prefs.length; i++) {
      var raw = prefs[i];
      if (!raw) continue;
      var tag = String(raw).toLowerCase();
      if (SUPPORTED.has(raw)) return raw;
      if (
        tag.indexOf('zh-tw') === 0 ||
        tag.indexOf('zh-hk') === 0 ||
        tag.indexOf('zh-mo') === 0 ||
        tag.indexOf('hant') !== -1
      ) {
        return 'zh-TW';
      }
      if (tag.indexOf('zh') === 0) return 'zh-CN';
      var base = tag.split('-')[0];
      if (SUPPORTED.has(base)) return base;
    }
    return 'en';
  }

  function loadLocale(code) {
    var safeCode = SUPPORTED.has(code) ? code : 'en';
    if (localeCache.has(safeCode)) {
      return Promise.resolve(localeCache.get(safeCode));
    }
    if (LOCALES[safeCode]) {
      var preloaded = deepMerge(en, LOCALES[safeCode]);
      localeCache.set(safeCode, preloaded);
      return Promise.resolve(preloaded);
    }
    if (inflight.has(safeCode)) {
      return inflight.get(safeCode);
    }

    var promise = new Promise(function (resolve) {
      var script = document.createElement('script');
      script.src = './i18n/' + safeCode + '.js';
      script.async = true;
      script.onload = function () {
        inflight.delete(safeCode);
        var loaded = LOCALES[safeCode];
        if (loaded) {
          var merged = deepMerge(en, loaded);
          localeCache.set(safeCode, merged);
          resolve(merged);
        } else {
          resolve(en);
        }
      };
      script.onerror = function () {
        inflight.delete(safeCode);
        resolve(en);
      };
      document.head.appendChild(script);
    });

    inflight.set(safeCode, promise);
    return promise;
  }

  NCA.i18n = {
    LANGUAGES: LANGUAGES,
    detectInitialLanguage: detectInitialLanguage,
    loadLocale: loadLocale,
    en: en,
  };
})();
