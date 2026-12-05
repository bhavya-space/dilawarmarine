(function () {
  var TAXONOMY = {
    'Engine Parts': ['2-Stroke Engine Parts', '4-Stroke Engine Parts', 'Crankshaft', 'Piston & Liners', 'Main Engine', 'Engine Spares (General)', 'Cylinder Heads & Valves', 'Fuel Injection Parts'],
    'Ship Machinery': ['Turbo Charger', 'Air Compressor', 'Purifier & Separator', 'Hydraulics (Pumps & Motors)', 'Refrigeration Compressor', 'Pumps', 'Winch & Heavy Duty Winch', 'Boiler', 'Heat Exchanger', 'Air Conditioning', 'Other Ship Machinery'],
    'Automation Parts': ['AVR', 'Relay', 'Control Module', 'PLC Controller / Module', 'Engine Monitoring', 'Sensor', 'Indicator', 'Pressure Transmitter', 'Power Relay Generator Control', 'Water Level Switch', 'Thermal Receipt Printer', 'Main Engine Safety System', 'Main Engine Telegraph', 'Navigation & Bridge Electronics'],
    'Engine & Generator Set': ['Generator', 'Engine', 'Wartsila', 'Daihatsu', 'Caterpillar', 'Mitsubishi', 'Yanmar', 'Cummins', 'MAN B&W', 'Sulzer', 'Other Make'],
    'Other': ['General Marine Inquiry', 'Class-Certified Inspection & Testing', 'Fleet / Shipyard Supply']
  };

  var COUNTRIES = [
    'India', 'United Arab Emirates', 'Singapore', 'Greece', 'United Kingdom', 'United States',
    'Germany', 'Netherlands', 'Norway', 'Denmark', 'Japan', 'South Korea', 'China', 'Turkey',
    'Cyprus', 'Malta', 'Panama', 'Liberia', 'Marshall Islands', 'Bahamas', 'Saudi Arabia',
    'Qatar', 'Oman', 'Bahrain', 'Kuwait', 'Egypt', 'Nigeria', 'South Africa', 'Indonesia',
    'Malaysia', 'Thailand', 'Vietnam', 'Philippines', 'Bangladesh', 'Sri Lanka', 'Australia',
    'New Zealand', 'Brazil', 'Canada', 'France', 'Italy', 'Spain', 'Portugal', 'Poland',
    'Romania', 'Croatia', 'Ukraine', 'Belgium', 'Sweden', 'Finland', 'Switzerland', 'Hong Kong',
    'Taiwan', 'Mexico', 'Chile', 'Argentina', 'Colombia', 'Peru', 'Other'
  ];

  // 1. Sticky Header + Scroll-to-Top button
  var nav = document.getElementById('site-nav');
  var toTop = document.getElementById('to-top');
  var ticking = false;

  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      var y = window.scrollY || window.pageYOffset;
      if (nav) nav.classList.toggle('is-sticky', y > 40);
      if (toTop) toTop.classList.toggle('is-visible', y > 320);
      ticking = false;
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  if ((window.scrollY || window.pageYOffset) > 40) onScroll();

  if (toTop) {
    toTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Smooth anchor scrolling with sticky header offset & zero #hash in URL
  function smoothScrollToId(id) {
    if (!id) return false;
    var target = document.getElementById(id);
    if (!target) return false;
    var headerHeight = nav ? nav.offsetHeight : 72;
    var y = target.getBoundingClientRect().top + (window.scrollY || window.pageYOffset) - headerHeight - 12;
    window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
    return true;
  }

  document.addEventListener('click', function (e) {
    var link = e.target && e.target.closest ? e.target.closest('a[href]') : null;
    if (!link) return;
    var href = link.getAttribute('href') || '';
    if (!href || href.indexOf('#') === -1 || href.indexOf('mailto:') === 0 || href.indexOf('tel:') === 0) return;
    var id = '';
    if (href.charAt(0) === '#' && href.length > 1) {
      id = href.slice(1);
    } else {
      try {
        var resolved = new URL(href, window.location.href);
        var curPath = window.location.pathname.replace(/index\.html$/, '');
        var tgtPath = resolved.pathname.replace(/index\.html$/, '');
        if (resolved.origin === window.location.origin && curPath === tgtPath && resolved.hash.length > 1) {
          id = decodeURIComponent(resolved.hash.slice(1));
        }
      } catch (err) {}
    }
    if (id && smoothScrollToId(id)) {
      e.preventDefault();
      if (drawer && !drawer.hidden) setDrawer(false);
    }
  });

  if (window.location.hash && window.location.hash.length > 1) {
    var initHash = window.location.hash.slice(1);
    setTimeout(function () {
      if (smoothScrollToId(initHash) && window.history && history.replaceState) {
        history.replaceState(null, '', window.location.pathname + window.location.search);
      }
    }, 60);
  }

  // 2. Hover-Safe Dropdown Menu
  var dropdown = document.querySelector('[data-dropdown]');
  var dropBtn = dropdown ? dropdown.querySelector('.dropdown-trigger') : null;
  var closeTimer = null;

  function openDropdown() {
    if (!dropdown || !dropBtn) return;
    clearTimeout(closeTimer);
    dropdown.classList.add('is-open');
    dropBtn.setAttribute('aria-expanded', 'true');
  }

  function closeDropdown(delayMs) {
    if (!dropdown || !dropBtn) return;
    clearTimeout(closeTimer);
    if (delayMs > 0) {
      closeTimer = setTimeout(function () {
        dropdown.classList.remove('is-open');
        dropBtn.setAttribute('aria-expanded', 'false');
      }, delayMs);
    } else {
      dropdown.classList.remove('is-open');
      dropBtn.setAttribute('aria-expanded', 'false');
    }
  }

  if (dropdown && dropBtn) {
    dropdown.addEventListener('mouseenter', openDropdown);
    dropdown.addEventListener('mouseleave', function () { closeDropdown(180); });
    dropBtn.addEventListener('click', function (e) {
      e.preventDefault();
      if (dropdown.classList.contains('is-open')) closeDropdown(0);
      else openDropdown();
    });
    document.addEventListener('click', function (e) {
      if (!dropdown.contains(e.target)) closeDropdown(0);
    });
  }

  // 3. Mobile Drawer
  var menuBtn = document.getElementById('mobile-menu-toggle');
  var closeBtn = document.getElementById('mobile-menu-close');
  var drawer = document.getElementById('mobile-drawer');

  function setDrawer(open) {
    if (!drawer || !menuBtn) return;
    drawer.hidden = !open;
    menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    document.body.style.overflow = open ? 'hidden' : '';
    if (open && closeBtn) closeBtn.focus();
  }

  if (menuBtn) menuBtn.addEventListener('click', function () { setDrawer(true); });
  if (closeBtn) closeBtn.addEventListener('click', function () { setDrawer(false); });
  if (drawer) {
    drawer.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { setDrawer(false); });
    });
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      if (drawer && !drawer.hidden) setDrawer(false);
      closeDropdown(0);
    }
  });

  // 4. Render Active Social Links from window.DILAWAR_CONFIG (deferred off critical path)
  var cfg = window.DILAWAR_CONFIG || {};
  function renderFooterSocials() {
    var socialHost = document.getElementById('footer-socials');
    if (!socialHost || !Array.isArray(cfg.socials) || socialHost.childElementCount > 0) return;
    var icons = {
      whatsapp: '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2a9.94 9.94 0 00-8.49 15.16L2 22l5-1.47A9.94 9.94 0 1012.04 2m5.81 14.07c-.24.69-1.42 1.32-1.95 1.4-.5.07-1.14.1-1.84-.12-.43-.14-.98-.32-1.68-.62-2.96-1.28-4.89-4.26-5.04-4.46-.15-.2-1.2-1.6-1.2-3.05 0-1.45.76-2.16 1.03-2.46.27-.3.59-.37.78-.37h.56c.18 0 .42-.07.66.5.24.58.84 2.04.91 2.19.07.15.12.32.02.52-.1.2-.15.32-.3.49-.15.17-.31.38-.44.51-.15.15-.3.31-.13.61.17.3.77 1.27 1.66 2.06 1.14 1.02 2.1 1.33 2.4 1.48.3.15.47.12.64-.07.17-.2.74-.86.94-1.15.2-.3.4-.25.67-.15.27.1 1.72.81 2.02.96.3.15.49.22.56.34.07.12.07.7-.17 1.39z"/></svg>',
      linkedin: '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19 3a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h14m-.5 15.5v-5.3a3.26 3.26 0 00-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 011.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 001.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 00-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/></svg>',
      instagram: '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 01-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 017.8 2m-.2 2A3.6 3.6 0 004 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 003.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 011.25 1.25A1.25 1.25 0 0117.25 8 1.25 1.25 0 0116 6.75a1.25 1.25 0 011.25-1.25M12 7a5 5 0 015 5 5 5 0 01-5 5 5 5 0 01-5-5 5 5 0 015-5m0 2a3 3 0 00-3 3 3 3 0 003 3 3 3 0 003-3 3 3 0 00-3-3z"/></svg>',
      facebook: '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.04c-5.5 0-10 4.49-10 10.02 0 5 3.66 9.15 8.44 9.9v-7H7.9v-2.9h2.54V9.85c0-2.51 1.49-3.89 3.78-3.89 1.09 0 2.23.19 2.23.19v2.47h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.78l-.45 2.9h-2.33v7a10 10 0 008.44-9.9c0-5.53-4.5-10.02-10-10.02z"/></svg>'
    };
    socialHost.innerHTML = cfg.socials
      .filter(function (s) { return s.url && s.url.trim().length > 0; })
      .map(function (s) {
        return '<a href="' + s.url + '" target="_blank" rel="noopener noreferrer" class="social-pill" aria-label="' + s.label + '">' + (icons[s.id] || '') + '<span>' + s.label + '</span></a>';
      }).join('');
  }
  if ('requestIdleCallback' in window) {
    requestIdleCallback(renderFooterSocials, { timeout: 1500 });
  } else {
    setTimeout(renderFooterSocials, 120);
  }

  // 5. Quote Form + Enquire Category Prefill + Google Sheet Save + WhatsApp Redirect
  function fillSubs(subSel, cat, preferred) {
    if (!subSel) return;
    var list = TAXONOMY[cat] || ['General Marine Inquiry'];
    var frag = document.createDocumentFragment();
    list.forEach(function (item) {
      var opt = document.createElement('option');
      opt.value = item;
      opt.textContent = item;
      if (preferred && item === preferred) opt.selected = true;
      frag.appendChild(opt);
    });
    subSel.replaceChildren(frag);
  }

  var form = document.querySelector('[data-quote-form]');
  if (form) {
    var countrySel = form.querySelector('select[name="country"]');
    var catSel = form.querySelector('select[name="product_category"]');
    var subSel = form.querySelector('select[name="product_subcategory"]');
    var statusBox = form.querySelector('[data-form-status]');
    var submitBtn = form.querySelector('[data-submit-btn]');

    function ensureCountries() {
      if (!countrySel || countrySel.dataset.loaded) return;
      countrySel.dataset.loaded = '1';
      var current = countrySel.value || 'India';
      var frag = document.createDocumentFragment();
      COUNTRIES.forEach(function (c) {
        var opt = document.createElement('option');
        opt.value = c;
        opt.textContent = c;
        if (c === current) opt.selected = true;
        frag.appendChild(opt);
      });
      countrySel.replaceChildren(frag);
    }
    if (countrySel) {
      ['focus', 'pointerdown', 'keydown'].forEach(function (ev) {
        countrySel.addEventListener(ev, ensureCountries, { once: true, passive: true });
      });
    }

    function ensureSubs() {
      if (!subSel || !catSel || subSel.dataset.loaded) return;
      subSel.dataset.loaded = '1';
      var defaultSub = subSel.getAttribute('data-default-sub') || subSel.value;
      fillSubs(subSel, catSel.value, defaultSub);
    }
    if (subSel && catSel) {
      ['focus', 'pointerdown', 'keydown'].forEach(function (ev) {
        subSel.addEventListener(ev, ensureSubs, { once: true, passive: true });
      });
    }
    if (catSel) {
      catSel.addEventListener('change', function () {
        if (subSel) subSel.dataset.loaded = '1';
        fillSubs(subSel, catSel.value);
      });
    }

    document.querySelectorAll('[data-enquire-category]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var cat = btn.getAttribute('data-enquire-category');
        var sub = btn.getAttribute('data-enquire-subcategory');
        var label = btn.getAttribute('data-enquire-label');
        smoothScrollToId('quote');
        if (cat && catSel && TAXONOMY[cat]) {
          catSel.value = cat;
          if (subSel) subSel.dataset.loaded = '1';
          fillSubs(subSel, cat, sub);
        }
        var msgEl = form.querySelector('textarea[name="message"]');
        if (msgEl && label) {
          msgEl.value = 'Enquiring about: ' + label + '. Please share availability, condition, and quotation.';
        }
        var nameInp = form.querySelector('input[name="name"]');
        if (nameInp) nameInp.focus({ preventScroll: true });
      });
    });

    function setErr(name, msg) {
      var inp = form.querySelector('[name="' + name + '"]');
      var err = form.querySelector('[data-error-for="' + name + '"]');
      if (inp) inp.setAttribute('aria-invalid', msg ? 'true' : 'false');
      if (err) err.textContent = msg;
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!statusBox || !submitBtn) return;
      statusBox.hidden = true;
      statusBox.className = 'form-status';

      var fd = new FormData(form);
      // Honeypot check
      if (fd.get('botcheck')) return;

      var nameVal = (form.querySelector('[name="name"]').value || '').trim();
      var emailVal = (form.querySelector('[name="email"]').value || '').trim();
      var phoneVal = (form.querySelector('[name="phone"]').value || '').trim();
      var ok = true;

      setErr('name', nameVal.length >= 2 ? '' : 'Please enter your full name.');
      if (nameVal.length < 2) ok = false;
      var emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal);
      setErr('email', emailOk ? '' : 'Please enter a valid email address.');
      if (!emailOk) ok = false;
      var phoneOk = phoneVal.replace(/[^\d+]/g, '').length >= 6;
      setErr('phone', phoneOk ? '' : 'Please enter a valid contact number.');
      if (!phoneOk) ok = false;
      if (!ok) return;

      var category = String(fd.get('product_category') || '');
      var subcategory = String(fd.get('product_subcategory') || '');
      var chosenProduct = subcategory ? category + ' - ' + subcategory : category;
      var country = String(fd.get('country') || '');
      var message = String(fd.get('message') || '').trim();
      var subject = 'New Quote Request - Dilawar Marine - ' + chosenProduct;

      var waText = [
        '*New Quote Request — Dilawar Marine*',
        'Name: ' + nameVal,
        'Email: ' + emailVal,
        'Phone: ' + phoneVal,
        'Country: ' + country,
        'Category: ' + category,
        'Equipment: ' + (subcategory || 'General'),
        message ? 'Details: ' + message : '',
        'Source: ' + window.location.href
      ].filter(Boolean).join('\n');

      var waBase = cfg.whatsappBase || 'https://wa.me/919825205024';
      var waUrl = waBase + '?text=' + encodeURIComponent(waText);
      var salesEmail = (cfg.emails && cfg.emails[0]) || 'sales@dilawarmarine.com';
      var mailUrl = 'mailto:' + salesEmail + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(waText);

      var payload = {
        timestamp: new Date().toISOString(),
        name: nameVal,
        email: emailVal,
        phone: phoneVal,
        country: country,
        category: category,
        subcategory: subcategory,
        chosen_product: chosenProduct,
        message: message || 'Requesting quotation and availability.',
        page_url: window.location.href
      };

      // 1. Open WhatsApp synchronously in a new tab (within user gesture so popup blockers don't block it)
      var opened = null;
      if (cfg.redirectToWhatsapp !== false) {
        opened = window.open(waUrl, '_blank', 'noopener,noreferrer');
      }

      statusBox.hidden = false;
      statusBox.classList.add('is-success');
      statusBox.innerHTML =
        '<strong>' + (opened ? 'Saving enquiry &amp; opening WhatsApp in a new tab...' : 'Saving enquiry... Click below to open WhatsApp:') + '</strong>' +
        '<div class="fallback-links">' +
        '<a class="fallback-btn" href="' + waUrl + '" target="_blank" rel="noopener noreferrer">Open WhatsApp in New Tab →</a>' +
        '<a class="fallback-btn" href="' + mailUrl + '">Send via Email App</a>' +
        '</div>';

      // 2. Save enquiry to Google Sheet (standard CORS fetch — no keepalive so Google's 302 redirect succeeds!)
      var sheetUrl = (cfg.sheetsWebhookUrl || '').trim();
      if (sheetUrl) {
        fetch(sheetUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify(payload)
        })
          .then(function (r) { return r.json(); })
          .then(function (res) {
            var strong = statusBox.querySelector('strong');
            if (strong && res && res.ok) {
              strong.textContent = opened
                ? '✓ Enquiry saved to Excel/Sheet & WhatsApp opened in a new tab.'
                : '✓ Enquiry saved to Excel/Sheet! Click below to open WhatsApp:';
            }
          })
          .catch(function (err) {
            console.error('Sheet save error:', err);
          });
      }

      // 3. Optional parallel email copy via Web3Forms if configured
      var accessKey = (cfg.web3formsKey || '').trim();
      if (accessKey) {
        fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            access_key: accessKey,
            subject: subject,
            from_name: nameVal,
            replyto: emailVal,
            botcheck: false,
            name: nameVal,
            email: emailVal,
            phone: phoneVal,
            country: country,
            product_category: category,
            product_subcategory: subcategory,
            chosen_product: chosenProduct,
            page_url: window.location.href,
            message: payload.message
          })
        }).catch(function () {});
      }

      form.reset();
      if (catSel) fillSubs(subSel, catSel.value);
    });
  }

  // 6. Click-to-Load Interactive Map Facade
  var mapWrap = document.querySelector('[data-map-facade]');
  var loadMapBtn = document.querySelector('[data-load-map]');
  if (mapWrap && loadMapBtn) {
    loadMapBtn.addEventListener('click', function () {
      var src = mapWrap.getAttribute('data-map-src');
      if (!src) return;
      var iframe = document.createElement('iframe');
      iframe.src = src;
      iframe.title = 'Dilawar Export Company Alang Warehouse Google Map';
      iframe.loading = 'lazy';
      iframe.referrerPolicy = 'no-referrer-when-downgrade';
      iframe.allowFullscreen = true;
      mapWrap.innerHTML = '';
      mapWrap.appendChild(iframe);
    });
  }
})();
