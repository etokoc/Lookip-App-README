(function () {
  var STORAGE_KEY = "lookip_policy_lang";
  var SUPPORTED = ["en", "tr"];

  function resolveInitialLang() {
    var params = new URLSearchParams(window.location.search);
    var queryLang = params.get("lang");
    if (queryLang && SUPPORTED.indexOf(queryLang) !== -1) {
      return queryLang;
    }

    var hash = window.location.hash.replace("#", "");
    if (SUPPORTED.indexOf(hash) !== -1) {
      return hash;
    }

    try {
      var saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved && SUPPORTED.indexOf(saved) !== -1) {
        return saved;
      }
    } catch (_) {}

    var browserLang = (navigator.language || "en").slice(0, 2).toLowerCase();
    return SUPPORTED.indexOf(browserLang) !== -1 ? browserLang : "en";
  }

  function applyLang(lang) {
    var blocks = document.querySelectorAll("[data-lang-block]");
    if (!blocks.length) return;

    blocks.forEach(function (el) {
      if (el.getAttribute("data-lang-block") === lang) {
        el.classList.add("is-visible");
      } else {
        el.classList.remove("is-visible");
      }
    });

    document.querySelectorAll("[data-lang-btn]").forEach(function (btn) {
      if (btn.getAttribute("data-lang-btn") === lang) {
        btn.classList.add("active");
      } else {
        btn.classList.remove("active");
      }
    });

    document.documentElement.lang = lang;
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch (_) {}
  }

  document.addEventListener("DOMContentLoaded", function () {
    var initial = resolveInitialLang();
    applyLang(initial);

    document.querySelectorAll("[data-lang-btn]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var target = btn.getAttribute("data-lang-btn");
        applyLang(target);
      });
    });
  });
})();
