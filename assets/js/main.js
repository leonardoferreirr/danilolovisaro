/* ============================================================
   Prof. Dr. Danilo Lovisaro do Nascimento — main.js
   ============================================================ */
(function () {
  'use strict';

  window.__dlReady = true;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- REVEAL ---------- */
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-in'); obs.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    document.querySelectorAll('[data-reveal]').forEach(function (el) { io.observe(el); });
  } else {
    document.querySelectorAll('[data-reveal]').forEach(function (el) { el.classList.add('is-in'); });
  }

  /* ---------- MENU MOBILE ---------- */
  var header = document.querySelector('.header');
  var burger = document.querySelector('.header__burger');
  if (header && burger) {
    burger.addEventListener('click', function () {
      var open = header.classList.toggle('is-open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    document.querySelectorAll('.header__nav a').forEach(function (a) {
      a.addEventListener('click', function () {
        header.classList.remove('is-open');
        burger.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ---------- FILTRO DA BIBLIOTECA ---------- */
  var chips = document.querySelectorAll('.chip[data-filter]');
  var files = Array.prototype.slice.call(document.querySelectorAll('.file'));
  var emptyMsg = document.querySelector('[data-empty]');
  if (chips.length && files.length) {
    chips.forEach(function (chip) {
      chip.addEventListener('click', function () {
        var f = chip.dataset.filter;
        chips.forEach(function (c) { c.classList.remove('is-active'); });
        chip.classList.add('is-active');
        var visible = 0;
        files.forEach(function (file) {
          var match = (f === 'todos' || file.dataset.cat === f);
          file.classList.toggle('is-hidden', !match);
          if (match) visible++;
        });
        if (emptyMsg) emptyMsg.style.display = visible ? 'none' : '';
      });
    });
  }

  /* ---------- FORMULÁRIO DE CONTATO ---------- */
  /* Sem backend: monta um e-mail com os dados e abre o cliente de e-mail.
     Para envio automático, trocar por um serviço de formulário. */
  var form = document.querySelector('[data-contact-form]');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var get = function (n) { var el = form.querySelector('[name="' + n + '"]'); return el ? el.value.trim() : ''; };
      var nome = get('nome'), email = get('email'), assunto = get('assunto'), mensagem = get('mensagem');
      if (!nome || !email || !mensagem) {
        alert('Preencha nome, e-mail e mensagem para enviar.');
        return;
      }
      var destino = form.dataset.contactForm || '';
      var subject = encodeURIComponent(assunto ? assunto + ' | Contato pelo site' : 'Contato pelo site');
      var body = encodeURIComponent(
        'Nome: ' + nome + '\n' +
        'E-mail: ' + email + '\n' +
        (assunto ? 'Assunto: ' + assunto + '\n' : '') +
        '\n' + mensagem
      );
      window.location.href = 'mailto:' + destino + '?subject=' + subject + '&body=' + body;
    });
  }

  /* ---------- ANO NO RODAPÉ ---------- */
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });
})();
