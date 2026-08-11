/* ================================================================
   HARGREAVES & COLE LLP  —  main.js v2
   Theme toggle · Booking modal · Mega-menu · Calculator · Reveals
   ================================================================ */
'use strict';

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initHeader();
  initMegaMenu();
  initMobileNav();
  initScrollReveal();
  initHeroParallax();
  initCounters();
  initCalculator();
  initBooking();
  initCursorDot();
});

/* ================================================================
   THEME — Day / Night
   ================================================================ */
function initTheme() {
  const html    = document.documentElement;
  const btn     = document.getElementById('theme-toggle');
  const icon    = document.getElementById('theme-icon');
  const label   = document.getElementById('theme-label');

  // Load saved preference; default = dark
  const saved = localStorage.getItem('hc-theme') || 'dark';
  applyTheme(saved);

  btn && btn.addEventListener('click', () => {
    const next = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    localStorage.setItem('hc-theme', next);
  });

  function applyTheme(t) {
    html.setAttribute('data-theme', t);
    if (!btn) return;
    const isLight = t === 'light';
    btn.setAttribute('aria-pressed', isLight ? 'true' : 'false');
    btn.title = isLight ? 'Switch to Night Mode' : 'Switch to Day Mode';
    if (icon)  icon.textContent  = isLight ? '🌙' : '☀️';
    if (label) label.textContent = isLight ? 'Night' : 'Day';
  }
}

/* ================================================================
   STICKY HEADER
   ================================================================ */
function initHeader() {
  const header = document.getElementById('site-header');
  const mm     = document.getElementById('mega-menu');

  window.addEventListener('scroll', () => {
    const s = window.scrollY > 60;
    header.classList.toggle('scrolled', s);
    if (mm) mm.style.top = s ? 'var(--nav-h-sm)' : 'var(--nav-h)';
  }, { passive: true });
}

/* ================================================================
   MEGA MENU
   ================================================================ */
function initMegaMenu() {
  const trigger = document.getElementById('nav-services');
  const menu    = document.getElementById('mega-menu');
  if (!trigger || !menu) return;
  let t = null;
  const open  = () => { clearTimeout(t); menu.classList.add('is-open'); trigger.setAttribute('aria-expanded','true'); };
  const close = () => { t = setTimeout(() => { menu.classList.remove('is-open'); trigger.setAttribute('aria-expanded','false'); }, 160); };
  trigger.addEventListener('mouseenter', open);
  trigger.addEventListener('mouseleave', close);
  menu.addEventListener('mouseenter', () => clearTimeout(t));
  menu.addEventListener('mouseleave', close);
  document.addEventListener('click', (e) => { if (!trigger.contains(e.target) && !menu.contains(e.target)) menu.classList.remove('is-open'); });
}

/* ================================================================
   MOBILE NAV
   ================================================================ */
function initMobileNav() {
  const burger = document.getElementById('hamburger');
  const nav    = document.getElementById('mobile-nav');
  if (!burger || !nav) return;
  burger.addEventListener('click', () => {
    const o = burger.classList.toggle('is-open');
    nav.classList.toggle('is-open', o);
    burger.setAttribute('aria-expanded', o);
    document.body.style.overflow = o ? 'hidden' : '';
  });
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    burger.classList.remove('is-open');
    nav.classList.remove('is-open');
    burger.setAttribute('aria-expanded', false);
    document.body.style.overflow = '';
  }));
}

/* ================================================================
   SCROLL REVEAL
   ================================================================ */
function initScrollReveal() {
  const els = document.querySelectorAll('.reveal');
  if (!els.length) return;
  const io = new IntersectionObserver((entries) => {
    entries.forEach(({ target, isIntersecting }) => {
      if (isIntersecting) { target.classList.add('is-visible'); io.unobserve(target); }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
  els.forEach(el => io.observe(el));
}

/* ================================================================
   HERO PARALLAX
   ================================================================ */
function initHeroParallax() {
  const bg = document.querySelector('.hero__bg');
  if (!bg) return;
  setTimeout(() => bg.classList.add('loaded'), 100);
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    if (y < window.innerHeight * 1.2) {
      bg.style.transform = `scale(1) translateY(${y * 0.2}px)`;
    }
  }, { passive: true });
}

/* ================================================================
   NUMBER COUNTERS
   ================================================================ */
function initCounters() {
  const els = document.querySelectorAll('[data-count]');
  if (!els.length) return;
  const io = new IntersectionObserver((entries) => {
    entries.forEach(({ target, isIntersecting }) => {
      if (isIntersecting) { animateCount(target); io.unobserve(target); }
    });
  }, { threshold: 0.5 });
  els.forEach(el => io.observe(el));
}

function animateCount(el) {
  const target = parseFloat(el.dataset.count);
  const pre    = el.dataset.prefix || '';
  const suf    = el.dataset.suffix || '';
  const dec    = parseInt(el.dataset.dec) || 0;
  const dur    = parseInt(el.dataset.dur) || 1800;
  const t0     = performance.now();
  const tick   = (now) => {
    const p   = Math.min((now - t0) / dur, 1);
    const ease = 1 - Math.pow(1 - p, 3);
    el.textContent = pre + (target * ease).toFixed(dec) + suf;
    if (p < 1) requestAnimationFrame(tick);
    else el.textContent = pre + target.toFixed(dec) + suf;
  };
  requestAnimationFrame(tick);
}

/* ================================================================
   SEVERANCE CALCULATOR
   ================================================================ */
function initCalculator() {
  window.Calc = {
    step: 0,
    next(n) {
      if (n === 1 && !this._v0()) return;
      if (n === 2 && !this._v1()) return;
      if (n === 2) this._compute();
      this._show(n);
    },
    back(n) { this._show(n); },
    reset() {
      ['c-years','c-salary','c-age'].forEach(id => { const el=document.getElementById(id); if(el) el.value=''; });
      ['c-reason','c-position'].forEach(id => { const el=document.getElementById(id); if(el) el.selectedIndex=0; });
      this._show(0);
    },
    _show(n) {
      this.step = n;
      document.querySelectorAll('.form-panel').forEach((p,i) => p.classList.toggle('is-active', i===n));
      document.querySelectorAll('.calc__step-dot').forEach((d,i) => d.classList.toggle('is-active', i<=n));
    },
    _v0() {
      let ok = true;
      [['c-years','Please enter years (0–60).'],['c-salary','Please enter your salary.'],['c-age','Please enter your age (18–80).']]
        .forEach(([id,msg]) => {
          const el=document.getElementById(id), err=document.getElementById(id+'-err');
          const v=parseFloat(el.value);
          const bad=isNaN(v)||v<0||(id==='c-age'&&(v<18||v>80))||(id==='c-years'&&v>60);
          if(err){ err.textContent=msg; err.classList.toggle('show',bad); }
          if(bad) ok=false;
        });
      return ok;
    },
    _v1() {
      let ok = true;
      ['c-reason','c-position'].forEach(id => {
        const el=document.getElementById(id), err=document.getElementById(id+'-err');
        const bad=!el.value;
        if(err) err.classList.toggle('show',bad);
        if(bad) ok=false;
      });
      return ok;
    },
    _compute() {
      const years = parseFloat(document.getElementById('c-years').value)||0;
      const sal   = parseFloat(document.getElementById('c-salary').value)||0;
      const age   = parseFloat(document.getElementById('c-age').value)||0;
      const rsn   = document.getElementById('c-reason').value;
      const pos   = document.getElementById('c-position').value;
      const esaW  = Math.min(Math.max(years,0),8);
      const esaM  = esaW/4.33;
      let mult = {executive:2.0,manager:1.5,professional:1.2,clerical:0.8}[pos]||1.0;
      if(age>=55) mult+=0.5; else if(age>=50) mult+=0.3; else if(age>=45) mult+=0.15;
      if(rsn==='constructive') mult+=0.5;
      if(rsn==='with_cause'){ this._renderComplex(); return; }
      const mo = sal/12;
      const lo = Math.max(esaM, years*0.7);
      const hi = years*mult;
      document.getElementById('r-range').textContent = this._fmt(mo*lo)+' – '+this._fmt(mo*hi);
      document.getElementById('r-esa').textContent   = this._fmt(mo*esaM);
      document.getElementById('r-months').textContent= lo.toFixed(1)+'–'+hi.toFixed(1)+' mos';
      document.getElementById('r-note').textContent  = `Based on ${years} year${years!==1?'s':''} of service, age ${age}, at a ${this._posLabel(pos)} level. This range reflects Ontario ESA minimums plus common law notice entitlements. Higher ranges may apply based on character of employment and market conditions.`;
      document.getElementById('r-complex').style.display='none';
      document.getElementById('r-main').style.display='';
    },
    _renderComplex() {
      document.getElementById('r-main').style.display='none';
      document.getElementById('r-complex').style.display='';
    },
    _fmt: n => '$'+Math.round(n).toLocaleString('en-CA'),
    _posLabel: p => ({executive:'executive/director',manager:'manager/senior',professional:'professional/specialist',clerical:'clerical/admin'}[p]||p)
  };
}

/* ================================================================
   BOOKING MODAL  ★ NEW
   ================================================================ */
function initBooking() {
  const overlay = document.getElementById('booking-overlay');
  const form    = document.getElementById('booking-form');
  if (!overlay || !form) return;

  // Open triggers
  document.querySelectorAll('[data-open-booking]').forEach(el => {
    el.addEventListener('click', e => { e.preventDefault(); openBooking(); });
  });

  // Close triggers
  document.getElementById('booking-close')?.addEventListener('click', closeBooking);
  overlay.addEventListener('click', e => { if (e.target === overlay) closeBooking(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeBooking(); });

  // Form submit
  form.addEventListener('submit', e => {
    e.preventDefault();
    if (!validateBooking()) return;
    submitBooking();
  });

  // Input styling on blur
  form.querySelectorAll('.bf-input, .bf-select, .bf-textarea').forEach(input => {
    input.addEventListener('blur', () => validateField(input));
    input.addEventListener('input', () => {
      const errEl = document.getElementById(input.id + '-err');
      if (errEl) errEl.classList.remove('show');
    });
  });
}

function openBooking() {
  const overlay = document.getElementById('booking-overlay');
  overlay.classList.add('is-open');
  document.body.style.overflow = 'hidden';
  // Reset to form state
  document.getElementById('booking-success').classList.remove('show');
  document.getElementById('booking-form-inner').classList.remove('hide');
  setTimeout(() => overlay.querySelector('.bf-input')?.focus(), 500);
}

function closeBooking() {
  document.getElementById('booking-overlay').classList.remove('is-open');
  document.body.style.overflow = '';
}

function validateField(input) {
  const errEl = document.getElementById(input.id + '-err');
  if (!errEl) return true;
  let msg = '';
  if (input.required && !input.value.trim()) msg = 'This field is required.';
  else if (input.type === 'email' && input.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value)) msg = 'Please enter a valid email.';
  else if (input.type === 'tel' && input.value && !/^[\d\s\-\+\(\)]{7,}$/.test(input.value)) msg = 'Please enter a valid phone number.';
  errEl.textContent = msg;
  errEl.classList.toggle('show', !!msg);
  return !msg;
}

function validateBooking() {
  const form = document.getElementById('booking-form');
  let ok = true;
  form.querySelectorAll('[required]').forEach(input => {
    if (!validateField(input)) ok = false;
  });
  return ok;
}

function submitBooking() {
  const btn = document.getElementById('booking-submit-btn');
  const orig = btn.textContent;
  btn.textContent = 'Sending...';
  btn.disabled = true;

  // Simulate async submit (replace with real API call)
  setTimeout(() => {
    document.getElementById('booking-form-inner').classList.add('hide');
    document.getElementById('booking-success').classList.add('show');
    btn.textContent = orig;
    btn.disabled = false;
  }, 1600);
}

/* ================================================================
   SUBTLE CURSOR DOT
   ================================================================ */
function initCursorDot() {
  if (window.matchMedia('(pointer: coarse)').matches) return;
  const dot = Object.assign(document.createElement('div'), { id: 'cursor-dot' });
  Object.assign(dot.style, {
    position:'fixed', width:'6px', height:'6px', background:'var(--gold)',
    borderRadius:'50%', pointerEvents:'none', zIndex:'9999',
    transform:'translate(-50%,-50%)', transition:'opacity .2s, transform .2s',
    opacity:'0', top:0, left:0
  });
  document.body.appendChild(dot);

  document.addEventListener('mousemove', e => {
    dot.style.left = e.clientX + 'px';
    dot.style.top  = e.clientY + 'px';
    dot.style.opacity = '1';
  });
  document.querySelectorAll('a, button, [role="button"]').forEach(el => {
    el.addEventListener('mouseenter', () => { dot.style.transform='translate(-50%,-50%) scale(3)'; dot.style.opacity='.3'; });
    el.addEventListener('mouseleave', () => { dot.style.transform='translate(-50%,-50%) scale(1)'; dot.style.opacity='1'; });
  });
}

/* ================================================================
   SMOOTH SCROLL
   ================================================================ */
document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="#"]');
  if (!a) return;
  const id = a.getAttribute('href');
  if (!id || id === '#') return;
  const target = document.querySelector(id);
  if (!target) return;
  e.preventDefault();
  const navH = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h-sm')) || 58;
  const top  = target.getBoundingClientRect().top + window.scrollY - navH - 8;
  window.scrollTo({ top, behavior: 'smooth' });
});
