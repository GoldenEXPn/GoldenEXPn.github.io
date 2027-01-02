/* Language and light/dark switches.
   Chinese text sits next to the English in index.html: data-zh, data-zh-alt, data-zh-aria-label. */
(function () {
  var root = document.documentElement;
  var langButton = document.getElementById('lang-toggle');
  var themeButton = document.getElementById('theme-toggle');
  var english = new Map();

  function save(key, value) { try { localStorage.setItem(key, value); } catch (e) {} }
  function isZh() { return root.lang === 'zh-CN'; }
  function isDark() { return root.dataset.theme === 'dark'; }

  function figures() {
    var suffix = (isZh() ? '-zh' : '') + (isDark() ? '-dark' : '') + '.svg';
    document.querySelectorAll('[data-fig]').forEach(function (el) {
      var name = el.tagName === 'SOURCE' ? 'srcset' : 'src';
      var file = 'images/' + el.dataset.fig + suffix;
      if (el.getAttribute(name) !== file) el.setAttribute(name, file);
    });
  }

  function labels() {
    langButton.textContent = isZh() ? 'EN' : '中文';
    langButton.lang = isZh() ? 'en' : 'zh-CN';
    langButton.setAttribute('aria-label', isZh() ? 'Switch to English' : '切换到中文');
    var text = isZh() ? (isDark() ? '切换到浅色' : '切换到深色') : (isDark() ? 'Switch to light mode' : 'Switch to dark mode');
    themeButton.setAttribute('aria-label', text);
    themeButton.title = text;
    document.querySelector('meta[name="theme-color"]').content = isDark() ? '#121714' : '#f5f2ea';
  }

  function applyLanguage() {
    document.querySelectorAll('[data-zh]').forEach(function (el) {
      if (!english.has(el)) english.set(el, el.innerHTML);
      el.innerHTML = isZh() ? el.dataset.zh : english.get(el);
    });
    ['alt', 'aria-label'].forEach(function (name) {
      document.querySelectorAll('[data-zh-' + name + ']').forEach(function (el) {
        var key = 'data-en-' + name;
        if (!el.hasAttribute(key)) el.setAttribute(key, el.getAttribute(name));
        el.setAttribute(name, el.getAttribute(isZh() ? 'data-zh-' + name : key));
      });
    });
    document.getElementById('cf-video').setAttribute('aria-label', document.querySelector('.cf-chapters [aria-current] strong').textContent);
    document.dispatchEvent(new Event('langchange'));
  }

  langButton.addEventListener('click', function () {
    root.lang = isZh() ? 'en' : 'zh-CN';
    save('lang', isZh() ? 'zh' : 'en');
    applyLanguage(); figures(); labels();
  });
  themeButton.addEventListener('click', function () {
    root.dataset.theme = isDark() ? 'light' : 'dark';
    save('theme', root.dataset.theme);
    figures(); labels();
  });

  if (isZh()) applyLanguage();
  figures(); labels();
  root.classList.remove('lang-wait');
})();
