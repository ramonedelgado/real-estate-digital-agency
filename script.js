/* ==========================================================================
   Real Estate Digital Agency — interacciones (vanilla JS)
   ========================================================================== */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Navegación: borde al hacer scroll ---------- */
  var nav = document.getElementById('nav');
  function onScroll() {
    if (nav) nav.classList.toggle('is-scrolled', window.scrollY > 8);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Aparición al hacer scroll (fade + subida leve) ---------- */
  var reveals = Array.prototype.slice.call(document.querySelectorAll('.reveal'));

  // Escalonado suave entre hermanos (tarjetas de una misma rejilla)
  reveals.forEach(function (el) {
    var parent = el.parentElement;
    if (!parent) return;
    var siblings = Array.prototype.filter.call(parent.children, function (c) {
      return c.classList.contains('reveal');
    });
    var i = siblings.indexOf(el);
    if (i > 0) el.style.setProperty('--d', Math.min(i * 0.08, 0.4) + 's');
  });

  if (reduceMotion || !('IntersectionObserver' in window)) {
    reveals.forEach(function (el) { el.classList.add('is-in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    reveals.forEach(function (el) { io.observe(el); });
  }

  /* ---------- Conteo animado de cifras ---------- */
  var nf = new Intl.NumberFormat('en-US');
  var counters = document.querySelectorAll('[data-count]');

  function animateCount(el) {
    var target = parseFloat(el.getAttribute('data-count'));
    var duration = 1600;
    var start = null;
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / duration, 1);
      var eased = 1 - Math.pow(1 - p, 3); // easeOutCubic
      el.textContent = nf.format(Math.round(target * eased));
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
    // Seguro: si la pestaña está en segundo plano y rAF se pausa, deja el valor final.
    setTimeout(function () { el.textContent = nf.format(target); }, duration + 300);
  }

  if (!reduceMotion && 'IntersectionObserver' in window && counters.length) {
    // El HTML trae el valor final (sin JS se ve correcto); aquí se arranca en 0.
    counters.forEach(function (el) { el.textContent = '0'; });
    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCount(entry.target);
          cio.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    counters.forEach(function (el) { cio.observe(el); });
  }

  /* ---------- Formulario de lista de espera ---------- */
  var form = document.getElementById('waitlist-form');
  var success = document.getElementById('form-success');

  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  var PHONE_RE = /^\+?[\d\s().-]{8,20}$/;

  function setError(input, msg) {
    var err = document.getElementById(input.getAttribute('aria-describedby'));
    if (msg) {
      input.setAttribute('aria-invalid', 'true');
      if (err) err.textContent = msg;
    } else {
      input.removeAttribute('aria-invalid');
      if (err) err.textContent = '';
    }
  }

  function validate() {
    var email = form.elements.email;
    var wa = form.elements.whatsapp;
    var firstInvalid = null;

    var ev = email.value.trim();
    if (!ev) {
      setError(email, 'Escribe tu correo para unirte a la lista.');
      firstInvalid = email;
    } else if (!EMAIL_RE.test(ev)) {
      setError(email, 'Revisa el formato del correo (ej.: tu@agencia.com).');
      firstInvalid = email;
    } else {
      setError(email, '');
    }

    var wv = wa.value.trim();
    if (wv && !PHONE_RE.test(wv)) {
      setError(wa, 'Escribe un número válido, con código de país (ej.: +52 55 1234 5678).');
      firstInvalid = firstInvalid || wa;
    } else {
      setError(wa, '');
    }

    return firstInvalid;
  }

  /*
   * PUNTO DE INTEGRACIÓN CON BACKEND / CRM
   * ---------------------------------------
   * Sustituye el cuerpo de esta función por el envío real. Ejemplo:
   *
   *   return fetch('https://TU-ENDPOINT/lista-espera', {
   *     method: 'POST',
   *     headers: { 'Content-Type': 'application/json' },
   *     body: JSON.stringify(data)
   *   }).then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); });
   *
   * Opciones habituales: webhook de GoHighLevel / HubSpot / Make / Zapier,
   * o un endpoint propio. Debe devolver una Promise.
   */
  function sendLead(data) {
    return new Promise(function (resolve) { setTimeout(resolve, 600); }); // simulación local, sin backend
  }

  if (form) {
    // Limpia el error mientras la persona corrige
    ['email', 'whatsapp'].forEach(function (name) {
      form.elements[name].addEventListener('input', function () {
        if (this.getAttribute('aria-invalid') === 'true') validate();
      });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var invalid = validate();
      if (invalid) { invalid.focus(); return; }

      var btn = form.querySelector('button[type="submit"]');
      var original = btn.innerHTML;
      btn.disabled = true;
      btn.setAttribute('aria-busy', 'true');
      btn.textContent = 'Enviando…';

      var data = {
        nombre: form.elements.nombre.value.trim(),
        email: form.elements.email.value.trim(),
        whatsapp: form.elements.whatsapp.value.trim(),
        origen: 'landing-reda',
        fecha: new Date().toISOString()
      };

      sendLead(data).then(function () {
        form.hidden = true;
        success.hidden = false;
        success.focus();
      }).catch(function () {
        btn.disabled = false;
        btn.removeAttribute('aria-busy');
        btn.innerHTML = original;
        setError(form.elements.email, 'No pudimos registrarte. Inténtalo de nuevo en un momento.');
      });
    });
  }
  /* ---------- Fondos verticales en móvil y tablet ----------
     Las fotos verticales tienen arriba un espacio libre (cielo o techo) y la persona abajo.
     Se calcula la altura de la foto para que todo el texto quepa en ese espacio libre
     y la persona se vea entera debajo, en cualquier ancho de pantalla. */
  (function () {
    var mq = window.matchMedia('(max-width: 959px)');
    var hero = document.querySelector('.hero');
    var heroText = document.querySelector('.hero__text');
    var method = document.getElementById('metodo');
    var methodHead = document.querySelector('.method__head');
    // Proporción de cada foto (alto / ancho), dónde empieza la persona (fracción del alto)
    // y su centro horizontal (fracción del ancho).
    var HERO = { ratio: 2000 / 1390, free: 0.425, center: 0.59 };
    var METHOD = { ratio: 2000 / 1209, free: 0.42, center: 0.49 };

    function bottomWithin(el, parent) {
      // offsetTop no incluye las transformaciones de la animación de entrada
      var y = 0, n = el;
      while (n && n !== parent) { y += n.offsetTop; n = n.offsetParent; }
      return y + el.offsetHeight;
    }
    function bgX(img, H, W) {
      var w = H / img.ratio;
      if (w <= W) return 50;
      var x = (img.center * w - W / 2) / (w - W);
      return Math.max(0, Math.min(1, x)) * 100;
    }
    function fit() {
      if (!mq.matches) {
        if (hero) { hero.style.removeProperty('--hero-media'); hero.style.removeProperty('--hero-bgx'); }
        if (method) { method.style.removeProperty('--method-h'); method.style.removeProperty('--method-space'); }
        return;
      }
      var W = document.documentElement.clientWidth;
      if (hero && heroText) {
        var textEnd = bottomWithin(heroText, hero) + 16;
        var H = Math.max(textEnd / HERO.free, W * HERO.ratio);
        hero.style.setProperty('--hero-media', Math.round(H - textEnd) + 'px');
        hero.style.setProperty('--hero-bgx', bgX(HERO, H, W).toFixed(1) + '%');
      }
      if (method && methodHead) {
        var headEnd = bottomWithin(methodHead, method) + 16;
        var Hm = Math.max(headEnd / METHOD.free, W * METHOD.ratio);
        method.style.setProperty('--method-h', Math.round(Hm) + 'px');
        method.style.setProperty('--method-space', Math.round(Hm - headEnd) + 'px');
      }
    }
    fit();
    window.addEventListener('resize', fit);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
  })();
})();
