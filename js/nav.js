/* ================================================================
   HARGREAVES & COLE LLP — SHARED NAV COMPONENT
   Injects: top-bar + classic nav + booking modal into #nav-root
   ================================================================ */
(function () {
  'use strict';

  /* ---- Detect current page for active state ---- */
  const page = location.pathname.split('/').pop() || 'index.html';

  const activeClass = (files) =>
    files.some(f => page === f || page === '') ? 'nav-link--active' : '';

  /* ---- NAV HTML ---- */
  const NAV_HTML = `
  <!-- BOOKING MODAL -->
  <div id="booking-overlay" class="booking-overlay" role="dialog" aria-modal="true" aria-label="Book a consultation">
    <div class="booking-panel">
      <div class="booking-sidebar">
        <div class="booking-sidebar__bg" aria-hidden="true"></div>
        <div class="booking-sidebar__content">
          <div class="booking-sidebar__tag">Free Consultation</div>
          <h2 class="booking-sidebar__headline">Your first step starts here.</h2>
          <p class="booking-sidebar__body">Tell us what you're dealing with. We'll match you with the right lawyer and respond within one business hour.</p>
          <div class="booking-sidebar__promise">
            <div class="booking-promise-item"><div class="booking-promise-item__icon">✓</div><div class="booking-promise-item__text"><strong>Free 30-minute consultation</strong> — no commitment, no pressure.</div></div>
            <div class="booking-promise-item"><div class="booking-promise-item__icon">✓</div><div class="booking-promise-item__text"><strong>Speak directly with a partner</strong> — not a call centre.</div></div>
            <div class="booking-promise-item"><div class="booking-promise-item__icon">✓</div><div class="booking-promise-item__text"><strong>Strict confidentiality</strong> — your information never leaves our firm.</div></div>
            <div class="booking-promise-item"><div class="booking-promise-item__icon">✓</div><div class="booking-promise-item__text"><strong>Available by phone, video, or in-person</strong> across 3 GTA locations.</div></div>
          </div>
        </div>
      </div>
      <div class="booking-form-area" style="position:relative;">
        <button id="booking-close" class="booking-form__close" aria-label="Close">✕</button>
        <div id="booking-form-inner">
          <div class="booking-form__header">
            <div class="booking-form__eyebrow">Book a Consultation</div>
            <h3 class="booking-form__title">Let's talk about your situation.</h3>
            <p class="booking-form__subtitle">Fill in the form — we'll confirm your slot within one business hour.</p>
          </div>
          <form id="booking-form" novalidate autocomplete="on">
            <div class="bf-row">
              <div class="bf-group"><label class="bf-label" for="bf-first">First Name <span class="bf-required">*</span></label><input class="bf-input" type="text" id="bf-first" name="firstName" placeholder="James" required autocomplete="given-name"/><span class="f-err" id="bf-first-err"></span></div>
              <div class="bf-group"><label class="bf-label" for="bf-last">Last Name <span class="bf-required">*</span></label><input class="bf-input" type="text" id="bf-last" name="lastName" placeholder="Hargreaves" required autocomplete="family-name"/><span class="f-err" id="bf-last-err"></span></div>
            </div>
            <div class="bf-row">
              <div class="bf-group"><label class="bf-label" for="bf-email">Email <span class="bf-required">*</span></label><input class="bf-input" type="email" id="bf-email" name="email" placeholder="you@email.com" required autocomplete="email"/><span class="f-err" id="bf-email-err"></span></div>
              <div class="bf-group"><label class="bf-label" for="bf-phone">Phone <span class="bf-required">*</span></label><input class="bf-input" type="tel" id="bf-phone" name="phone" placeholder="(416) 000-0000" required autocomplete="tel"/><span class="f-err" id="bf-phone-err"></span></div>
            </div>
            <div class="bf-group">
              <label class="bf-label" for="bf-area">Practice Area <span class="bf-required">*</span></label>
              <div class="bf-select-wrap">
                <select class="bf-select" id="bf-area" name="practiceArea" required>
                  <option value="">Select the area closest to your matter...</option>
                  <option value="employment-employee">Employment Law — I am an employee</option>
                  <option value="employment-employer">Employment Law — I am an employer</option>
                  <option value="wrongful-dismissal">Wrongful or Constructive Dismissal</option>
                  <option value="severance">Severance Package Review</option>
                  <option value="family-divorce">Family Law — Divorce &amp; Separation</option>
                  <option value="family-custody">Family Law — Child Custody &amp; Access</option>
                  <option value="family-support">Family Law — Spousal or Child Support</option>
                  <option value="immigration-pr">Immigration — Permanent Residency</option>
                  <option value="immigration-work">Immigration — Work Permit / Visa</option>
                  <option value="immigration-refugee">Immigration — Refugee or Asylum</option>
                  <option value="commercial">Commercial Dispute or Contract Issue</option>
                  <option value="human-rights">Human Rights Complaint</option>
                  <option value="other">Other / Not Sure</option>
                </select>
              </div>
              <span class="f-err" id="bf-area-err"></span>
            </div>
            <div class="bf-row">
              <div class="bf-group"><label class="bf-label" for="bf-office">Preferred Office</label><div class="bf-select-wrap"><select class="bf-select" id="bf-office" name="office"><option value="">No preference / Virtual</option><option value="toronto">Toronto — Financial District</option><option value="mississauga">Mississauga — City Centre</option><option value="north-york">North York — Yonge &amp; Sheppard</option><option value="virtual">Video Call</option><option value="phone">Phone Only</option></select></div></div>
              <div class="bf-group"><label class="bf-label" for="bf-date">Preferred Date</label><input class="bf-input" type="date" id="bf-date" name="preferredDate"/></div>
            </div>
            <div class="bf-row">
              <div class="bf-group"><label class="bf-label" for="bf-time">Preferred Time</label><div class="bf-select-wrap"><select class="bf-select" id="bf-time" name="preferredTime"><option value="">Any time</option><option value="morning">Morning (8:30–12:00)</option><option value="afternoon">Afternoon (12:00–17:00)</option><option value="late">Late Afternoon (17:00–18:00)</option><option value="saturday">Saturday (9:00–13:00)</option></select></div></div>
              <div class="bf-group"><label class="bf-label" for="bf-source">How Did You Find Us?</label><div class="bf-select-wrap"><select class="bf-select" id="bf-source" name="source"><option value="">Select...</option><option value="google">Google Search</option><option value="referral">Referral</option><option value="lawyer-referral">Lawyer Referral</option><option value="social">Social Media</option><option value="directory">Legal Directory</option><option value="returning">Returning Client</option></select></div></div>
            </div>
            <div class="bf-group"><label class="bf-label" for="bf-message">Briefly Describe Your Situation <span class="bf-required">*</span></label><textarea class="bf-textarea" id="bf-message" name="message" placeholder="In a few sentences, describe what happened and what you hope to resolve." required></textarea><span class="f-err" id="bf-message-err"></span></div>
            <div class="bf-checkbox-group"><input class="bf-checkbox" type="checkbox" id="bf-consent" name="consent" required/><label class="bf-checkbox-label" for="bf-consent">I agree that Hargreaves &amp; Cole LLP may contact me regarding my inquiry. This does not create a lawyer-client relationship. <a href="#">Privacy Policy</a>.</label></div>
            <div class="booking-form__submit-row">
              <button class="btn btn--gold-lg" type="submit" id="booking-submit-btn">Book My Consultation <span class="btn-arrow">→</span></button>
            </div>
            <p style="margin-top:12px; font-family:var(--mono); font-size:10px; color:var(--text-muted);">🔒 Strictly confidential. Protected under solicitor-client privilege.</p>
          </form>
        </div>
        <div id="booking-success" class="booking-success">
          <div class="booking-success__icon">✅</div>
          <h3 class="booking-success__title">You're booked in.</h3>
          <p class="booking-success__body">We'll confirm within one business hour. For urgent matters, call <strong>(416) 300-1800</strong> directly.</p>
          <button class="btn btn--gold" onclick="HC.closeBooking()">Close →</button>
        </div>
      </div>
    </div>
  </div>

  <!-- TOP UTILITY BAR -->
  <div class="nav-topbar" role="complementary" aria-label="Contact information">
    <div class="container nav-topbar__inner">
      <div class="nav-topbar__left">
        <a href="tel:+14163001800" class="nav-topbar__item">
          <span aria-hidden="true">☎</span> (416) 300-1800
        </a>
        <span class="nav-topbar__divider" aria-hidden="true">|</span>
        <span class="nav-topbar__item">Mon–Fri 8:30am – 6:00pm</span>
        <span class="nav-topbar__divider" aria-hidden="true">|</span>
        <a href="index.html#calculator" class="nav-topbar__item nav-topbar__calc">
          <span aria-hidden="true">⚖</span> Free Severance Calculator
        </a>
      </div>
      <div class="nav-topbar__right">
        <button class="nav-topbar__theme" id="theme-toggle" aria-label="Toggle theme" title="Toggle Day / Night">
          <span id="theme-icon">☀️</span>
        </button>
        <a href="#" class="nav-topbar__social" aria-label="LinkedIn">in</a>
        <a href="#" class="nav-topbar__social" aria-label="Twitter">𝕏</a>
        <a href="#" class="nav-topbar__social" aria-label="Facebook">f</a>
      </div>
    </div>
  </div>

  <!-- MAIN HEADER -->
  <header id="site-header" role="banner">
    <div class="container header-inner">

      <!-- Logo -->
      <a href="index.html" class="logo" aria-label="Hargreaves &amp; Cole LLP — Home">
        <div class="logo__mark">H&amp;C</div>
        <div class="logo__text">
          <span class="logo__name">Hargreaves &amp; Cole</span>
          <span class="logo__sub">Barristers &amp; Solicitors · Est. 2006</span>
        </div>
      </a>

      <!-- Classic Nav -->
      <nav class="main-nav" role="navigation" aria-label="Primary">

        <a class="nav-link ${activeClass(['about.html'])}" href="about.html">About</a>

        <a class="nav-link ${activeClass(['team.html'])}" href="team.html">Our Team</a>

        <!-- Services Dropdown -->
        <div class="nav-item--dd" id="nav-services-wrap">
          <button class="nav-link nav-link--dd ${activeClass(['employment.html','family.html','immigration.html','commercial.html'])}" id="nav-services-btn" aria-haspopup="true" aria-expanded="false">
            Services <span class="nav-dd-arrow" aria-hidden="true">▾</span>
          </button>
          <div class="nav-dropdown" id="nav-dropdown" role="menu">
            <div class="nav-dropdown__header">Practice Areas</div>
            <a class="nav-dropdown__link ${activeClass(['employment.html'])}" href="employment.html" role="menuitem">
              <span class="nav-dropdown__icon">⚖</span>
              <span>
                <strong>Employment Law</strong>
                <small>Wrongful dismissal, severance, harassment</small>
              </span>
            </a>
            <a class="nav-dropdown__link ${activeClass(['family.html'])}" href="family.html" role="menuitem">
              <span class="nav-dropdown__icon">🏛</span>
              <span>
                <strong>Family Law</strong>
                <small>Divorce, custody, support &amp; property</small>
              </span>
            </a>
            <a class="nav-dropdown__link ${activeClass(['immigration.html'])}" href="immigration.html" role="menuitem">
              <span class="nav-dropdown__icon">🌐</span>
              <span>
                <strong>Immigration Law</strong>
                <small>PR, work permits, visas &amp; refugee claims</small>
              </span>
            </a>
            <a class="nav-dropdown__link ${activeClass(['commercial.html'])}" href="commercial.html" role="menuitem">
              <span class="nav-dropdown__icon">📋</span>
              <span>
                <strong>Commercial Disputes</strong>
                <small>Contracts, litigation &amp; debt recovery</small>
              </span>
            </a>
            <div class="nav-dropdown__footer">
              <a href="index.html#services" class="nav-dropdown__all">View all services →</a>
            </div>
          </div>
        </div>

        <a class="nav-link ${activeClass(['results.html'])}" href="index.html#outcomes">Results</a>

        <a class="nav-link ${activeClass(['blog.html'])}" href="blog.html">Blog</a>

        <a class="nav-link ${activeClass(['pay.html'])}" href="pay.html">Pay Online</a>

      </nav>

      <!-- Right Cluster -->
      <div class="header-cluster">
        <a href="tel:+14163001800" class="phone-pill" aria-label="Call our office">
          <span class="phone-pill__dot" aria-hidden="true"></span>
          (416) 300-1800
        </a>
        <button class="btn btn--gold" data-open-booking id="header-book-btn">Book Now</button>
      </div>

      <!-- Hamburger -->
      <button class="hamburger" id="hamburger" aria-label="Open menu" aria-expanded="false">
        <span class="hamburger__bar"></span>
        <span class="hamburger__bar"></span>
        <span class="hamburger__bar"></span>
      </button>

    </div><!-- /.header-inner -->

    <!-- Classic underline bar -->
    <div class="header-rule" aria-hidden="true"></div>
  </header>

  <!-- MOBILE NAV -->
  <nav class="mobile-nav" id="mobile-nav" aria-label="Mobile navigation">
    <a class="mob-link" href="about.html">About <span>→</span></a>
    <a class="mob-link" href="team.html">Our Team <span>→</span></a>
    <div class="mob-link mob-link--parent" id="mob-services-toggle">
      Services <span>▾</span>
    </div>
    <div class="mob-submenu" id="mob-submenu">
      <a class="mob-sublink" href="employment.html">Employment Law</a>
      <a class="mob-sublink" href="family.html">Family Law</a>
      <a class="mob-sublink" href="immigration.html">Immigration Law</a>
      <a class="mob-sublink" href="commercial.html">Commercial Disputes</a>
    </div>
    <a class="mob-link" href="index.html#outcomes">Results</a>
    <a class="mob-link" href="blog.html">Blog</a>
    <a class="mob-link" href="pay.html">Pay Online</a>
    <a class="mob-link" href="index.html#calculator">⚖ Calculator</a>
    <div class="mob-cta">
      <button class="btn btn--gold-lg" data-open-booking style="width:100%;justify-content:center;">Book a Consultation →</button>
      <a href="tel:+14163001800" class="btn btn--outline" style="width:100%;justify-content:center;">(416) 300-1800</a>
    </div>
  </nav>
  `;

  /* ---- Inject ---- */
  const root = document.getElementById('nav-root');
  if (root) root.innerHTML = NAV_HTML;

  /* ---- Run inits after DOM update ---- */
  window.HC = window.HC || {};
  initTheme();
  initStickyHeader();
  initServicesDropdown();
  initMobileNav();
  initBooking();
  initSmoothScroll();
  initScrollReveal();
  initCursorDot();
  // Page-specific
  if (document.getElementById('hero-bg'))   initHeroParallax();
  if (document.querySelector('[data-count]')) initCounters();
  if (document.getElementById('panel-0'))   initCalculator();

  /* ==============================================================
     THEME
     ============================================================== */
  function initTheme() {
    const html  = document.documentElement;
    const saved = localStorage.getItem('hc-theme') || 'dark';
    applyTheme(saved);
    document.addEventListener('click', e => {
      if (e.target.closest('#theme-toggle')) {
        const next = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        applyTheme(next);
        localStorage.setItem('hc-theme', next);
      }
    });
    function applyTheme(t) {
      html.setAttribute('data-theme', t);
      const icon = document.getElementById('theme-icon');
      if (icon) icon.textContent = t === 'light' ? '🌙' : '☀️';
    }
  }

  /* ==============================================================
     STICKY HEADER
     ============================================================== */
  function initStickyHeader() {
    const header = document.getElementById('site-header');
    if (!header) return;
    const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 50);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ==============================================================
     SERVICES DROPDOWN (classic hover + click)
     ============================================================== */
  function initServicesDropdown() {
    const wrap  = document.getElementById('nav-services-wrap');
    const btn   = document.getElementById('nav-services-btn');
    const dd    = document.getElementById('nav-dropdown');
    if (!wrap || !dd) return;

    let closeTimer = null;

    const open = () => {
      clearTimeout(closeTimer);
      dd.classList.add('is-open');
      btn && btn.setAttribute('aria-expanded', 'true');
    };
    const close = () => {
      closeTimer = setTimeout(() => {
        dd.classList.remove('is-open');
        btn && btn.setAttribute('aria-expanded', 'false');
      }, 120);
    };

    wrap.addEventListener('mouseenter', open);
    wrap.addEventListener('mouseleave', close);
    dd.addEventListener('mouseenter', () => clearTimeout(closeTimer));
    dd.addEventListener('mouseleave', close);
    btn && btn.addEventListener('click', () => dd.classList.contains('is-open') ? close() : open());

    document.addEventListener('click', e => {
      if (!wrap.contains(e.target)) { dd.classList.remove('is-open'); btn && btn.setAttribute('aria-expanded','false'); }
    });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') { dd.classList.remove('is-open'); btn && btn.setAttribute('aria-expanded','false'); }
    });
  }

  /* ==============================================================
     MOBILE NAV
     ============================================================== */
  function initMobileNav() {
    const burger  = document.getElementById('hamburger');
    const nav     = document.getElementById('mobile-nav');
    const svcToggle = document.getElementById('mob-services-toggle');
    const svcSub  = document.getElementById('mob-submenu');
    if (!burger || !nav) return;

    burger.addEventListener('click', () => {
      const o = burger.classList.toggle('is-open');
      nav.classList.toggle('is-open', o);
      burger.setAttribute('aria-expanded', o);
      document.body.style.overflow = o ? 'hidden' : '';
    });

    svcToggle && svcToggle.addEventListener('click', () => {
      svcSub && svcSub.classList.toggle('is-open');
      svcToggle.classList.toggle('is-open');
    });

    nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      burger.classList.remove('is-open');
      nav.classList.remove('is-open');
      burger.setAttribute('aria-expanded', false);
      document.body.style.overflow = '';
    }));
  }

  /* ==============================================================
     BOOKING MODAL
     ============================================================== */
  function initBooking() {
    const overlay = document.getElementById('booking-overlay');
    const form    = document.getElementById('booking-form');
    if (!overlay) return;

    document.addEventListener('click', e => {
      if (e.target.closest('[data-open-booking]')) { e.preventDefault(); HC.openBooking(); }
      if (e.target === overlay) HC.closeBooking();
      if (e.target.closest('#booking-close')) HC.closeBooking();
    });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') HC.closeBooking(); });
    form && form.addEventListener('submit', e => { e.preventDefault(); if (validateBooking()) submitBooking(); });
    form && form.querySelectorAll('.bf-input, .bf-select, .bf-textarea').forEach(input => {
      input.addEventListener('blur', () => validateField(input));
      input.addEventListener('input', () => { const el=document.getElementById(input.id+'-err'); if(el) el.classList.remove('show'); });
    });
  }

  HC.openBooking = function() {
    const o = document.getElementById('booking-overlay');
    if (!o) return;
    o.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    document.getElementById('booking-success').classList.remove('show');
    document.getElementById('booking-form-inner').classList.remove('hide');
    setTimeout(() => document.querySelector('.bf-input')?.focus(), 400);
  };
  HC.closeBooking = function() {
    const o = document.getElementById('booking-overlay');
    if (o) o.classList.remove('is-open');
    document.body.style.overflow = '';
  };

  function validateField(input) {
    const err = document.getElementById(input.id+'-err');
    if (!err) return true;
    let msg = '';
    if (input.required && !input.value.trim()) msg = 'Required.';
    else if (input.type==='email' && input.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value)) msg = 'Invalid email.';
    else if (input.type==='tel' && input.value && !/^[\d\s\-\+\(\)]{7,}$/.test(input.value)) msg = 'Invalid phone.';
    err.textContent = msg; err.classList.toggle('show', !!msg);
    return !msg;
  }
  function validateBooking() {
    let ok = true;
    const form = document.getElementById('booking-form');
    form && form.querySelectorAll('[required]').forEach(i => { if (!validateField(i)) ok = false; });
    return ok;
  }
  function submitBooking() {
    const btn = document.getElementById('booking-submit-btn');
    const orig = btn.innerHTML;
    btn.innerHTML = 'Sending...'; btn.disabled = true;
    setTimeout(() => {
      document.getElementById('booking-form-inner').classList.add('hide');
      document.getElementById('booking-success').classList.add('show');
      btn.innerHTML = orig; btn.disabled = false;
    }, 1600);
  }

  /* ==============================================================
     SMOOTH SCROLL
     ============================================================== */
  function initSmoothScroll() {
    document.addEventListener('click', e => {
      const a = e.target.closest('a[href*="#"]');
      if (!a) return;
      const href = a.getAttribute('href');
      const hash = href.includes('#') ? href.split('#')[1] : null;
      if (!hash) return;
      // If same page, smooth scroll; if different page, let browser handle
      const target = document.getElementById(hash);
      if (target && (href.startsWith('#') || href.startsWith('index.html#'))) {
        e.preventDefault();
        const navH = 130; // topbar + header
        const top = target.getBoundingClientRect().top + window.scrollY - navH;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  }

  /* ==============================================================
     SCROLL REVEAL
     ============================================================== */
  function initScrollReveal() {
    const els = document.querySelectorAll('.reveal');
    if (!els.length) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach(({ target, isIntersecting }) => {
        if (isIntersecting) { target.classList.add('is-visible'); io.unobserve(target); }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
    els.forEach(el => io.observe(el));
  }

  /* ==============================================================
     HERO PARALLAX
     ============================================================== */
  function initHeroParallax() {
    const bg = document.querySelector('.hero__bg');
    if (!bg) return;
    setTimeout(() => bg.classList.add('loaded'), 80);
    window.addEventListener('scroll', () => {
      if (window.scrollY < window.innerHeight * 1.2)
        bg.style.transform = `scale(1) translateY(${window.scrollY * 0.2}px)`;
    }, { passive: true });
  }

  /* ==============================================================
     NUMBER COUNTERS
     ============================================================== */
  function initCounters() {
    const els = document.querySelectorAll('[data-count]');
    const io = new IntersectionObserver((entries) => {
      entries.forEach(({ target, isIntersecting }) => { if (isIntersecting) { animateCount(target); io.unobserve(target); } });
    }, { threshold: 0.5 });
    els.forEach(el => io.observe(el));
  }
  function animateCount(el) {
    const target=parseFloat(el.dataset.count), pre=el.dataset.prefix||'', suf=el.dataset.suffix||'', dec=parseInt(el.dataset.dec)||0, dur=parseInt(el.dataset.dur)||1800, t0=performance.now();
    const tick=(now)=>{const p=Math.min((now-t0)/dur,1),ease=1-Math.pow(1-p,3);el.textContent=pre+(target*ease).toFixed(dec)+suf;if(p<1)requestAnimationFrame(tick);else el.textContent=pre+target.toFixed(dec)+suf;};
    requestAnimationFrame(tick);
  }

  /* ==============================================================
     CALCULATOR
     ============================================================== */
  function initCalculator() {
    window.Calc = {
      step:0,
      next(n){if(n===1&&!this._v0())return;if(n===2&&!this._v1())return;if(n===2)this._compute();this._show(n);},
      back(n){this._show(n);},
      reset(){['c-years','c-salary','c-age'].forEach(id=>{const e=document.getElementById(id);if(e)e.value='';});['c-reason','c-position'].forEach(id=>{const e=document.getElementById(id);if(e)e.selectedIndex=0;});this._show(0);},
      _show(n){this.step=n;document.querySelectorAll('.form-panel').forEach((p,i)=>p.classList.toggle('is-active',i===n));document.querySelectorAll('.calc__step-dot').forEach((d,i)=>d.classList.toggle('is-active',i<=n));},
      _v0(){let ok=true;[['c-years','Valid years required.'],['c-salary','Valid salary required.'],['c-age','Age 18–80 required.']].forEach(([id,msg])=>{const el=document.getElementById(id),err=document.getElementById(id+'-err');if(!el)return;const v=parseFloat(el.value);const bad=isNaN(v)||v<0||(id==='c-age'&&(v<18||v>80));if(err){err.textContent=msg;err.classList.toggle('show',bad);}if(bad)ok=false;});return ok;},
      _v1(){let ok=true;['c-reason','c-position'].forEach(id=>{const el=document.getElementById(id),err=document.getElementById(id+'-err');if(!el)return;const bad=!el.value;if(err)err.classList.toggle('show',bad);if(bad)ok=false;});return ok;},
      _compute(){const years=parseFloat(document.getElementById('c-years').value)||0,sal=parseFloat(document.getElementById('c-salary').value)||0,age=parseFloat(document.getElementById('c-age').value)||0,rsn=document.getElementById('c-reason').value,pos=document.getElementById('c-position').value;const esaW=Math.min(Math.max(years,0),8),esaM=esaW/4.33;let mult={executive:2.0,manager:1.5,professional:1.2,clerical:0.8}[pos]||1.0;if(age>=55)mult+=0.5;else if(age>=50)mult+=0.3;else if(age>=45)mult+=0.15;if(rsn==='constructive')mult+=0.5;if(rsn==='with_cause'){this._renderComplex();return;}const mo=sal/12,lo=Math.max(esaM,years*0.7),hi=years*mult;document.getElementById('r-range').textContent=this._fmt(mo*lo)+' – '+this._fmt(mo*hi);document.getElementById('r-esa').textContent=this._fmt(mo*esaM);document.getElementById('r-months').textContent=lo.toFixed(1)+'–'+hi.toFixed(1)+' mos';document.getElementById('r-note').textContent=`Based on ${years} year${years!==1?'s':''} of service at age ${age}. Reflects Ontario ESA minimums and common law notice. Individual factors may increase this range.`;document.getElementById('r-complex').style.display='none';document.getElementById('r-main').style.display='';},
      _renderComplex(){document.getElementById('r-main').style.display='none';document.getElementById('r-complex').style.display='';},
      _fmt:n=>'$'+Math.round(n).toLocaleString('en-CA')
    };
  }

  /* ==============================================================
     CURSOR DOT
     ============================================================== */
  function initCursorDot() {
    if (window.matchMedia('(pointer: coarse)').matches) return;
    const dot = Object.assign(document.createElement('div'),{id:'cursor-dot'});
    Object.assign(dot.style,{position:'fixed',width:'6px',height:'6px',background:'var(--gold)',borderRadius:'50%',pointerEvents:'none',zIndex:'9999',transform:'translate(-50%,-50%)',transition:'opacity .2s, transform .2s',opacity:'0',top:0,left:0});
    document.body.appendChild(dot);
    document.addEventListener('mousemove',e=>{dot.style.left=e.clientX+'px';dot.style.top=e.clientY+'px';dot.style.opacity='1';});
    document.querySelectorAll('a,button,[role="button"]').forEach(el=>{el.addEventListener('mouseenter',()=>{dot.style.transform='translate(-50%,-50%) scale(3)';dot.style.opacity='.3';});el.addEventListener('mouseleave',()=>{dot.style.transform='translate(-50%,-50%) scale(1)';dot.style.opacity='1';});});
  }

})();
