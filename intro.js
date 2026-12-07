/* ==========================================================================
   INTRO SEQUENCE
   1. Hack Santa's mainframe  2. Big welcome text  3. KA-BOOM
   4. Teddy Roosevelt rides through on a bull moose  5. Main page
   Plays once per visit (sessionStorage). Skipped for reduced-motion users.
   ========================================================================== */
var Intro = (function () {
  'use strict';

  var root = document.documentElement;
  var intro = document.getElementById('intro');
  var ctrl = null;
  var onDone = null;
  var finished = false;

  function Skipped() {}

  function wait(ms) {
    return new Promise(function (resolve, reject) {
      if (ctrl.aborted) return reject(new Skipped());
      var id = setTimeout(resolve, ms);
      ctrl.cancels.push(function () { clearTimeout(id); reject(new Skipped()); });
    });
  }
  function frames(fn) { // run fn(elapsedSeconds) every frame until it returns false
    return new Promise(function (resolve, reject) {
      var start = null, id;
      function tick(now) {
        if (ctrl.aborted) return;
        if (start === null) start = now;
        if (fn(Math.max(0, now - start) / 1000) === false) return resolve();
        id = requestAnimationFrame(tick);
      }
      id = requestAnimationFrame(tick);
      ctrl.cancels.push(function () { cancelAnimationFrame(id); reject(new Skipped()); });
    });
  }

  function show(id) {
    var stages = intro.querySelectorAll('.stage');
    for (var i = 0; i < stages.length; i++) stages[i].classList.toggle('active', stages[i].id === id);
  }

  /* ---------------------- 1. HACKING PROGRESS BAR ---------------------- */
  async function hack() {
    show('stage-hack');
    var log = document.getElementById('hack-log');
    var fill = document.getElementById('hack-fill');
    var pct = document.getElementById('hack-pct');
    var msg = document.getElementById('hack-msg');
    var lines = [
      '> CONNECTING TO NORTHPOLE.GOV ......... OK',
      '> BYPASSING REINDEER FIREWALL ......... OK',
      '> SPOOFING ELF ID #00451 .............. OK',
      '> DECRYPTING NICE_LIST.DAT ............ OK',
      '> INJECTING WISHLIST.EXE .............. '
    ];
    var shown = 0;
    function setPct(p) { fill.style.width = p + '%'; pct.textContent = Math.floor(p) + '%'; }

    await frames(function (t) {
      var p = Math.min(99, Math.pow(t / 2.4, 0.8) * 99);
      setPct(p);
      var want = Math.min(lines.length, Math.floor(t / 0.45) + 1);
      while (shown < want) { log.textContent += (shown ? '\n' : '') + lines[shown]; shown++; }
      return p < 99;
    });
    msg.textContent = 'stuck... bribing elves...';
    await wait(700);
    msg.textContent = 'bribing elves... (offering cookies)';
    await wait(900);
    setPct(100);
    msg.textContent = 'ACCESS GRANTED';
    log.textContent += 'OK';
    await wait(800);
  }

  /* ------------------------ 2. WELCOME TEXT ------------------------ */
  function splitText(el) {
    var words = el.textContent.trim().split(/\s+/);
    el.setAttribute('aria-label', el.textContent.trim());
    el.textContent = '';
    words.forEach(function (w, wi) {
      var word = document.createElement('span');
      word.className = 'word';
      word.setAttribute('aria-hidden', 'true');
      for (var i = 0; i < w.length; i++) {
        var ch = document.createElement('span');
        ch.className = 'ch';
        ch.textContent = w[i];
        word.appendChild(ch);
      }
      el.appendChild(word);
      if (wi < words.length - 1) el.appendChild(document.createTextNode(' '));
    });
    return Array.prototype.slice.call(el.querySelectorAll('.ch'));
  }

  async function welcome() {
    var el = document.getElementById('welcome-text');
    var chars = splitText(el);
    show('stage-welcome');
    el.animate(
      [{ transform: 'scale(0.1)', opacity: 0 }, { transform: 'scale(1.15)', opacity: 1, offset: 0.7 }, { transform: 'scale(1)', opacity: 1 }],
      { duration: 550, easing: 'cubic-bezier(.2,.9,.3,1.2)' }
    );
    await wait(1900);
    return chars;
  }

  /* --------------------------- 3. KA-BOOM --------------------------- */
  async function explode(chars) {
    var canvas = document.getElementById('boom-canvas');
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var W = window.innerWidth, H = window.innerHeight;
    canvas.width = W * dpr; canvas.height = H * dpr;
    var ctx = canvas.getContext('2d');
    ctx.scale(dpr, dpr);

    var pieces = chars.map(function (el) {
      var r = el.getBoundingClientRect();
      return { el: el, cx: r.left + r.width / 2, cy: r.top + r.height / 2, x: 0, y: 0, vx: 0, vy: 0, rot: 0, vr: 0, live: false };
    });
    var blasts = [
      { at: 0.00, x: W * 0.28, y: H * 0.45 },
      { at: 0.28, x: W * 0.72, y: H * 0.55 },
      { at: 0.50, x: W * 0.50, y: H * 0.38 },
      { at: 0.75, x: W * 0.40, y: H * 0.62 }
    ];
    var particles = [], rings = [], words = [], flash = 0;
    var colors = ['#39ff6a', '#c8ffd6', '#14a83a', '#ffffff'];
    var BOOMS = ['KA-BOOM!', 'BOOM!', 'KRAKOOM!', 'POW!'];
    var power = Math.max(W, H) * 1.6;

    function fire(b, idx) {
      flash = 0.55;
      rings.push({ x: b.x, y: b.y, r: 4, life: 1 });
      words.push({ x: b.x, y: b.y, text: BOOMS[idx % BOOMS.length], life: 1 });
      for (var i = 0; i < 70; i++) {
        var a = Math.random() * Math.PI * 2, s = 150 + Math.random() * 650;
        particles.push({ x: b.x, y: b.y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 120, size: 3 + Math.random() * 6,
          life: 0.7 + Math.random() * 0.8, max: 1.5, color: colors[(Math.random() * colors.length) | 0] });
      }
      pieces.forEach(function (p) {
        var dx = p.cx + p.x - b.x, dy = p.cy + p.y - b.y;
        var d = Math.sqrt(dx * dx + dy * dy) + 40;
        var f = power / d * (0.6 + Math.random() * 0.6);
        if (!p.live || d < Math.min(W, H) * 0.45) {
          p.vx += dx / d * f; p.vy += dy / d * f - 220;
          p.vr += (Math.random() - 0.5) * 1400;
          p.live = true;
        }
      });
      intro.classList.remove('shake'); void intro.offsetWidth; intro.classList.add('shake');
    }

    var last = 0, next = 0;
    await frames(function (t) {
      var dt = Math.min(0.05, t - last); last = t;
      while (next < blasts.length && t >= blasts[next].at) { fire(blasts[next], next); next++; }

      pieces.forEach(function (p) {
        if (!p.live) return;
        p.vy += 1500 * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.rot += p.vr * dt;
        p.el.style.transform = 'translate(' + p.x.toFixed(1) + 'px,' + p.y.toFixed(1) + 'px) rotate(' + p.rot.toFixed(0) + 'deg)';
        p.el.style.opacity = Math.max(0, 1 - t / 2.2).toFixed(2);
      });

      ctx.clearRect(0, 0, W, H);
      if (flash > 0) { ctx.fillStyle = 'rgba(57,255,106,' + flash.toFixed(2) + ')'; ctx.fillRect(0, 0, W, H); flash -= dt * 2.2; }
      rings.forEach(function (r) {
        r.r += 900 * dt; r.life -= dt * 1.6;
        if (r.life <= 0) return;
        ctx.strokeStyle = 'rgba(200,255,214,' + r.life.toFixed(2) + ')';
        ctx.lineWidth = 6 * r.life + 1;
        ctx.beginPath(); ctx.arc(r.x, r.y, r.r, 0, Math.PI * 2); ctx.stroke();
      });
      particles.forEach(function (p) {
        p.life -= dt; if (p.life <= 0) return;
        p.vy += 900 * dt; p.vx *= 0.99; p.x += p.vx * dt; p.y += p.vy * dt;
        ctx.globalAlpha = Math.min(1, p.life * 1.5);
        ctx.fillStyle = p.color;
        ctx.fillRect(p.x | 0, p.y | 0, p.size, p.size);
      });
      ctx.globalAlpha = 1;
      words.forEach(function (w) {
        w.life -= dt * 1.4; if (w.life <= 0) return;
        var size = Math.min(W, 900) * 0.09 * (1.6 - w.life * 0.6);
        ctx.font = 'bold ' + size.toFixed(0) + 'px "Courier New", monospace';
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillStyle = 'rgba(200,255,214,' + w.life.toFixed(2) + ')';
        ctx.shadowColor = '#39ff6a'; ctx.shadowBlur = 20;
        ctx.fillText(w.text, w.x, w.y);
        ctx.shadowBlur = 0;
      });
      return t < 2.4;
    });
    ctx.clearRect(0, 0, W, H);
  }

  /* ------------------ 4. TEDDY ROOSEVELT ON A MOOSE ------------------ */
  async function moose() {
    show('stage-moose');
    var canvas = document.getElementById('moose-canvas');
    var rider = document.getElementById('rider');
    var bully = document.getElementById('bully');
    var fill = document.getElementById('moose-fill');
    var render = PixelArt.moose(canvas);
    var DURATION = 5.2;
    var track = rider.parentElement.clientWidth;
    var width = rider.offsetWidth;

    await frames(function (t) {
      var k = Math.min(1, t / DURATION);
      var x = -width + (track + width) * k;
      rider.style.transform = 'translateX(' + x.toFixed(1) + 'px)';
      render(t);
      fill.style.width = (k * 100).toFixed(1) + '%';
      bully.classList.toggle('show', k > 0.35 && k < 0.7);
      return k < 1;
    });
    await wait(200);
  }

  /* ------------------------------ RUN ------------------------------ */
  function finish() {
    if (finished) return;
    finished = true;
    if (ctrl) { ctrl.aborted = true; ctrl.cancels.forEach(function (c) { try { c(); } catch (e) {} }); }
    try { sessionStorage.setItem('xmas-intro-seen', '1'); } catch (e) {}
    document.removeEventListener('keydown', onKey);
    intro.classList.add('fade-out');
    root.classList.remove('intro-on');          // reveal the site underneath
    intro.style.display = 'block';              // keep intro visible while it fades
    intro.style.position = 'fixed'; intro.style.inset = '0'; intro.style.zIndex = '500'; intro.style.background = '#000';
    setTimeout(function () { intro.remove(); }, 650);
    if (onDone) onDone();
  }

  function onKey(e) { if (e.key === 'Escape') finish(); }

  async function play(done) {
    onDone = done;
    if (!root.classList.contains('intro-on')) { finished = true; intro.remove(); done(); return; }
    ctrl = { aborted: false, cancels: [] };
    document.getElementById('skip-intro').addEventListener('click', finish);
    document.addEventListener('keydown', onKey);
    document.getElementById('skip-intro').focus();
    try {
      await hack();
      var chars = await welcome();
      await explode(chars);
      await moose();
    } catch (e) {
      if (!(e instanceof Skipped)) console.error(e);
    }
    finish();
  }

  return { play: play };
})();
