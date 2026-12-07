/* ==========================================================================
   PIXEL ART — Teddy Roosevelt on a bull moose, and a duck.
   Everything is drawn with shapes on a tiny canvas, then "snapped" to a
   5-colour green phosphor palette so it comes out as chunky pixel art.
   No outside images.
   ========================================================================== */
var PixelArt = (function () {
  'use strict';

  var C = { black: '#000000', dark: '#0d6b25', mid: '#14a83a', hi: '#39ff6a', pale: '#c8ffd6' };
  var PALETTE = [[0, 0, 0], [13, 107, 37], [20, 168, 58], [57, 255, 106], [200, 255, 214]];

  // Snap every pixel to the palette: no soft edges, pure pixel art.
  function quantize(ctx, w, h) {
    var img = ctx.getImageData(0, 0, w, h);
    var d = img.data;
    for (var i = 0; i < d.length; i += 4) {
      if (d[i + 3] < 110) { d[i + 3] = 0; continue; }
      var best = 0, bestDist = Infinity;
      for (var p = 0; p < PALETTE.length; p++) {
        var dr = d[i] - PALETTE[p][0], dg = d[i + 1] - PALETTE[p][1], db = d[i + 2] - PALETTE[p][2];
        var dist = dr * dr + dg * dg + db * db;
        if (dist < bestDist) { bestDist = dist; best = p; }
      }
      d[i] = PALETTE[best][0]; d[i + 1] = PALETTE[best][1]; d[i + 2] = PALETTE[best][2]; d[i + 3] = 255;
    }
    return img;
  }

  // Wraps a visible canvas: draw(ctx, t) is called on a hidden canvas, then pixel-snapped.
  function sprite(canvas, draw) {
    var w = canvas.width, h = canvas.height;
    var off = document.createElement('canvas');
    off.width = w; off.height = h;
    var octx = off.getContext('2d', { willReadFrequently: true });
    var vctx = canvas.getContext('2d');
    return function render(t) {
      octx.clearRect(0, 0, w, h);
      octx.save();
      draw(octx, t || 0);
      octx.restore();
      vctx.putImageData(quantize(octx, w, h), 0, 0);
    };
  }

  function poly(ctx, pts) {
    ctx.beginPath();
    ctx.moveTo(pts[0], pts[1]);
    for (var i = 2; i < pts.length; i += 2) ctx.lineTo(pts[i], pts[i + 1]);
    ctx.closePath();
  }
  function rect(ctx, color, x, y, w, h) { ctx.fillStyle = color; ctx.fillRect(Math.round(x), Math.round(y), w, h); }
  function line(ctx, color, width, pts) {
    ctx.strokeStyle = color; ctx.lineWidth = width; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.beginPath(); ctx.moveTo(pts[0], pts[1]);
    for (var i = 2; i < pts.length; i += 2) ctx.lineTo(pts[i], pts[i + 1]);
    ctx.stroke();
  }

  /* ---------------------------- THE MOOSE ---------------------------- */
  function mooseLeg(ctx, x, y, phase, gal, color, hind) {
    var a = Math.sin(gal + phase) * 0.55;                       // swing at hip
    var k = Math.max(0, Math.sin(gal + phase + 1.3)) * 0.95;    // knee bend
    var kx = x + Math.sin(a) * 13, ky = y + Math.cos(a) * 13;
    var b = hind ? a + k : a - k;
    var fx = kx + Math.sin(b) * 14, fy = ky + Math.cos(b) * 14;
    line(ctx, color, 4, [x, y, kx, ky, fx, fy]);
    rect(ctx, C.pale, fx - 2, fy + 1, 4, 2); // hoof
  }

  function drawMoose(ctx, t) {
    var gal = t * 11;
    var bob = Math.round(Math.abs(Math.sin(gal)) * 2);
    ctx.translate(0, 14 - bob);

    // far-side legs
    mooseLeg(ctx, 78, 60, Math.PI, gal, C.dark, false);
    mooseLeg(ctx, 38, 58, 0.6, gal, C.dark, true);

    // tail
    line(ctx, C.mid, 3, [29, 46, 24, 53]);

    // body silhouette: bright outline first, then mid-green fill
    var shapes = [
      function () { ctx.beginPath(); ctx.ellipse(57, 52, 30, 14, 0, 0, Math.PI * 2); },          // body
      function () { ctx.beginPath(); ctx.ellipse(74, 43, 13, 10, -0.2, 0, Math.PI * 2); },       // shoulder hump
      function () { poly(ctx, [80, 40, 92, 32, 100, 42, 89, 58, 76, 56]); },                     // neck
      function () { poly(ctx, [90, 30, 103, 29, 114, 36, 119, 44, 117, 50, 110, 51, 104, 46, 96, 44, 90, 40]); }, // head
      function () { poly(ctx, [93, 31, 87, 22, 97, 29]); }                                       // ear
    ];
    ctx.strokeStyle = C.hi; ctx.lineWidth = 2;
    shapes.forEach(function (s) { s(); ctx.stroke(); });
    ctx.fillStyle = C.mid;
    shapes.forEach(function (s) { s(); ctx.fill(); });

    // dewlap ("bell") under the chin, eye, nostril
    ctx.fillStyle = C.mid; poly(ctx, [97, 45, 103, 47, 100, 60]); ctx.fill();
    rect(ctx, C.black, 101, 34, 2, 2);
    rect(ctx, C.pale, 102, 34, 1, 1);
    rect(ctx, C.black, 116, 45, 2, 2);

    // palmate antlers
    ctx.fillStyle = C.pale;
    poly(ctx, [94, 30, 88, 24, 80, 20, 74, 18, 70, 13, 74, 14, 73, 8, 78, 13, 80, 6, 83, 13, 86, 6, 88, 14, 91, 9, 92, 18, 97, 27]); ctx.fill();
    poly(ctx, [97, 29, 101, 22, 104, 15, 103, 8, 107, 13, 109, 6, 111, 13, 115, 8, 115, 15, 119, 13, 115, 20, 108, 25, 100, 30]); ctx.fill();

    // near-side legs
    mooseLeg(ctx, 84, 58, 0, gal, C.mid, false);
    mooseLeg(ctx, 44, 60, Math.PI + 0.6, gal, C.mid, true);

    drawTeddy(ctx, t);
  }

  /* ------------------ TEDDY ROOSEVELT + THE FLAG ------------------ */
  function drawTeddy(ctx, t) {
    var wave = Math.sin(t * 8) * 2;
    var handX = 50, handY = 10 + wave;
    var flagTop = Math.round(handY - 22);

    // flag pole
    rect(ctx, C.pale, handX, flagTop - 2, 2, 2);                 // knob
    ctx.fillStyle = C.pale; ctx.fillRect(handX, flagTop, 1, 38);

    // the flag: 7 stripes + star field, rippling in the wind (flies backward)
    var cols = 30;
    for (var i = 0; i < cols; i++) {
      var x = handX - 1 - i;
      var yo = Math.round(Math.sin(t * 9 - i * 0.45) * 2.6 * (i / cols));
      for (var s = 0; s < 7; s++) {
        rect(ctx, s % 2 === 0 ? C.mid : C.pale, x, flagTop + yo + s * 2, 1, 2);
      }
      if (i < 12) {
        rect(ctx, C.dark, x, flagTop + yo, 1, 8);
        if (i % 2 === 1) for (var r = 0; r < 4; r++) if ((r + (i >> 1)) % 2 === 0) rect(ctx, C.pale, x, flagTop + yo + 1 + r * 2, 1, 1);
      }
    }

    // saddle
    rect(ctx, C.dark, 53, 35, 16, 4);
    // leg + boot
    line(ctx, C.mid, 5, [60, 34, 70, 37]);
    line(ctx, C.mid, 4, [70, 37, 71, 46]);
    rect(ctx, C.dark, 68, 46, 6, 4);
    rect(ctx, C.pale, 68, 49, 7, 1);
    // torso (Rough Rider jacket)
    ctx.fillStyle = C.hi; poly(ctx, [55, 19, 66, 19, 67, 35, 54, 35]); ctx.fill();
    rect(ctx, C.dark, 54, 30, 13, 2);                            // belt
    rect(ctx, C.pale, 60, 30, 2, 2);                             // buckle
    rect(ctx, C.dark, 60, 20, 2, 9);                             // button placket
    ctx.fillStyle = C.mid; poly(ctx, [57, 18, 65, 18, 61, 24]); ctx.fill(); // neckerchief
    // head
    ctx.fillStyle = C.pale; ctx.beginPath(); ctx.arc(61.5, 12, 5.2, 0, Math.PI * 2); ctx.fill();
    rect(ctx, C.black, 61, 10, 2, 2); rect(ctx, C.black, 64, 10, 2, 2); rect(ctx, C.black, 63, 10, 1, 1); // pince-nez
    rect(ctx, C.mid, 60, 14, 7, 2);                              // the mustache
    rect(ctx, C.mid, 59, 15, 1, 1); rect(ctx, C.mid, 67, 15, 1, 1);
    rect(ctx, C.pale, 62, 16, 3, 1);                             // big toothy grin
    // campaign hat
    rect(ctx, C.mid, 53, 6, 18, 2);
    rect(ctx, C.mid, 56, 1, 11, 5);
    rect(ctx, C.dark, 56, 5, 11, 1);
    rect(ctx, C.hi, 61, 1, 1, 2);
    // rein arm
    line(ctx, C.hi, 3, [64, 21, 74, 28]);
    rect(ctx, C.pale, 74, 27, 3, 3);
    line(ctx, C.dark, 1, [76, 29, 100, 39]);
    // flag-waving arm
    line(ctx, C.hi, 3, [57, 21, handX + 1, handY + 2]);
    rect(ctx, C.pale, handX - 1, Math.round(handY) - 1, 4, 4);
  }

  /* ------------------------------ DUCK ------------------------------ */
  function drawDuck(ctx, t) {
    var bob = Math.round(Math.sin(t * 2.5) * 1);
    var blink = (t % 3.2) > 3.05;

    // water ripples
    for (var y = 33; y < 40; y += 3) {
      for (var x = 0; x < 48; x += 6) {
        var off = Math.round(Math.sin(t * 2 + y) * 2);
        rect(ctx, y === 33 ? C.mid : C.dark, x + off + (y % 2) * 3, y, 3, 1);
      }
    }
    ctx.translate(0, bob);
    // tail + body
    ctx.fillStyle = C.hi; poly(ctx, [10, 24, 3, 17, 14, 21]); ctx.fill();
    ctx.strokeStyle = C.hi; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.ellipse(22, 26, 14, 7.5, 0, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = C.mid; ctx.fill();
    // wing
    ctx.fillStyle = C.dark; ctx.beginPath(); ctx.ellipse(19, 24, 8, 4, -0.15, 0, Math.PI * 2); ctx.fill();
    rect(ctx, C.hi, 13, 25, 2, 1); rect(ctx, C.hi, 16, 26, 2, 1); rect(ctx, C.hi, 19, 26, 2, 1);
    // neck + head
    ctx.fillStyle = C.hi; ctx.beginPath(); ctx.ellipse(32, 19, 4, 5, 0.3, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(33, 12, 6.5, 6, 0, 0, Math.PI * 2); ctx.fill();
    rect(ctx, C.pale, 29, 18, 7, 1);                    // neck ring
    // beak
    ctx.fillStyle = C.pale; poly(ctx, [38, 12, 46, 14, 45, 16, 38, 16]); ctx.fill();
    rect(ctx, C.dark, 39, 15, 6, 1);
    // eye
    if (blink) rect(ctx, C.black, 33, 11, 3, 1);
    else { rect(ctx, C.black, 33, 10, 2, 2); rect(ctx, C.pale, 34, 10, 1, 1); }
  }

  return {
    moose: function (canvas) { return sprite(canvas, drawMoose); },
    duck: function (canvas) { return sprite(canvas, drawDuck); }
  };
})();
