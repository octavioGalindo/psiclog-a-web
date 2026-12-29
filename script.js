/* CFP · Psicología Infanto-Juvenil
   Lógica mínima y segura: menú móvil accesible, estado del header, enlace
   activo, FAB de WhatsApp, reveal único al scroll, parallax mínimo y acordeón
   FAQ animado con grid-template-rows. Respeta prefers-reduced-motion.
   Sin dependencias y sin inserción de HTML dinámico. */

(function () {
  "use strict";

  var root = document.documentElement;
  root.classList.remove("no-js");
  root.classList.add("js");

  var header = document.querySelector("[data-header]");
  var nav = document.getElementById("navegacion");
  var toggle = document.querySelector(".menu-toggle");
  var toggleLabel = document.querySelector("[data-menu-label]");
  var mobileQuery = window.matchMedia("(max-width: 61.99rem)");
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  var parallaxQuery = window.matchMedia(
    "(min-width: 64rem) and (hover: hover) and (pointer: fine)"
  );

  function isMenuOpen() {
    return toggle ? toggle.getAttribute("aria-expanded") === "true" : false;
  }

  function setMenu(open) {
    if (!nav || !toggle) {
      return;
    }

    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.setAttribute(
      "aria-label",
      open ? "Cerrar menú de navegación" : "Abrir menú de navegación"
    );
    if (toggleLabel) {
      toggleLabel.textContent = open ? "Cerrar" : "Menú";
    }
    nav.classList.toggle("is-open", open);
    document.body.classList.toggle("menu-open", open && mobileQuery.matches);
  }

  if (nav && toggle) {
    toggle.addEventListener("click", function () {
      setMenu(!isMenuOpen());
    });

    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) {
        setMenu(false);
      }
    });

    document.addEventListener("click", function (event) {
      if (!isMenuOpen()) {
        return;
      }
      if (!nav.contains(event.target) && !toggle.contains(event.target)) {
        setMenu(false);
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && isMenuOpen()) {
        setMenu(false);
        toggle.focus();
      }
    });

    var handleBreakpointChange = function (event) {
      if (!event.matches) {
        setMenu(false);
      }
    };

    if (typeof mobileQuery.addEventListener === "function") {
      mobileQuery.addEventListener("change", handleBreakpointChange);
    } else if (typeof mobileQuery.addListener === "function") {
      mobileQuery.addListener(handleBreakpointChange);
    }
  }

  /* Header con sombra sutil al hacer scroll + enlace activo */
  var navLinks = Array.prototype.slice.call(
    document.querySelectorAll(".nav-list a[href^='#']")
  );
  var navTargets = navLinks
    .map(function (link) {
      var id = link.getAttribute("href").slice(1);
      var element = document.getElementById(id);
      return element ? { link: link, element: element } : null;
    })
    .filter(Boolean);

  function updateActiveNav() {
    var probe = (header ? header.offsetHeight : 76) + window.innerHeight * 0.3;
    var current = null;

    navTargets.forEach(function (item) {
      if (item.element.getBoundingClientRect().top <= probe) {
        current = item;
      }
    });

    var atBottom =
      window.innerHeight + window.scrollY >=
      document.documentElement.scrollHeight - 4;
    if (atBottom && navTargets.length > 0) {
      current = navTargets[navTargets.length - 1];
    }

    navTargets.forEach(function (item) {
      if (item === current) {
        item.link.setAttribute("aria-current", "location");
      } else {
        item.link.removeAttribute("aria-current");
      }
    });
  }

  /* Acceso flotante: aparece solo después de pasar el CTA del hero y mientras
     ni el panel de cierre ni el footer estén en pantalla. Así no duplica la
     acción principal ni tapa el texto del hero en pantallas bajas. */
  var waFloat = document.querySelector(".wa-float");
  var heroCta = document.querySelector(".hero-actions .btn");
  var floatGuardElements = [
    document.querySelector(".cta-panel"),
    document.querySelector(".site-footer")
  ].filter(Boolean);
  var visibleGuards = [];
  var canObserveGuards =
    "IntersectionObserver" in window && floatGuardElements.length > 0;

  function updateFloatVisibility() {
    if (!waFloat) {
      return;
    }
    var passedHeroCta = heroCta
      ? heroCta.getBoundingClientRect().bottom <= 0
      : true;
    var guardsVisible = canObserveGuards && visibleGuards.length > 0;
    waFloat.classList.toggle("is-visible", passedHeroCta && !guardsVisible);
  }

  if (waFloat && canObserveGuards) {
    var floatObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          var index = visibleGuards.indexOf(entry.target);
          if (entry.isIntersecting && index === -1) {
            visibleGuards.push(entry.target);
          } else if (!entry.isIntersecting && index !== -1) {
            visibleGuards.splice(index, 1);
          }
        });
        updateFloatVisibility();
      },
      { threshold: 0.08 }
    );

    floatGuardElements.forEach(function (element) {
      floatObserver.observe(element);
    });
  }

  /* Reveal único al scroll: cada bloque se revela una sola vez y el observer
     lo deja de observar. Sin IntersectionObserver o con movimiento reducido
     no se añade .reveal-ready y el contenido queda visible de inmediato. */
  var revealItems = Array.prototype.slice.call(
    document.querySelectorAll(".reveal")
  );

  if (
    revealItems.length > 0 &&
    "IntersectionObserver" in window &&
    !reduceMotion.matches
  ) {
    root.classList.add("reveal-ready");

    var revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) {
            return;
          }

          var element = entry.target;
          observer.unobserve(element);
          element.classList.add("is-revealed");

          var cleanupDone = false;
          var onRevealEnd = function (event) {
            if (event.target === element && event.propertyName === "opacity") {
              cleanup();
            }
          };
          var cleanup = function () {
            if (cleanupDone) {
              return;
            }
            cleanupDone = true;
            element.removeEventListener("transitionend", onRevealEnd);
            element.classList.remove("reveal", "is-revealed");
          };

          element.addEventListener("transitionend", onRevealEnd);
          /* Respaldo por si transitionend no llega (pestaña oculta, etc.) */
          window.setTimeout(cleanup, 900);
        });
      },
      { threshold: 0.12 }
    );

    revealItems.forEach(function (element) {
      revealObserver.observe(element);
    });
  }

  /* Parallax mínimo del hero (máx. 16 px): solo escritorio, puntero fino y
     sin movimiento reducido. Escribe una variable CSS; no anima en móvil. */
  var heroMedia = document.querySelector(".hero-media");
  var lastParallax = "";

  function updateParallax() {
    if (!heroMedia) {
      return;
    }
    var value = "";
    if (parallaxQuery.matches && !reduceMotion.matches) {
      var shift = Math.max(-16, Math.min(16, window.scrollY * 0.08));
      value = shift.toFixed(1) + "px";
    }
    if (value === lastParallax) {
      return;
    }
    lastParallax = value;
    if (value) {
      heroMedia.style.setProperty("--parallax-y", value);
    } else {
      heroMedia.style.removeProperty("--parallax-y");
    }
  }

  var ticking = false;

  function onScrollOrResize() {
    if (ticking) {
      return;
    }
    ticking = true;
    window.requestAnimationFrame(function () {
      if (header) {
        header.classList.toggle("is-scrolled", window.scrollY > 12);
      }
      updateActiveNav();
      updateFloatVisibility();
      updateParallax();
      ticking = false;
    });
  }

  window.addEventListener("scroll", onScrollOrResize, { passive: true });
  window.addEventListener("resize", onScrollOrResize, { passive: true });
  onScrollOrResize();

  /* Acordeón FAQ: una sola pregunta abierta a la vez. Con movimiento
     permitido se anima la fila de la rejilla (grid-template-rows 0fr ↔ 1fr)
     y se espera el cierre antes de quitar el atributo open. Sin JS o con
     movimiento reducido se usa el comportamiento nativo de <details>. */
  var faqList = document.querySelector(".faq-list");
  var faqItems = Array.prototype.slice.call(
    document.querySelectorAll(".faq-list details")
  );

  if (faqList && faqItems.length > 0 && !reduceMotion.matches) {
    var faqEntries = faqItems.map(function (item) {
      return {
        item: item,
        summary: item.querySelector("summary"),
        answer: item.querySelector(".faq-answer"),
        timer: 0
      };
    });

    /* La exclusividad la gestiona este bloque para poder animar también el
       cierre; el atributo name del HTML queda como respaldo sin JavaScript. */
    faqEntries.forEach(function (entry) {
      if (!entry.answer || !entry.summary) {
        return;
      }
      entry.item.removeAttribute("name");
      if (entry.item.open) {
        entry.answer.classList.add("is-open");
        entry.item.classList.add("is-open");
      }
    });
    faqList.classList.add("faq-ready");

    var closeFaqEntry = function (entry) {
      if (!entry.answer || !entry.item.open) {
        return;
      }
      entry.answer.classList.remove("is-open");
      entry.item.classList.remove("is-open");
      window.clearTimeout(entry.timer);
      /* Respaldo: --t-reveal (420 ms) + margen si transitionend no llega */
      entry.timer = window.setTimeout(function () {
        if (!entry.answer.classList.contains("is-open")) {
          entry.item.open = false;
        }
      }, 600);
    };

    var openFaqEntry = function (entry) {
      if (!entry.answer) {
        return;
      }
      faqEntries.forEach(function (other) {
        if (other !== entry) {
          closeFaqEntry(other);
        }
      });
      window.clearTimeout(entry.timer);
      if (!entry.item.open) {
        entry.item.open = true;
      }
      if (!entry.answer.classList.contains("is-open")) {
        /* Fija el estado 0fr antes de expandir para que la transición se vea */
        void entry.answer.offsetHeight;
        entry.answer.classList.add("is-open");
        entry.item.classList.add("is-open");
      }
    };

    faqEntries.forEach(function (entry) {
      if (!entry.answer || !entry.summary) {
        return;
      }

      entry.answer.addEventListener("transitionend", function (event) {
        if (
          event.target === entry.answer &&
          event.propertyName === "grid-template-rows" &&
          !entry.answer.classList.contains("is-open")
        ) {
          window.clearTimeout(entry.timer);
          entry.item.open = false;
        }
      });

      entry.item.addEventListener("toggle", function () {
        if (entry.item.open && !entry.answer.classList.contains("is-open")) {
          entry.answer.classList.add("is-open");
          entry.item.classList.add("is-open");
          faqEntries.forEach(function (other) {
            if (other !== entry) {
              closeFaqEntry(other);
            }
          });
        }
      });

      entry.summary.addEventListener("click", function (event) {
        event.preventDefault();
        if (entry.answer.classList.contains("is-open")) {
          closeFaqEntry(entry);
        } else {
          openFaqEntry(entry);
        }
      });
    });
  } else {
    /* Respaldo nativo (sin JS de animación o con movimiento reducido) */
    faqItems.forEach(function (item) {
      item.addEventListener("toggle", function () {
        if (!item.open) {
          return;
        }
        faqItems.forEach(function (other) {
          if (other !== item && other.open) {
            other.open = false;
          }
        });
      });
    });
  }
})();
