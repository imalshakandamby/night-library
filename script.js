// Cozy Bookshelf interactions
(function () {
  // Full-screen wallpaper: match the SVG viewBox to the window's shape so the
  // green striped wall, lighting, vignette and grain cover the whole screen,
  // while the 1024x1024 shelf area stays centred and fully visible.
  const svg = document.querySelector('.scene');
  const fills = svg ? svg.querySelectorAll('.bg-fill') : [];
  const SIZE = 1024;
  function fit() {
    if (!svg) return;
    const ratio = window.innerWidth / Math.max(window.innerHeight, 1);
    let x = 0, y = 0, w = SIZE, h = SIZE;
    if (ratio >= 1) { w = SIZE * ratio; x = (SIZE - w) / 2; }
    else { h = SIZE / ratio; y = (SIZE - h) / 2; }
    // a little breathing room around the shelves on very large screens
    const pad = 0.03;
    x -= w * pad / 2; y -= h * pad / 2; w *= 1 + pad; h *= 1 + pad;
    svg.setAttribute('viewBox', `${x.toFixed(1)} ${y.toFixed(1)} ${w.toFixed(1)} ${h.toFixed(1)}`);
    fills.forEach(el => {
      el.setAttribute('x', x.toFixed(1)); el.setAttribute('y', y.toFixed(1));
      el.setAttribute('width', w.toFixed(1)); el.setAttribute('height', h.toFixed(1));
    });
  }
  fit();
  window.addEventListener('resize', fit);

  // Cactus: each click blooms one more flower, up to 3.
  const cactus = document.getElementById('cactus');
  if (cactus) {
    const slots = Array.from(cactus.querySelectorAll('.bloom-slot'));
    const bloom = () => {
      const next = slots.find(s => !s.classList.contains('bloomed'));
      cactus.classList.remove('wiggle');
      void cactus.getBoundingClientRect(); // restart wiggle
      cactus.classList.add('wiggle');
      if (next) next.classList.add('bloomed');
      if (!slots.some(s => !s.classList.contains('bloomed'))) {
        cactus.setAttribute('aria-label', 'Cactus: in full bloom');
      }
    };
    cactus.addEventListener('click', bloom);
    cactus.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); bloom(); }
    });
  }

  // ---------- helpers ----------
  const toSvg = (evt) => {
    const pt = svg.createSVGPoint(); pt.x = evt.clientX; pt.y = evt.clientY;
    return pt.matrixTransform(svg.getScreenCTM().inverse());
  };
  const restart = (el, cls) => { el.classList.remove(cls); void el.getBoundingClientRect(); el.classList.add(cls); };

  // ---------- Firefly jar ----------
  const jar = document.getElementById('firefly-jar');
  const ffEls = Array.from(document.querySelectorAll('#fireflies .firefly'));
  const jarGlow = document.querySelector('.jar-glow');
  if (svg && jar && ffEls.length) {
    svg.classList.add('ff-js');
    const BOX = { x0: 457, x1: 527, y0: 542, y1: 616 };      // roaming area inside the glass
    let hovering = false, released = false;
    const flies = ffEls.map((g, i) => {
      const glow = g.querySelector('.ff-glow'), core = g.querySelector('.ff-core');
      return { g, glow, core, x: +glow.getAttribute('cx'), y: +glow.getAttribute('cy'),
               a: Math.random() * Math.PI * 2, phase: Math.random() * 6, mode: 'jar', vx: 0, vy: 0, life: 0, delay: i * 0.18 };
    });
    jar.addEventListener('mouseenter', () => { hovering = true; });
    jar.addEventListener('mouseleave', () => { hovering = false; });
    const release = () => {
      if (released) return;
      released = true;
      jar.classList.add('open');
      jar.setAttribute('aria-label', 'Firefly jar: open and empty');
      flies.forEach(f => { f.mode = 'leaving'; f.life = -f.delay; });
    };
    jar.addEventListener('click', release);
    jar.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); release(); } });

    let last = performance.now();
    function tick(now) {
      const dt = Math.min((now - last) / 1000, 0.05); last = now;
      const vb = svg.viewBox.baseVal;
      let inside = 0;
      flies.forEach(f => {
        if (f.mode === 'gone') return;
        f.phase += dt;
        if (f.mode === 'jar') {
          inside++;
          const speed = hovering ? 48 : 13;
          f.a += (Math.random() - 0.5) * (hovering ? 7 : 3) * dt;
          f.x += Math.cos(f.a) * speed * dt; f.y += Math.sin(f.a) * speed * dt;
          if (f.x < BOX.x0 || f.x > BOX.x1) { f.a = Math.PI - f.a; f.x = Math.max(BOX.x0, Math.min(BOX.x1, f.x)); }
          if (f.y < BOX.y0 || f.y > BOX.y1) { f.a = -f.a; f.y = Math.max(BOX.y0, Math.min(BOX.y1, f.y)); }
        } else if (f.mode === 'leaving') {
          f.life += dt;
          if (f.life < 0) { inside++; f.x += Math.cos(f.a) * 30 * dt; f.y += Math.sin(f.a) * 30 * dt; }
          else {
            // rise to the open mouth, then burst out
            const tx = 492 + Math.sin(f.phase * 3) * 10, ty = 500;
            f.vx += (tx - f.x) * 3 * dt; f.vy += (ty - f.y) * 3 * dt - 40 * dt;
            f.vx *= 0.96; f.vy *= 0.96;
            f.x += f.vx * dt; f.y += f.vy * dt;
            if (f.y < 515) {
              f.mode = 'free'; f.life = 0;
              f.a = -Math.PI / 2 + (Math.random() - 0.5) * 2.4;
              f.speed = 70 + Math.random() * 60;
            }
          }
        } else if (f.mode === 'free') {
          f.life += dt;
          f.a += (Math.random() - 0.5) * 4 * dt;
          f.speed += 12 * dt;
          f.x += Math.cos(f.a) * f.speed * dt; f.y += Math.sin(f.a) * f.speed * dt;
          const fade = Math.max(0, 1 - Math.max(0, f.life - 4) / 2.5);
          f.g.style.opacity = fade;
          if (fade <= 0 || f.x < vb.x - 30 || f.x > vb.x + vb.width + 30 || f.y < vb.y - 30 || f.y > vb.y + vb.height + 30) {
            f.mode = 'gone'; f.g.style.display = 'none'; return;
          }
        }
        const flicker = 0.55 + 0.45 * Math.sin(f.phase * (hovering ? 9 : 3.2));
        f.glow.setAttribute('cx', f.x.toFixed(1)); f.glow.setAttribute('cy', f.y.toFixed(1));
        f.core.setAttribute('cx', f.x.toFixed(1)); f.core.setAttribute('cy', f.y.toFixed(1));
        f.glow.style.opacity = flicker; f.core.style.opacity = 0.6 + flicker * 0.4;
      });
      if (jarGlow) jarGlow.style.opacity = (inside / flies.length).toFixed(2);
      if (flies.some(f => f.mode !== 'gone')) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  // ---------- Kitten: looks at the cursor, says hi on click ----------
  const kitten = document.getElementById('kitten');
  if (svg && kitten) {
    const pupils = kitten.querySelectorAll('.pupil-g');
    const heads = kitten.querySelectorAll('.cat-head');
    const bubble = kitten.querySelector('.cat-bubble');
    const HEAD = { x: 746, y: 585 };
    svg.addEventListener('mousemove', e => {
      const p = toSvg(e);
      const dx = p.x - HEAD.x, dy = p.y - HEAD.y, dist = Math.hypot(dx, dy);
      if (dist < 280) {
        const k = Math.min(dist, 120) / 120;
        const ox = (dx / (dist || 1)) * 2.8 * k, oy = (dy / (dist || 1)) * 2.6 * k;
        pupils.forEach(el => el.setAttribute('transform', `translate(${ox.toFixed(2)} ${oy.toFixed(2)})`));
        const tilt = Math.max(-8, Math.min(8, dx / 18));
        heads.forEach(el => { el.style.transform = `rotate(${tilt.toFixed(1)}deg)`; });
      } else {
        pupils.forEach(el => el.setAttribute('transform', ''));
        heads.forEach(el => { el.style.transform = ''; });
      }
    });
    svg.addEventListener('mouseleave', () => {
      pupils.forEach(el => el.setAttribute('transform', ''));
      heads.forEach(el => { el.style.transform = ''; });
    });
    let bubbleTimer;
    const sayHi = () => {
      if (!bubble) return;
      bubble.classList.add('show');
      clearTimeout(bubbleTimer);
      bubbleTimer = setTimeout(() => bubble.classList.remove('show'), 2600);
    };
    kitten.addEventListener('click', sayHi);
    kitten.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); sayHi(); } });
  }

  // ---------- Hanging items: swing on click (hover is handled in CSS) ----------
  document.querySelectorAll('.crystal-charm, .charm, #dreamcatcher').forEach(el => {
    el.addEventListener('click', () => {
      if (el.classList.contains('charm')) {
        // a tap on the garland sets every charm swaying, one after another
        document.querySelectorAll('.charm').forEach((c, i) => setTimeout(() => restart(c, 'swing'), i * 90));
      } else restart(el, 'swing');
    });
    el.addEventListener('animationend', () => el.classList.remove('swing'));
  });

  // ---------- Crystal globe: swirls, speeds up on hover, shines on click ----------
  const globe = document.getElementById('crystal-globe');
  if (globe) {
    const anims = () => globe.getAnimations({ subtree: true }).filter(a => a.animationName && /^(spin|spinRev|globePulse)$/.test(a.animationName));
    let target = 1, rate = 1;
    const ease = () => {
      rate += (target - rate) * 0.08;
      anims().forEach(a => { a.playbackRate = rate; });
      if (Math.abs(target - rate) > 0.01) requestAnimationFrame(ease);
    };
    globe.addEventListener('mouseenter', () => { target = 6; requestAnimationFrame(ease); });
    globe.addEventListener('mouseleave', () => { target = 1; requestAnimationFrame(ease); });
    const shine = () => restart(globe, 'shine');
    globe.addEventListener('click', shine);
    globe.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); shine(); } });
    globe.addEventListener('animationend', e => { if (e.animationName === 'shineBurst') globe.classList.remove('shine'); });
  }
})();
