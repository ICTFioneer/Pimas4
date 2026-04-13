(function () {
  'use strict';
  var I18n = {
    lang: localStorage.getItem('pimas_lang') || 'sr',
    data: {},
    inline: window.__I18N_INLINE || null,
    /* Detect if we're inside /proizvodi/ subfolder */
    base: (function () {
      return window.location.pathname.indexOf('/proizvodi/') !== -1 ? '../' : '';
    }()),
    init: function () {
      var self = this;
      /* Wire up language buttons */
      document.querySelectorAll('.lang-btn[data-lang]').forEach(function (btn) {
        btn.style.cursor = 'pointer';
        btn.addEventListener('click', function (e) {
          e.preventDefault();
          self.switch(btn.dataset.lang);
        });
      });
      /* Ensure current language button is marked as active immediately */
      this.syncButtons();
      this.load(this.lang);
    },
    load: function (lang) {
      var self = this;

      /* Browsers block fetch(local file) from file:// pages, so use inline locales directly. */
      if (window.location.protocol === 'file:') {
        var inlineData = self.getInlineLocale(lang);
        if (inlineData) {
          self.data = self.withRuntimeTexts(lang, inlineData);
          self.apply();
          self.syncButtons();
          return;
        }
        console.warn('[i18n] Inline locale missing for', lang, 'in file:// mode.');
        return;
      }

      fetch(this.base + 'locales/' + lang + '.json?v=1')
        .then(function (r) {
          if (!r.ok) throw new Error('HTTP ' + r.status);
          return r.json();
        })
        .then(function (data) {
          self.data = self.withRuntimeTexts(lang, data);
          self.apply();
          self.syncButtons();
        })
        .catch(function (err) {
          var fallback = self.getInlineLocale(lang);
          if (fallback) {
            self.data = self.withRuntimeTexts(lang, fallback);
            self.apply();
            self.syncButtons();
            return;
          }
          console.warn('[i18n] Failed to load', lang, err);
        });
    },
    switch: function (lang) {
      if (lang === this.lang) return;
      this.lang = lang;
      localStorage.setItem('pimas_lang', lang);
      this.load(lang);
    },
    apply: function () {
      var self = this;
      document.querySelectorAll('[data-i18n]').forEach(function (el) {
        var key = el.getAttribute('data-i18n');
        var attr = el.getAttribute('data-i18n-attr');
        var val = self.get(key);
        if (val === null) return;
        if (attr) {
          el.setAttribute(attr, val);
        } else {
          /* Preserve child elements that are NOT text (e.g. <span> in logo) */
          if (el.children.length === 0) {
            el.textContent = val;
          } else {
            el.innerHTML = val;
          }
        }
      });
      document.documentElement.lang = this.lang;
    },
    get: function (key) {
      var parts = key.split('.');
      var node = this.data;
      for (var i = 0; i < parts.length; i++) {
        if (node == null) return null;
        node = node[parts[i]];
      }
      return (node !== undefined && node !== null) ? node : null;
    },
    syncButtons: function () {
      var lang = this.lang;
      document.querySelectorAll('.lang-btn[data-lang]').forEach(function (btn) {
        btn.classList.toggle('active', btn.dataset.lang === lang);
        btn.classList.toggle('disabled', false);
      });
    },
    getInlineLocale: function (lang) {
      if (!this.inline || !this.inline[lang]) return null;
      return JSON.parse(JSON.stringify(this.inline[lang]));
    },
    withRuntimeTexts: function (lang, data) {
      if (!data || !data.common) return data;
      data.common.copyright = this.getCopyrightText(lang);
      return data;
    },
    getCopyrightText: function (lang) {
      var year = new Date().getFullYear();
      var range = '2016-' + year;
      if (lang === 'de') return '© Copyright - Pimas ' + range + '. Alle Rechte vorbehalten.';
      if (lang === 'en') return '© Copyright - Pimas ' + range + '. All rights reserved.';
      return '© Copyright - Pimas ' + range + '. Sva prava zadržana.';
    }
  };
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { I18n.init(); });
  } else {
    I18n.init();
  }
  window.I18n = I18n;
}());
