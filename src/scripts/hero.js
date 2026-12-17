(function () {
  if (!document.documentElement.classList.contains('anim')) return;

  var clamp01 = function (v) { return v < 0 ? 0 : v > 1 ? 1 : v; };
  var easeOutCubic = function (v) { return 1 - Math.pow(1 - v, 3); };
  var t0 = performance.now();

  /* ---------- 0. Logo builds itself: candle rain, implosion or particles, picked at random ---------- */

  // Same three animations as the algo_web logo (its rt_logo_anim): candles rain
  // down and write the mark, the mark's tiles fly in and snap together with a
  // ring burst, or a cloud of dots spirals in. Each hands over to the crisp SVG.
  (function logoAnim() {
    var link = document.querySelector('.fx-logo');
    var logo = link.querySelector('.fx-logo-svg');
    var reveal = function () { logo.classList.add('is-ready'); };

    var SIZE = logo.getBoundingClientRect().width || 84;  // rendered logo, CSS px
    var RADIUS = SIZE * 20 / 172;  // the mark's corner radius at this size
    var CELLS = 14;                // sample grid over the mark
    var CELL = SIZE / CELLS;
    var SPEED = 1.13;              // global pace, as in algo_web
    var dpr = Math.min(window.devicePixelRatio || 1, 2);

    var markupAt = function (px) {
      var m = new XMLSerializer().serializeToString(logo);
      if (m.indexOf('xmlns=') < 0) m = m.replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg"');
      if (px) m = m.replace(/width="[^"]*"/, 'width="' + px + '"').replace(/height="[^"]*"/, 'height="' + px + '"');
      return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(m);
    };
    var loadImg = function (px, done) {
      var img = new Image();
      img.onerror = reveal;
      img.onload = function () { done(img); };
      img.src = markupAt(px);
    };

    // Sample the mark into CELLS x CELLS cells (with their colour).
    var sample = function (done) {
      loadImg(0, function (img) {
        var s = document.createElement('canvas');
        s.width = CELLS; s.height = CELLS;
        var sctx = s.getContext('2d', { willReadFrequently: true });
        sctx.imageSmoothingQuality = 'high';
        sctx.drawImage(img, 0, 0, CELLS, CELLS);
        done(sctx.getImageData(0, 0, CELLS, CELLS).data);
      });
    };
    var solidAt = function (data, q) { return data[q + 3] >= 128 && data[q] + data[q + 1] + data[q + 2] >= 120; };

    var makeCanvas = function (pad, clip) {
      var W = SIZE + pad * 2;
      var lr = logo.getBoundingClientRect(), rr = link.getBoundingClientRect();
      var canvas = document.createElement('canvas');
      canvas.setAttribute('aria-hidden', 'true');
      canvas.width = W * dpr; canvas.height = W * dpr;
      canvas.style.cssText = 'position:absolute;pointer-events:none;width:' + W + 'px;height:' + W + 'px;' +
        'left:' + (lr.left - rr.left - pad) + 'px;top:' + (lr.top - rr.top - pad) + 'px;z-index:2;';
      var ctx = canvas.getContext('2d');
      if (!ctx) return null;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.translate(pad, pad);
      if (clip) {
        // Keep the effect inside the mark's rounded square.
        ctx.beginPath();
        if (ctx.roundRect) ctx.roundRect(0, 0, SIZE, SIZE, RADIUS); else ctx.rect(0, 0, SIZE, SIZE);
        ctx.clip();
      }
      link.appendChild(canvas);
      return { canvas: canvas, ctx: ctx, W: W };
    };

    // A candle as fractions of its cell: karakasa, inverted karakasa,
    // marubozu or wicks both ways, each with its own range.
    var candle = function () {
      var rnd = function (a, b) { return a + Math.random() * (b - a); };
      var span = rnd(.45, .95), hi = rnd(0, 1 - span), lo = hi + span;
      var kind = Math.random(), top, bot;
      if (kind < .25) { top = hi + span * rnd(0, .05); bot = top + span * rnd(.18, .3); }
      else if (kind < .45) { bot = lo - span * rnd(0, .05); top = bot - span * rnd(.18, .3); }
      else if (kind < .7) { top = hi; bot = lo; }
      else { top = hi + span * rnd(.12, .35); bot = lo - span * rnd(.12, .35); }
      return { hi: hi, lo: lo, top: top, bot: bot };
    };

    // Candles fall down every column; each drop writes some of the cells it
    // passes, the last one writes whatever is left, then a scan line resolves
    // the blocks into the crisp mark.
    var rain = function (data) {
      var made = makeCanvas(0, true);
      if (!made) return reveal();
      var canvas = made.canvas, ctx = made.ctx;
      var FILL_MS = 340, SCAN_MS = 650, SOFT = CELL * 2.5;
      var columns = [];
      for (var c = 0; c < CELLS; c++) {
        var candles = [], paint = [];
        for (var r = 0; r < CELLS; r++) {
          candles.push(candle());
          var q = (r * CELLS + c) * 4;
          paint.push(solidAt(data, q) ? { rgb: data[q] + ' ' + data[q + 1] + ' ' + data[q + 2], at: null } : null);
        }
        var drops = [], count = 3 + (Math.random() * 2 | 0), at = Math.random() * 220;
        for (var k = 0; k < count; k++) {
          drops.push({
            delay: at,
            speed: (0.15 + Math.random() * 0.12) * SIZE / 84,  // px per ms
            length: 3 + (Math.random() * 5 | 0),               // trail, in cells
            odds: (k + 1) / count,                             // chance to write a cell it passes
            passed: -1,
          });
          at += 150 + Math.random() * 130;
        }
        columns.push({ candles: candles, paint: paint, drops: drops });
      }
      var written = columns.reduce(function (n, col) { return n + col.paint.filter(Boolean).length; }, 0);
      var begin = performance.now();
      var revealed = false;

      (function tick(now) {
        var t = (now - begin) * SPEED;
        var settled = 0;
        ctx.clearRect(0, 0, SIZE, SIZE);
        var scan = revealed === false ? 0 : clamp01((t - revealed) / SCAN_MS);
        // Starts briskly and lands softly, so the hand-over to the final mark has no snap.
        var eased = 1 - Math.pow(1 - scan, 2.2);
        var scanY = revealed === false ? -Infinity : -SOFT + eased * (SIZE + SOFT * 2);
        var keep = function (y) { return clamp01((y - scanY) / SOFT); };

        columns.forEach(function (col, c) {
          var cx = c * CELL + CELL / 2;
          // Heads move in whole cells, like a terminal printing rows.
          col.drops.forEach(function (drop) {
            drop.head = Math.floor((t - drop.delay) * drop.speed / CELL);
            for (var r = drop.passed + 1; r <= Math.min(drop.head, CELLS - 1); r++) {
              var cell = col.paint[r];
              if (cell && cell.at === null && Math.random() < drop.odds) cell.at = t;
            }
            drop.passed = Math.max(drop.passed, Math.min(drop.head, CELLS - 1));
          });
          col.paint.forEach(function (cell, r) {
            if (!cell || cell.at === null) return;
            var f = clamp01((t - cell.at) / FILL_MS);
            if (f >= 0.5) settled++;
            var k = keep(r * CELL + CELL / 2);
            if (k <= 0) return;
            ctx.fillStyle = 'rgb(' + cell.rgb + ' / ' + ((0.15 + 0.85 * f) * k).toFixed(2) + ')';
            ctx.fillRect(c * CELL, r * CELL, CELL, CELL);
          });
          col.drops.forEach(function (drop) {
            if (drop.head < 0 || drop.head - drop.length >= CELLS) return;
            for (var i = 0; i <= drop.length; i++) {
              var row = drop.head - i;
              if (row < 0 || row >= CELLS) continue;
              if (Math.random() < 0.06) col.candles[row] = candle();
              var alpha = (1 - i / (drop.length + 1)) * keep(row * CELL + CELL / 2);
              if (alpha <= 0) continue;
              var lit = col.paint[row] && col.paint[row].at !== null;
              if (i === 0) {
                ctx.shadowColor = '#AFFC41';
                ctx.shadowBlur = lit ? 0 : 6;
                ctx.fillStyle = lit ? 'rgb(7 13 26 / ' + (alpha * 0.85).toFixed(2) + ')'
                                    : 'rgb(238 242 248 / ' + alpha.toFixed(2) + ')';
              } else {
                ctx.shadowBlur = 0;
                // Over a written cell the candles read dark on the green, like a lit screen.
                ctx.fillStyle = lit ? 'rgb(7 13 26 / ' + (alpha * 0.6).toFixed(2) + ')'
                                    : 'rgb(122 240 78 / ' + (alpha * 0.85).toFixed(2) + ')';
              }
              var kc = col.candles[row], y0 = row * CELL;
              var bw = CELL * .55, ww = Math.max(.5, CELL * .1);
              ctx.fillRect(cx - ww / 2, y0 + kc.hi * CELL, ww, (kc.lo - kc.hi) * CELL);
              ctx.fillRect(cx - bw / 2, y0 + kc.top * CELL, bw, (kc.bot - kc.top) * CELL);
            }
            ctx.shadowBlur = 0;
          });
        });

        if (revealed !== false) {
          // The scan line itself: a thin glow that dims as it reaches the bottom.
          var glow = ctx.createLinearGradient(0, scanY - SOFT, 0, scanY + 1);
          glow.addColorStop(0, 'rgb(175 252 65 / 0)');
          glow.addColorStop(1, 'rgb(238 242 248 / ' + (0.55 * (1 - eased * 0.7)).toFixed(2) + ')');
          ctx.fillStyle = glow;
          ctx.fillRect(0, scanY - SOFT, SIZE, SOFT + 1);
        }
        if (revealed === false && (settled >= written || t > 3000)) {
          // The SVG sits under the blocks at full opacity; the scan uncovers it.
          revealed = t;
          logo.style.transition = 'none';
          reveal();
        }
        if (scan < 1) return requestAnimationFrame(tick);
        canvas.remove();
      })(begin);
    };

    // Reversed explosion: the real mark is cut into tiles (rendered at device
    // resolution, never pixelated) that fly in from around it, spinning, and
    // snap together; a green ring bursts out as they land.
    var implode = function () {
      var px = Math.round(SIZE * dpr);
      loadImg(px, function (img) {
        var pad = SIZE * 1.2;
        var made = makeCanvas(pad, false);
        if (!made) return reveal();
        var canvas = made.canvas, ctx = made.ctx, W = made.W;
        var N = 18, T = SIZE / N, ST = px / N, centre = SIZE / 2;
        var tiles = [];
        for (var r = 0; r < N; r++) for (var c = 0; c < N; c++) {
          var hx = c * T, hy = r * T;
          var ang = Math.atan2(hy + T / 2 - centre, hx + T / 2 - centre) + (Math.random() - 0.5) * 0.6;
          var dist = SIZE * (0.7 + Math.random() * 0.4);
          tiles.push({
            c: c, r: r, hx: hx, hy: hy,
            sx: hx + Math.cos(ang) * dist, sy: hy + Math.sin(ang) * dist,
            spin: (Math.random() - 0.5) * Math.PI * 1.6,
            delay: Math.random() * 110,
            dur: 360 + Math.random() * 120,
          });
        }
        var LAND = 110 + 480, RING = 420;
        var begin = performance.now();
        (function tick(now) {
          var t = (now - begin) * SPEED;
          ctx.clearRect(-pad, -pad, W, W);
          if (t < LAND) {
            tiles.forEach(function (p) {
              var f = clamp01((t - p.delay) / p.dur);
              if (f <= 0) return;
              var e = easeOutCubic(f);
              ctx.save();
              ctx.globalAlpha = Math.min(1, f * 2.2);
              ctx.translate(p.sx + (p.hx - p.sx) * e + T / 2, p.sy + (p.hy - p.sy) * e + T / 2);
              ctx.rotate(p.spin * (1 - e));
              ctx.drawImage(img, p.c * ST, p.r * ST, ST, ST, -T / 2, -T / 2, T, T);
              ctx.restore();
            });
          } else {
            logo.style.transition = 'none';
            reveal();
            var f = clamp01((t - LAND) / RING), e = easeOutCubic(f);
            ctx.strokeStyle = 'rgba(175,252,65,' + (0.85 * (1 - f)).toFixed(2) + ')';
            ctx.lineWidth = 2;
            ctx.shadowColor = '#AFFC41';
            ctx.shadowBlur = 12;
            ctx.beginPath();
            ctx.arc(centre, centre, SIZE * (0.55 + 0.75 * e), 0, Math.PI * 2);
            ctx.stroke();
            if (f >= 1) { canvas.remove(); logo.style.transition = ''; return; }
          }
          requestAnimationFrame(tick);
        })(begin);
      });
    };

    // A cloud of particles swirls in from around the mark and settles into it,
    // 3x3 dots per cell, each in its cell's colour; then the crisp SVG takes
    // over and the dots fade.
    var particles = function (data) {
      var PAD = SIZE * 0.6;
      var made = makeCanvas(PAD, false);
      if (!made) return reveal();
      var canvas = made.canvas, ctx = made.ctx;
      var SUB = 3, DOT = CELL / SUB, FLY_MS = 1100, SPREAD_MS = 450, FADE_MS = 450;
      var C = SIZE / 2;
      var dots = [];
      for (var r = 0; r < CELLS; r++) for (var c = 0; c < CELLS; c++) {
        var q = (r * CELLS + c) * 4;
        if (!solidAt(data, q)) continue;
        var rgb = 'rgb(' + data[q] + ' ' + data[q + 1] + ' ' + data[q + 2] + ')';
        for (var sy = 0; sy < SUB; sy++) for (var sx = 0; sx < SUB; sx++) {
          var tx = c * CELL + (sx + .5) * DOT, ty = r * CELL + (sy + .5) * DOT;
          dots.push({
            tx: tx, ty: ty, rgb: rgb,
            a0: Math.atan2(ty - C, tx - C) + (Math.random() - .5) * 2,
            r0: SIZE * (.55 + Math.random() * .6),
            spin: (Math.random() < .5 ? -1 : 1) * (1.5 + Math.random() * 2),
            at: Math.random() * SPREAD_MS,
          });
        }
      }
      var END = SPREAD_MS + FLY_MS;
      var begin = performance.now();
      var revealed = null;
      (function tick(now) {
        var t = (now - begin) * SPEED;
        ctx.clearRect(-PAD, -PAD, SIZE + PAD * 2, SIZE + PAD * 2);
        dots.forEach(function (p) {
          var f = clamp01((t - p.at) / FLY_MS);
          if (f <= 0) return;
          var e = easeOutCubic(f);
          // Spiral in: radius and angle offset both shrink to the target.
          var ang = p.a0 + p.spin * (1 - e), rad = p.r0 * (1 - e);
          ctx.globalAlpha = Math.min(1, f * 3);
          ctx.fillStyle = p.rgb;
          var d = DOT * (.5 + .4 * e);
          ctx.fillRect(p.tx + Math.cos(ang) * rad - d / 2, p.ty + Math.sin(ang) * rad - d / 2, d, d);
        });
        ctx.globalAlpha = 1;
        if (revealed === null && t >= END) { revealed = t; reveal(); }
        if (revealed !== null) {
          var f = clamp01((t - revealed) / FADE_MS);
          canvas.style.opacity = String(1 - f);
          if (f >= 1) return canvas.remove();
        }
        requestAnimationFrame(tick);
      })(begin);
    };

    var pick = Math.random() * 3 | 0;
    if (pick === 0) sample(rain);
    else if (pick === 1) implode();
    else sample(particles);
  })();
  /* ---------- 1 + 2. Noisy ticks filter into the price line; nodes register as fills ---------- */

  var src = document.getElementById('waveSrc');
  var live = document.getElementById('waveLive');
  var tip = document.getElementById('fx-tip');
  var waveGroup = document.querySelector('.fx-wave');
  var bands = Array.prototype.slice.call(waveGroup.querySelectorAll('use[data-k]'));
  var nodes = Array.prototype.slice.call(document.querySelectorAll('.fx-node'));
  var smoothD = src.getAttribute('d');

  var N = 320;            // samples along the line
  var AMP = 26;           // peak tick noise, px
  var SETTLE = 200;       // ms for a tick to smooth out once printed
  var START = 150;        // ms before the line starts printing
  var REVEAL = 1250;      // ms to print the whole line
  var SHAPE = 1.6;        // >1 decelerates the print towards the right edge

  var length = src.getTotalLength();
  var pts = [];
  for (var i = 0; i < N; i++) {
    var p = src.getPointAtLength(length * i / (N - 1));
    pts.push({ x: p.x, y: p.y });
  }

  // High-passed random walk: jagged like ticks, but with no drift away from the line.
  var walk = [], w = 0;
  for (i = 0; i < N; i++) { w += Math.random() - 0.5; walk.push(w); }
  var noise = [], peak = 0;
  for (i = 0; i < N; i++) {
    var sum = 0, n = 0;
    for (var j = Math.max(0, i - 10); j <= Math.min(N - 1, i + 10); j++) { sum += walk[j]; n++; }
    noise.push(walk[i] - sum / n);
    peak = Math.max(peak, Math.abs(noise[i]));
  }
  for (i = 0; i < N; i++) noise[i] /= peak;

  // Time at which each sample gets printed (inverse of the reveal easing).
  var printedAt = pts.map(function (_, idx) {
    var f = idx / (N - 1);
    return START + (1 - Math.pow(1 - f, 1 / SHAPE)) * REVEAL;
  });
  var progress = function (t) { return 1 - Math.pow(1 - clamp01((t - START) / REVEAL), SHAPE); };

  // Each fill triggers when the line reaches its sample.
  var fills = nodes.map(function (node) {
    var x = +node.dataset.x, y = +node.dataset.y, best = 0, bestD = Infinity;
    pts.forEach(function (pt, idx) {
      var d = (pt.x - x) * (pt.x - x) + (pt.y - y) * (pt.y - y);
      if (d < bestD) { bestD = d; best = idx; }
    });
    var drop = node.querySelector('.fx-drop');
    var dropTo = +drop.getAttribute('y2');
    drop.setAttribute('y2', 0);
    return { node: node, index: best, drop: drop, dropTo: dropTo, at: null };
  });

  var END = START + REVEAL + SETTLE * 5;
  var breathing = false;
  // Volatility bands start wide and tighten onto the line.
  var tighten = function (t) { return 1 + 1.4 * (1 - easeOutCubic(clamp01((t - START) / (REVEAL + 500)))); };
  waveGroup.classList.add('is-live');

  function frame(now) {
    var t = now - t0;
    var head = progress(t) * (N - 1);
    var k = Math.floor(head);
    var d = '', y;

    for (i = 0; i <= k && i < N; i++) {
      var age = t - printedAt[i];
      y = pts[i].y + noise[i] * AMP * Math.exp(-Math.max(0, age) / SETTLE);
      // Fresh prints at the head still flicker.
      if (k - i < 6 && t < START + REVEAL) y += (Math.random() - 0.5) * 7 * (1 - (k - i) / 6);
      d += (i ? 'L' : 'M') + pts[i].x.toFixed(1) + ' ' + y.toFixed(1);
    }
    var tipX = pts[0].x, tipY = pts[0].y;
    if (k + 1 < N) {
      var f = head - k;
      tipX = pts[k].x + (pts[k + 1].x - pts[k].x) * f;
      tipY = y + (pts[k + 1].y - pts[k].y) * f;
      d += 'L' + tipX.toFixed(1) + ' ' + tipY.toFixed(1);
    }
    live.setAttribute('d', d || 'M0 0');

    // Volatility bands start wide and tighten onto the line.
    var spread = tighten(t);
    // Breathing starts while the bands are still tightening, layered on top of it.
    if (!breathing && t >= START + REVEAL * 0.8) { breathing = true; breathe(now); }
    if (!breathing) bands.forEach(function (band) {
      band.setAttribute('transform', 'translate(0,' + (band.dataset.k * 28 * spread).toFixed(2) + ')');
    });

    var printing = t >= START && k < N - 1;
    tip.setAttribute('opacity', printing ? '1' : '0');
    if (printing) tip.setAttribute('transform', 'translate(' + tipX.toFixed(1) + ',' + tipY.toFixed(1) + ')');

    fills.forEach(function (fill) {
      if (fill.at === null && head >= fill.index) {
        fill.at = t;
        var text = fill.node.querySelector('.fx-label text');
        fill.node.querySelector('.fx-label rect').setAttribute('width', (text.getComputedTextLength() + 11).toFixed(0));
        fill.node.classList.add('is-filled');
      }
      if (fill.at !== null) {
        fill.drop.setAttribute('y2', (fill.dropTo * easeOutCubic(clamp01((t - fill.at - 120) / 520))).toFixed(1));
      }
    });

    if (t < END) {
      requestAnimationFrame(frame);
    } else {
      live.setAttribute('d', smoothD);
      fills.forEach(function (fill) { fill.drop.setAttribute('y2', fill.dropTo); });
    }
  }

  // After the intro the bands breathe: they slowly widen and settle back onto
  // the line, like the About us fan. Each starts from rest (no jump at the
  // hand-over), and the outer bands trail the inner ones. Pauses off screen.
  function breathe(start) {
    var PERIOD = 14000, OPEN = 0.35, LAG = 200;
    var visible = true;
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (e) {
        var was = visible;
        visible = e[0].isIntersecting;
        if (visible && !was) requestAnimationFrame(step);
      }).observe(document.getElementById('hero-art'));
    }
    function step(now) {
      if (!visible) return;
      var t = now - start;
      bands.forEach(function (band) {
        var k = +band.dataset.k;
        var tt = Math.max(0, t - Math.abs(k) * LAG);
        var spread = tighten(now - t0) + OPEN * (1 - Math.cos(2 * Math.PI * tt / PERIOD)) / 2;
        band.setAttribute('transform', 'translate(0,' + (k * 28 * spread).toFixed(2) + ')');
      });
      requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  requestAnimationFrame(frame);
})();
