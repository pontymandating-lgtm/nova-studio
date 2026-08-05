/* ═══════════════════════════════════════════════
   NOVA STUDIO — Interactions & animations
   ═══════════════════════════════════════════════ */
(function () {
  'use strict';

  /* ── Header au scroll ── */
  const header = document.getElementById('header');
  const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 40);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ── Menu mobile ── */
  const burger = document.getElementById('burger');
  const menu = document.getElementById('nav-menu');
  if (burger && menu) {
    burger.addEventListener('click', () => {
      burger.classList.toggle('open');
      menu.classList.toggle('open');
    });
    menu.querySelectorAll('a').forEach(a =>
      a.addEventListener('click', () => {
        burger.classList.remove('open');
        menu.classList.remove('open');
      })
    );
  }

  /* ── Reveal au scroll ── */
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));

  /* ── Compteurs animés ── */
  function animateCount(el) {
    const target = parseInt(el.dataset.count, 10) || 0;
    const dur = 1500;
    const start = performance.now();
    function tick(now) {
      const p = Math.min((now - start) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased).toLocaleString('fr-FR');
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }
  const cio = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) { animateCount(e.target); cio.unobserve(e.target); }
    });
  }, { threshold: 0.5 });
  document.querySelectorAll('[data-count]').forEach(el => cio.observe(el));

  /* ── Particules canvas (hero) ── */
  const canvas = document.getElementById('particles');
  if (canvas && canvas.getContext) {
    const ctx = canvas.getContext('2d');
    let w, h, parts = [];
    const COLORS = ['45,212,191', '27,111,216', '232,132,60'];

    function resize() {
      w = canvas.width = canvas.offsetWidth;
      h = canvas.height = canvas.offsetHeight;
    }
    function make() {
      const n = Math.min(70, Math.floor(w * h / 20000));
      parts = Array.from({ length: n }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 2.6 + 0.8,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        c: COLORS[Math.floor(Math.random() * COLORS.length)],
        a: Math.random() * 0.55 + 0.25
      }));
    }
    function draw() {
      ctx.clearRect(0, 0, w, h);
      for (const p of parts) {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0) p.x = w; if (p.x > w) p.x = 0;
        if (p.y < 0) p.y = h; if (p.y > h) p.y = 0;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.c},${p.a})`;
        ctx.fill();
      }
      // Connexions proches
      for (let i = 0; i < parts.length; i++) {
        for (let j = i + 1; j < parts.length; j++) {
          const dx = parts[i].x - parts[j].x;
          const dy = parts[i].y - parts[j].y;
          const d = dx * dx + dy * dy;
          if (d < 110 * 110) {
            ctx.beginPath();
            ctx.moveTo(parts[i].x, parts[i].y);
            ctx.lineTo(parts[j].x, parts[j].y);
            ctx.strokeStyle = `rgba(45,212,191,${(1 - d / (110 * 110)) * 0.08})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }
      requestAnimationFrame(draw);
    }
    resize();
    make();
    draw();
    let rT;
    window.addEventListener('resize', () => {
      clearTimeout(rT);
      rT = setTimeout(() => { resize(); make(); }, 250);
    });
  }

  /* ── Formulaire de contact ── */
  const form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const nom = document.getElementById('f-nom').value.trim();
      const email = document.getElementById('f-email').value.trim();
      const msg = document.getElementById('f-msg').value.trim();
      if (!nom || !email || !msg) {
        alert('Merci de remplir les champs obligatoires (nom, email, projet).');
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        alert('Adresse email invalide.');
        return;
      }
      const btn = form.querySelector('button[type="submit"]');
      btn.disabled = true;
      btn.textContent = '⏳ Envoi en cours...';
      // Envoi via le backend (déployé avec le site) avec fallback mailto
      const payload = {
        nom, email,
        telephone: document.getElementById('f-tel').value.trim(),
        besoin: document.getElementById('f-besoin').value,
        message: msg
      };
      fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      }).then(r => r.json()).then(data => {
        if (data.ok) {
          form.innerHTML = '<div style="text-align:center; padding:30px 0;">' +
            '<div style="font-size:44px; margin-bottom:14px;">✅</div>' +
            '<h3 style="margin-bottom:8px;">Message envoyé !</h3>' +
            '<p style="color:var(--muted); font-size:14px;">Merci ' + nom.replace(/</g, '') + ' — nous revenons vers vous sous 24h.</p></div>';
        } else {
          throw new Error(data.error || 'Erreur');
        }
      }).catch(() => {
        // Fallback : ouverture de la messagerie
        const subject = encodeURIComponent('Demande de devis — ' + nom);
        const body = encodeURIComponent(msg + '\n\n— ' + nom + ' (' + email + ')');
        window.location.href = 'mailto:contact@nova-studio.fr?subject=' + subject + '&body=' + body;
        btn.disabled = false;
        btn.textContent = 'Envoyer ma demande';
        alert('Envoi via votre messagerie : la fenêtre email vient de s\'ouvrir.');
      });
    });
  }

  /* ── Année footer ── */
  const y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
})();
