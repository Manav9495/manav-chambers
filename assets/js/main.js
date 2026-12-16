/* Manav Chambers · shared interactions
   Progressive enhancement only: every page reads and navigates without it.
   The top bar, header and footer live in /partials and are injected here. */

(function () {
  "use strict";

  document.documentElement.classList.add("js");

  /* ------------------------------------------------------------------
     Shared chrome: inject the nav and footer partials
     ------------------------------------------------------------------ */

  var chromeReady = Promise.all(
    Array.prototype.map.call(document.querySelectorAll("[data-include]"), function (slot) {
      return fetch(slot.getAttribute("data-include"))
        .then(function (response) {
          return response.ok ? response.text() : "";
        })
        .then(function (html) {
          if (html) slot.innerHTML = html;
        })
        .catch(function () {
          /* Nothing to inject when the page is opened without a server. */
        });
    })
  );

  chromeReady.then(function () {
    initHeaderState();
    initMenu();
    initCurrentPage();
    initYear();
  });

  /* ------------------------------------------------------------------
     Header state
     ------------------------------------------------------------------ */

  function initHeaderState() {
    var header = document.querySelector(".site-header");
    if (!header) return;

    var onScroll = function () {
      header.classList.toggle("is-scrolled", window.scrollY > 8);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* ------------------------------------------------------------------
     Mobile menu
     ------------------------------------------------------------------ */

  function initMenu() {
    var menuBtn = document.querySelector(".menu-btn");
    var menu = document.getElementById("mobileMenu");
    if (!menuBtn || !menu) return;

    var setMenu = function (open) {
      menuBtn.setAttribute("aria-expanded", String(open));
      menu.classList.toggle("is-open", open);
    };

    menuBtn.addEventListener("click", function () {
      setMenu(menuBtn.getAttribute("aria-expanded") !== "true");
    });

    menu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        setMenu(false);
      });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && menuBtn.getAttribute("aria-expanded") === "true") {
        setMenu(false);
        menuBtn.focus();
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 960) setMenu(false);
    });
  }

  /* Escape closes an open mega menu by releasing focus. */
  document.addEventListener("keydown", function (event) {
    if (event.key !== "Escape") return;
    var active = document.activeElement;
    if (active && active.closest && active.closest(".site-nav__item")) {
      active.blur();
    }
  });

  /* ------------------------------------------------------------------
     Current page in the primary nav
     ------------------------------------------------------------------ */

  function initCurrentPage() {
    var path = window.location.pathname;
    if (path === "" || path.endsWith("/")) path += "index.html";

    document.querySelectorAll(".site-nav a, .menu a").forEach(function (link) {
      var href;
      try {
        href = new URL(link.href, window.location.href).pathname;
      } catch (error) {
        return;
      }
      if (href === path) link.setAttribute("aria-current", "page");
      if ((href === "/practice.html" || href.endsWith("/practice.html")) && path.indexOf("/practice/") !== -1) {
        link.setAttribute("aria-current", "page");
      }
    });
  }

  /* ------------------------------------------------------------------
     Year
     ------------------------------------------------------------------ */

  function initYear() {
    document.querySelectorAll("[data-year]").forEach(function (node) {
      node.textContent = String(new Date().getFullYear());
    });
  }

  /* ------------------------------------------------------------------
     Practice directory: group filter + live search
     ------------------------------------------------------------------ */

  var ledger = document.getElementById("practiceLedger");

  if (ledger) {
    var entries = Array.prototype.slice.call(ledger.querySelectorAll(".practice-entry"));
    var chips = Array.prototype.slice.call(document.querySelectorAll("[data-filter]"));
    var search = document.getElementById("practiceSearch");
    var count = document.getElementById("practiceCount");
    var empty = document.getElementById("practiceEmpty");
    var clearBtn = document.getElementById("practiceClear");
    var group = "all";
    var query = "";

    var apply = function () {
      var shown = 0;

      entries.forEach(function (entry) {
        var matchesGroup = group === "all" || entry.getAttribute("data-group") === group;
        var haystack = entry.textContent.toLowerCase();
        var matchesSearch = query === "" || haystack.indexOf(query) !== -1;
        var visible = matchesGroup && matchesSearch;
        entry.hidden = !visible;
        if (visible) shown += 1;
      });

      if (count) {
        count.textContent =
          shown === entries.length
            ? "Showing all " + entries.length + " practice groups"
            : "Showing " + shown + " of " + entries.length + " practice groups";
      }

      if (empty) empty.hidden = shown !== 0;
      ledger.classList.toggle("is-empty", shown === 0);
    };

    chips.forEach(function (chip) {
      chip.addEventListener("click", function () {
        group = chip.getAttribute("data-filter");
        chips.forEach(function (other) {
          var active = other === chip;
          other.classList.toggle("is-active", active);
          other.setAttribute("aria-pressed", String(active));
        });
        apply();
      });
    });

    if (search) {
      search.addEventListener("input", function () {
        query = search.value.trim().toLowerCase();
        apply();
      });
    }

    if (clearBtn) {
      clearBtn.addEventListener("click", function () {
        group = "all";
        query = "";
        if (search) search.value = "";
        chips.forEach(function (chip) {
          var active = chip.getAttribute("data-filter") === "all";
          chip.classList.toggle("is-active", active);
          chip.setAttribute("aria-pressed", String(active));
        });
        apply();
        if (search) search.focus();
      });
    }
  }

  /* ------------------------------------------------------------------
     Intake form: client-side only, no endpoint, no success state
     ------------------------------------------------------------------ */

  var form = document.getElementById("intakeForm");

  if (form) {
    var status = document.getElementById("formStatus");

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      if (status) {
        status.textContent =
          "Nothing was sent: this demonstration site has no form endpoint. Write to counsel@manavchambers.in and we will reply within one working day.";
        status.focus();
      }
    });
  }

  /* ------------------------------------------------------------------
     Briefings: open the essay a link points at
     ------------------------------------------------------------------ */

  var openHashedBrief = function () {
    if (!window.location.hash) return;
    var target;
    try {
      target = document.querySelector(window.location.hash);
    } catch (error) {
      return;
    }
    if (target && target.tagName === "DETAILS") target.open = true;
  };

  openHashedBrief();
  window.addEventListener("hashchange", openHashedBrief);

  /* ------------------------------------------------------------------
     Practice accordion: one panel open at a time
     ------------------------------------------------------------------ */

  var practiceItems = document.querySelectorAll(".practice-acc");

  practiceItems.forEach(function (item) {
    item.addEventListener("toggle", function () {
      if (!item.open) return;
      practiceItems.forEach(function (other) {
        if (other !== item) other.open = false;
      });
    });
  });

  /* ------------------------------------------------------------------
     Hero slideshow: ambient crossfade, still with reduced motion
     ------------------------------------------------------------------ */

  var heroSlides = document.querySelectorAll(".hero__slide");

  if (heroSlides.length > 1 && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    var slideIndex = 0;

    /* Off-screen slides load only when they are about to be shown. */
    var loadSlide = function (slide) {
      if (slide && slide.dataset.bg) {
        slide.style.backgroundImage = 'url("' + slide.dataset.bg + '")';
        delete slide.dataset.bg;
      }
    };

    window.setTimeout(function () {
      loadSlide(heroSlides[1]);
    }, 2500);

    window.setInterval(function () {
      heroSlides[slideIndex].classList.remove("is-active");
      slideIndex = (slideIndex + 1) % heroSlides.length;
      loadSlide(heroSlides[slideIndex]);
      heroSlides[slideIndex].classList.add("is-active");
      loadSlide(heroSlides[(slideIndex + 1) % heroSlides.length]);
    }, 7000);
  }

  /* ------------------------------------------------------------------
     Preloader: dismiss once the page has loaded, with a short beat
     ------------------------------------------------------------------ */

  var preloader = document.getElementById("preloader");

  if (preloader) {
    var preloaderStart = Date.now();

    var dismissPreloader = function () {
      var beat = Math.max(0, 700 - (Date.now() - preloaderStart));
      window.setTimeout(function () {
        preloader.classList.add("is-done");
        window.setTimeout(function () {
          preloader.remove();
        }, 600);
      }, beat);
    };

    if (document.readyState === "complete") {
      dismissPreloader();
    } else {
      window.addEventListener("load", dismissPreloader);
    }
  }
})();
