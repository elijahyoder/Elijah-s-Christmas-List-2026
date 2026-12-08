/* ==========================================================================
   MAIN SITE: categories, item lists, countdown, joke tabs.
   The items themselves live in items.js — edit that file, not this one.
   ========================================================================== */
(function () {
  'use strict';

  var CATEGORIES = ['Tools', 'Home', 'Needs', 'Food', 'Fun', 'My Love'];
  var ALIASES = { hobbies: 'Fun', hobby: 'Fun', need: 'Needs', tool: 'Tools', mylove: 'My Love', love: 'My Love' };
  var ICONS = {
    Tools: '  _____\n |_____|==\n   | |',
    Home:  '    /\\\n   /  \\\n  |_[]_|',
    Needs: '  _||_\n |    |\n |____|',
    Food:  '  .--.\n (____)\n  \\__/',
    Fun:   '    o\n   /|\n  /_|___',
    'My Love': ' _   _\n( `v\' )\n `._.\''
  };
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function $(id) { return document.getElementById(id); }

  /* ----------------------------- LOAD ITEMS ----------------------------- */
  function normalizeCategory(raw) {
    var c = String(raw || '').trim();
    var lower = c.toLowerCase();
    if (ALIASES[lower.replace(/\s+/g, '')]) return ALIASES[lower.replace(/\s+/g, '')];
    if (ALIASES[lower]) return ALIASES[lower];
    for (var i = 0; i < CATEGORIES.length; i++) if (CATEGORIES[i].toLowerCase() === lower) return CATEGORIES[i];
    return c ? c.charAt(0).toUpperCase() + c.slice(1) : 'Other';
  }

  var data = null; // { categories: [...], byCat: { Tools: [...] } }
  function loadItems() {
    if (typeof ITEMS === 'undefined' || !Array.isArray(ITEMS)) return null;
    var byCat = {}, cats = CATEGORIES.slice();
    CATEGORIES.forEach(function (c) { byCat[c] = []; });
    ITEMS.forEach(function (it) {
      if (!it) return;
      var cat = normalizeCategory(it.category);
      if (!byCat[cat]) { byCat[cat] = []; cats.push(cat); }
      byCat[cat].push({ name: String(it.name || '(unnamed item)').trim(), link: String(it.link || '').trim(), price: String(it.price || '').trim() });
    });
    return { categories: cats, byCat: byCat };
  }

  function slug(cat) { return cat.toLowerCase().replace(/[^a-z0-9]+/g, '-'); }
  function pad(n) { return (n < 10 ? '0' : '') + n; }

  /* ------------------------------ RENDER ------------------------------ */
  function renderCategories() {
    var grid = $('cat-grid');
    grid.textContent = '';
    data.categories.forEach(function (cat) {
      var count = data.byCat[cat].length;
      var a = document.createElement('a');
      a.className = 'cat-btn';
      a.href = '#/' + slug(cat);
      var icon = document.createElement('span');
      icon.className = 'cat-icon';
      icon.setAttribute('aria-hidden', 'true');
      icon.textContent = ICONS[cat] || '  [?]';
      var name = document.createElement('span');
      name.className = 'cat-name';
      name.textContent = cat.toUpperCase();
      var c = document.createElement('span');
      c.className = 'cat-count';
      c.textContent = pad(count) + (count === 1 ? ' ITEM' : ' ITEMS');
      a.appendChild(icon); a.appendChild(name); a.appendChild(c);
      grid.appendChild(a);
    });
  }

  function renderList(cat) {
    var items = data.byCat[cat];
    $('list-title').textContent = '> ' + cat.toUpperCase() + '/  (' + items.length + (items.length === 1 ? ' item)' : ' items)');
    var ul = $('item-list');
    ul.textContent = '';
    if (!items.length) {
      var empty = document.createElement('li');
      empty.className = 'empty';
      empty.textContent = 'Nothing here yet. Check back soon.';
      ul.appendChild(empty);
      return;
    }
    items.forEach(function (it) {
      var li = document.createElement('li');
      var name = document.createElement('span');
      name.className = 'item-name';
      name.textContent = it.name;
      if (it.price) {
        var price = document.createElement('span');
        price.className = 'item-price';
        price.textContent = it.price;
        name.appendChild(document.createTextNode(' '));
        name.appendChild(price);
      }
      li.appendChild(name);
      if (/^https?:\/\//i.test(it.link)) {
        var a = document.createElement('a');
        a.className = 'btn item-link';
        a.href = it.link;
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        a.textContent = 'VIEW ITEM \u2197';
        a.setAttribute('aria-label', 'View ' + it.name + ' (opens in a new tab)');
        li.appendChild(a);
      } else {
        var bad = document.createElement('span');
        bad.className = 'item-broken';
        bad.textContent = '[link missing]';
        li.appendChild(bad);
      }
      ul.appendChild(li);
    });
  }

  /* ------------------------------ ROUTER ------------------------------ */
  var firstRoute = true;
  function route() {
    var views = { home: $('view-home'), list: $('view-list'), error: $('view-error') };
    var target;
    if (!data) {
      target = 'error';
    } else {
      var key = decodeURIComponent((location.hash || '').replace(/^#\/?/, ''));
      var cat = null;
      data.categories.forEach(function (c) { if (slug(c) === key) cat = c; });
      if (cat) { renderList(cat); target = 'list'; } else { target = 'home'; }
    }
    Object.keys(views).forEach(function (k) { views[k].hidden = k !== target; });
    if (!firstRoute) {
      window.scrollTo(0, 0);
      var h = views[target].querySelector('.view-title');
      if (h) h.focus({ preventScroll: true });
    }
    firstRoute = false;
  }

  /* ----------------------------- COUNTDOWN ----------------------------- */
  function tickCountdown() {
    var now = new Date();
    var y = now.getFullYear();
    var box = document.querySelector('.countdown');
    if (now.getMonth() === 11 && now.getDate() === 25) {
      box.classList.add('merry');
      $('cd-label').textContent = '> IT\u2019S CHRISTMAS! MERRY CHRISTMAS!';
      return;
    }
    box.classList.remove('merry');
    $('cd-label').textContent = '> T-MINUS TO CHRISTMAS';
    var target = new Date(y, 11, 25, 0, 0, 0);
    if (now > target) target = new Date(y + 1, 11, 25, 0, 0, 0);
    var s = Math.max(0, Math.floor((target - now) / 1000));
    $('cd-d').textContent = pad(Math.floor(s / 86400));
    $('cd-h').textContent = pad(Math.floor(s % 86400 / 3600));
    $('cd-m').textContent = pad(Math.floor(s % 3600 / 60));
    $('cd-s').textContent = pad(s % 60);
  }

  /* ------------------------------ POP-UPS ------------------------------ */
  function openDialog(dlg) {
    if (typeof dlg.showModal === 'function') dlg.showModal(); else dlg.setAttribute('open', '');
  }
  function wireDialog(dlg, onClose) {
    dlg.querySelector('[data-close]').addEventListener('click', function () { dlg.close ? dlg.close() : dlg.removeAttribute('open'); });
    dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); }); // click the backdrop
    dlg.addEventListener('close', onClose);
  }

  // Duck?
  var duckRAF = null, duckRender = null;
  function openDuck() {
    var dlg = $('duck-dialog');
    if (!duckRender) duckRender = PixelArt.duck($('duck-canvas'));
    $('duck-caption').innerHTML = '&gt; It\u2019s a duck.<span class="cursor">_</span>';
    openDialog(dlg);
    var start = performance.now();
    if (reduceMotion) { duckRender(0); return; }
    (function loop(now) {
      duckRender(((now || start) - start) / 1000);
      duckRAF = requestAnimationFrame(loop);
    })();
  }
  var quacks = ['QUACK.', 'QUACK QUACK.', 'quack? (it\u2019s shy)', 'QUAAAACK!!!', '> duck.exe has stopped quacking'];
  var quackN = 0;
  function quack() {
    $('duck-caption').textContent = '> ' + quacks[quackN++ % quacks.length];
  }

  // Naughty or Nice Scanner
  var scanTimer = null;
  var SCAN_LINES = [
    'ACCESSING SANTA_DB://NAUGHTY_NICE/ELIJAH',
    'CROSS-REFERENCING ELF SURVEILLANCE LOGS...',
    'COOKIE JAR ACCESS EVENTS ........ 14',
    'CHORES COMPLETED ON FIRST ASK .... 61%',
    'TOOLS LEFT OUT IN GARAGE ........ YES',
    'GOLF SCORECARD HONESTY INDEX ..... QUESTIONABLE',
    'MULLIGANS TAKEN ................. 37',
    'SAID "I\'LL DO IT LATER" ......... 212x',
    'HELPED SHOVEL SNOW .............. YES (+50)',
    'V-BUCKS SPENT RESPONSIBLY ....... DEBATABLE',
    'RASPBERRY PI PROJECTS FINISHED .. 0 OF 6',
    'WAS NICE TO MOM ................. YES (+500)',
    'APPLYING HOLIDAY SPIRIT MULTIPLIER x1.04',
    'ROUNDING UP GENEROUSLY...'
  ];
  function hex() { var s = ''; for (var i = 0; i < 6; i++) s += ((Math.random() * 0xffff) | 0).toString(16).toUpperCase().padStart(4, '0') + ' '; return s; }

  function runScan() {
    clearInterval(scanTimer);
    var log = $('scan-log'), fill = $('scan-fill'), status = $('scan-status'), result = $('scan-result');
    var rescan = $('rescan-btn');
    log.textContent = ''; fill.style.width = '0%'; result.textContent = ''; result.classList.remove('pop');
    rescan.hidden = true;
    status.textContent = 'ANALYZING BEHAVIOR...';
    status.classList.add('blinking');
    var lines = [], step = 0, total = reduceMotion ? 14 : 70, li = 0;
    var statuses = ['ANALYZING BEHAVIOR...', 'SCANNING NAUGHTY ACTIVITY...', 'CONSULTING HEAD ELF...', 'COMPUTING FINAL VERDICT...'];
    scanTimer = setInterval(function () {
      step++;
      var pct = Math.min(100, step / total * 100);
      if (step % 5 === 0 && li < SCAN_LINES.length) lines.push('> ' + SCAN_LINES[li++]);
      else if (!reduceMotion) lines.push('0x' + hex());
      else if (li < SCAN_LINES.length) lines.push('> ' + SCAN_LINES[li++]);
      if (lines.length > 14) lines.shift();
      log.textContent = lines.join('\n');
      fill.style.width = (pct > 97 && step < total ? 97 : pct) + '%';
      status.textContent = statuses[Math.min(statuses.length - 1, Math.floor(pct / 26))];
      if (step >= total) {
        clearInterval(scanTimer);
        fill.style.width = '100%';
        status.classList.remove('blinking');
        status.textContent = 'SCAN COMPLETE.';
        result.textContent = 'RESULT: NICE (barely)';
        result.classList.add('pop');
        rescan.hidden = false;
      }
    }, reduceMotion ? 150 : 85);
  }

  // For Jaxon Only: answer every question right to unlock the link.
  var JAXON_URL = 'https://cinejoy.pk/series/37854-one-piece-1999?season=21';
  var JAXON_QUESTIONS = [
    { q: 'What is 2 + 4?', options: ['24', '6', '7', '42'], answer: '6' },
    { q: 'What is 10 x 8?', options: ['18', '108', '80', '800'], answer: '80' },
    { q: 'If David had 7 apples, gave 4 to Jacob, then bought 8 more, but then gave 3 to Levi, how many apples does he have left?',
      options: ['11', '4', '8', 'Jacob ate them all'], answer: '8' }
  ];
  var WRONG = ['NOPE! Try again, Jaxon.', 'ERROR 404: CORRECT ANSWER NOT FOUND. Try again.', 'Close... but no. Try again!', 'The elves are laughing. Try again.'];
  var jaxonStep = 0, wrongN = 0, jaxonTimer = null;

  function renderJaxon() {
    var body = $('jaxon-body');
    body.textContent = '';
    var fb = $('jaxon-feedback');
    if (jaxonStep >= JAXON_QUESTIONS.length) {
      $('jaxon-progress').textContent = 'ALL ' + JAXON_QUESTIONS.length + ' CORRECT';
      var done = document.createElement('p');
      done.className = 'jaxon-done';
      done.textContent = 'ACCESS GRANTED, JAXON.';
      var a = document.createElement('a');
      a.className = 'btn jaxon-go';
      a.href = JAXON_URL; a.target = '_blank'; a.rel = 'noopener noreferrer';
      a.textContent = 'CLAIM YOUR PRIZE ▶';
      body.appendChild(done); body.appendChild(a);
      fb.textContent = '';
      a.focus();
      return;
    }
    var item = JAXON_QUESTIONS[jaxonStep];
    $('jaxon-progress').textContent = 'QUESTION ' + (jaxonStep + 1) + ' OF ' + JAXON_QUESTIONS.length;
    var q = document.createElement('p');
    q.className = 'jaxon-q';
    q.textContent = '> ' + item.q;
    var grid = document.createElement('div');
    grid.className = 'jaxon-options';
    item.options.forEach(function (opt, i) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'btn jaxon-opt';
      b.textContent = String.fromCharCode(65 + i) + ') ' + opt;
      b.addEventListener('click', function () { answerJaxon(opt, b); });
      grid.appendChild(b);
    });
    body.appendChild(q); body.appendChild(grid);
  }

  function answerJaxon(opt, btn) {
    var fb = $('jaxon-feedback');
    if (opt !== JAXON_QUESTIONS[jaxonStep].answer) {
      fb.textContent = WRONG[wrongN++ % WRONG.length];
      btn.disabled = true;
      return;
    }
    var buttons = document.querySelectorAll('.jaxon-opt');
    for (var i = 0; i < buttons.length; i++) buttons[i].disabled = true;
    btn.classList.add('right');
    fb.textContent = 'CORRECT!';
    jaxonStep++;
    if (jaxonStep >= JAXON_QUESTIONS.length) {
      window.open(JAXON_URL, '_blank', 'noopener'); // the last right answer takes you straight there
      renderJaxon();
      return;
    }
    clearTimeout(jaxonTimer);
    jaxonTimer = setTimeout(function () { fb.textContent = ''; renderJaxon(); var f = document.querySelector('.jaxon-opt'); if (f) f.focus(); }, 700);
  }

  function openJaxon() {
    jaxonStep = 0; wrongN = 0;
    $('jaxon-feedback').textContent = '';
    renderJaxon();
    openDialog($('jaxon-dialog'));
  }

  /* ------------------------------- START ------------------------------- */
  function start() {
    data = loadItems();
    if (data) renderCategories();
    route();
    window.addEventListener('hashchange', route);

    tickCountdown();
    setInterval(tickCountdown, 1000);

    var duckDlg = $('duck-dialog'), scanDlg = $('scan-dialog');
    wireDialog(duckDlg, function () { cancelAnimationFrame(duckRAF); });
    wireDialog(scanDlg, function () { clearInterval(scanTimer); });
    $('open-duck').addEventListener('click', openDuck);
    $('quack-btn').addEventListener('click', quack);
    $('open-scanner').addEventListener('click', function () { openDialog(scanDlg); runScan(); });
    $('rescan-btn').addEventListener('click', runScan);
    wireDialog($('jaxon-dialog'), function () { clearTimeout(jaxonTimer); });
    $('open-jaxon').addEventListener('click', openJaxon);

    Intro.play(function () {
      var h = document.querySelector('.view:not([hidden]) .view-title');
      if (h) h.focus({ preventScroll: true });
    });
  }

  start();
})();
