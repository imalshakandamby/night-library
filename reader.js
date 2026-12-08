// Book tooltips + story reader
(function () {
  const svg = document.querySelector('.scene');
  if (!svg) return;

  // ---------- hover title popup ----------
  const tip = document.createElement('div');
  tip.className = 'book-tip'; tip.setAttribute('role', 'tooltip'); tip.hidden = true;
  document.body.appendChild(tip);
  const placeTip = (x, y) => {
    const r = tip.getBoundingClientRect();
    let left = x + 16, top = y - r.height - 14;
    if (left + r.width > innerWidth - 8) left = x - r.width - 16;
    if (top < 8) top = y + 20;
    tip.style.left = left + 'px'; tip.style.top = top + 'px';
  };
  const books = Array.from(svg.querySelectorAll('.book[data-story]'));
  books.forEach(b => {
    b.addEventListener('mouseenter', e => { tip.textContent = b.dataset.title; tip.hidden = false; placeTip(e.clientX, e.clientY); });
    b.addEventListener('mousemove', e => placeTip(e.clientX, e.clientY));
    b.addEventListener('mouseleave', () => { tip.hidden = true; });
    b.addEventListener('focus', () => { const r = b.getBoundingClientRect(); tip.textContent = b.dataset.title; tip.hidden = false; placeTip(r.right, r.top + 20); });
    b.addEventListener('blur', () => { tip.hidden = true; });
    b.addEventListener('click', () => openStory(b.dataset.story, b));
    b.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openStory(b.dataset.story, b); } });
  });

  // ---------- reader ----------
  const emblemSvg = (key, color, size) => {
    const inner = ((window.EMBLEMS || {})[key] || '').replace(/"G"/g, `"${color}"`);
    return `<svg viewBox="0 0 24 32" width="${size}" height="${size * 4 / 3}" fill="none" stroke="${color}" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;
  };

  // ---------- page border art: slender vines with small translucent blossoms (theme colours) ----------
  // ivory petals + brass-gold stamens + a touch of the shelf's rose, on sage leaves and olive stems
  const STEM = '#6d7a4c', STEM_D = '#4a5636', LEAF_D = '#44603f';
  const rng = (seed) => () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const cub = (p0, p1, p2, p3, t) => {
    const m = 1 - t;
    const x = m*m*m*p0[0] + 3*m*m*t*p1[0] + 3*m*t*t*p2[0] + t*t*t*p3[0];
    const y = m*m*m*p0[1] + 3*m*m*t*p1[1] + 3*m*t*t*p2[1] + t*t*t*p3[1];
    const dx = 3*m*m*(p1[0]-p0[0]) + 6*m*t*(p2[0]-p1[0]) + 3*t*t*(p3[0]-p2[0]);
    const dy = 3*m*m*(p1[1]-p0[1]) + 6*m*t*(p2[1]-p1[1]) + 3*t*t*(p3[1]-p2[1]);
    return [x, y, Math.atan2(dy, dx) * 180 / Math.PI];
  };
  const ART_DEFS = `
      <linearGradient id="fb-leafA" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#a9c29a"/><stop offset=".55" stop-color="#7c9a6e"/><stop offset="1" stop-color="#587a52"/></linearGradient>
      <linearGradient id="fb-leafB" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#97b389"/><stop offset=".55" stop-color="#6b8a60"/><stop offset="1" stop-color="#48684a"/></linearGradient>
      <linearGradient id="fb-leafC" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#bccfa7"/><stop offset=".5" stop-color="#8aa879"/><stop offset="1" stop-color="#64825a"/></linearGradient>
      <linearGradient id="fb-petal" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#e7d3a6"/><stop offset=".35" stop-color="#f7ecd6"/><stop offset=".8" stop-color="#fffaf0"/><stop offset="1" stop-color="#f6dcd2"/></linearGradient>
      <radialGradient id="fb-budg" cx=".5" cy=".7" r=".8"><stop offset="0" stop-color="#f1dfb8"/><stop offset=".6" stop-color="#fffaf0"/><stop offset="1" stop-color="#f1cdc2"/></radialGradient>
      <filter id="fb-drop" x="-20%" y="-20%" width="150%" height="150%"><feDropShadow dx=".8" dy="1.3" stdDeviation="1" flood-color="#4a3624" flood-opacity=".3"/></filter>`;
  const LEAF_FILLS = ['url(#fb-leafA)', 'url(#fb-leafB)', 'url(#fb-leafC)'];
  const leaf = (x, y, ang, L, tone = 0) =>
    `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(ang + 90).toFixed(1)})">
      <path d="M0 0 C${L*.46} ${-L*.2} ${L*.4} ${-L*.78} 0 ${-L} C${-L*.36} ${-L*.8} ${-L*.46} ${-L*.22} 0 0 Z" fill="${LEAF_FILLS[tone % 3]}" stroke="${LEAF_D}" stroke-opacity=".55" stroke-width=".6"/>
      <path d="M0 0 C${-L*.46} ${-L*.22} ${-L*.36} ${-L*.8} 0 ${-L} Z" fill="#fff" fill-opacity=".14"/>
      <path d="M0 1 Q${L*.03} ${-L*.5} 0 ${-L*.92}" fill="none" stroke="#e9f1dc" stroke-opacity=".7" stroke-width=".7" stroke-linecap="round"/>
      <path d="M0 ${-L*.3} L${L*.22} ${-L*.46} M0 ${-L*.3} L${-L*.2} ${-L*.46} M0 ${-L*.55} L${L*.17} ${-L*.69} M0 ${-L*.55} L${-L*.15} ${-L*.68}" fill="none" stroke="#e9f1dc" stroke-opacity=".38" stroke-width=".45" stroke-linecap="round"/></g>`;
  // small five-petalled blossom, translucent ivory with brass stamens (side-on when sq < 1)
  const blossom = (x, y, r, rot = 0, sq = 1) => {
    let p = '', st = '';
    for (let i = 0; i < 5; i++) {
      const len = r * (i % 2 ? .9 : 1), w = len * .34;
      p += `<g transform="rotate(${i * 72})"><path d="M0 0 C${-w} ${-len*.2} ${-w*1.1} ${-len*.72} 0 ${-len} C${w*1.1} ${-len*.72} ${w} ${-len*.2} 0 0 Z" fill="url(#fb-petal)" fill-opacity=".94" stroke="#bfa676" stroke-opacity=".75" stroke-width=".55"/><path d="M0 ${-len*.12} L0 ${-len*.74}" stroke="#bfa676" stroke-opacity=".5" stroke-width=".4"/></g>`;
    }
    for (let i = 0; i < 6; i++) {
      const a = (i * 60 + 20) * Math.PI / 180, l = r * (.34 + (i % 2) * .1), ex = (Math.cos(a) * l).toFixed(1), ey = (Math.sin(a) * l).toFixed(1);
      st += `<path d="M0 0 L${ex} ${ey}" stroke="#c39a45" stroke-width=".5"/><circle cx="${ex}" cy="${ey}" r="${(r * .045 + .35).toFixed(1)}" fill="#e2b84f" stroke="#a8823a" stroke-width=".25"/>`;
    }
    return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${rot})"><g transform="scale(1 ${sq})" filter="url(#fb-drop)">${p}<circle r="${(r * .1).toFixed(1)}" fill="#d9ad4a"/>${st}</g></g>`;
  };
  const bud = (x, y, ang, s = 1) =>
    `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(ang + 90).toFixed(1)}) scale(${s})" filter="url(#fb-drop)">
      <path d="M0 0 L0 -5" stroke="${STEM}" stroke-width="1" stroke-linecap="round"/>
      <path d="M0 -4 C4.4 -6 4.2 -13 0 -17 C-4.2 -13 -4.4 -6 0 -4 Z" fill="url(#fb-budg)" stroke="#bfa676" stroke-opacity=".75" stroke-width=".55"/>
      <path d="M0 -4.5 C2 -8 1.6 -12 0 -15" fill="none" stroke="#bfa676" stroke-opacity=".5" stroke-width=".4"/>
      <path d="M0 -4 C-3 -4.6 -3.6 -7.6 -2.6 -9 M0 -4 C3 -4.6 3.6 -7.6 2.6 -9" fill="#7c9a6e" stroke="${LEAF_D}" stroke-opacity=".7" stroke-width=".6"/></g>`;
  // decorate a cubic stem: specs = [t, kind, side, size, tone]; dir = +1 leaves point along the stem, -1 against it
  function along(curve, specs, dir, seed) {
    const [p0, p1, p2, p3] = curve, R = rng(seed * 311 + 7);
    const stem = `<g><path d="M${p0} C${p1} ${p2} ${p3}" fill="none" stroke="${STEM_D}" stroke-width="2.2" stroke-linecap="round"/><path d="M${p0} C${p1} ${p2} ${p3}" fill="none" stroke="${STEM}" stroke-width="1.4" stroke-linecap="round"/><path d="M${p0} C${p1} ${p2} ${p3}" fill="none" stroke="#b8c48f" stroke-width=".4" stroke-linecap="round" stroke-opacity=".7" transform="translate(-.4 -.4)"/></g>`;
    let under = '', over = '';
    specs.forEach(([t, kind, side, size, tone], i) => {
      const [x, y, a] = cub(p0, p1, p2, p3, t), ar = (a + (dir < 0 ? 180 : 0)) * Math.PI / 180;
      const base = a + (dir < 0 ? 180 : 0), jitter = (R() - .5) * 14;
      if (kind === 'leaf') under += leaf(x, y, base + side * (52 + jitter), size, tone ?? i);
      else if (kind === 'bud') over += bud(x, y, base + side * (38 + jitter), size);
      else {
        const off = size * .55 + 7, nx = Math.cos(ar + side * Math.PI / 2), ny = Math.sin(ar + side * Math.PI / 2);
        const fx = x + nx * off, fy = y + ny * off;
        under += `<path d="M${x.toFixed(1)} ${y.toFixed(1)} Q${((x + fx) / 2 + 1).toFixed(1)} ${((y + fy) / 2 - 1).toFixed(1)} ${fx.toFixed(1)} ${fy.toFixed(1)}" stroke="${STEM}" stroke-width="1" fill="none"/>`;
        over += blossom(fx, fy, size, R() * 72, .8 + R() * .2);
      }
    });
    return stem + under + over;
  }
  // seamless vertical strip (vine wanders but starts and ends on x = 38, so tiles join)
  const TW = 80, TH = 600;
  const tilePts = [[38, -6], [29, 150], [49, 300], [31, 450], [38, 606]];
  const tileSegs = tilePts.slice(0, -1).map((p, i) => { const q = tilePts[i + 1]; return [p, [p[0], p[1] + 55], [q[0], q[1] - 55], q]; });
  const tileSpecs = [
    [[.3, 'leaf', -1, 25], [.62, 'leaf', 1, 22], [.5, 'flower', 1, 14], [.12, 'bud', -1, .9], [.86, 'bud', 1, .9]],
    [[.18, 'leaf', 1, 24], [.42, 'flower', -1, 16], [.55, 'leaf', 1, 27], [.8, 'flower', 1, 12], [.9, 'leaf', -1, 20]],
    [[.2, 'leaf', -1, 26], [.44, 'flower', 1, 15], [.62, 'leaf', -1, 23], [.78, 'bud', -1, 1], [.9, 'leaf', 1, 21]],
    [[.18, 'leaf', 1, 24], [.34, 'flower', -1, 13], [.58, 'leaf', 1, 26], [.72, 'flower', 1, 16], [.9, 'bud', -1, .9]],
  ];
  const tileInner = tileSegs.map((c, i) => along(c, tileSpecs[i], -1, i + 1)).join('');
  // top corner (top-left orientation): the vine climbs the left edge, then arcs along the top and thins out
  const cornerSvg = `<svg viewBox="0 0 300 240" aria-hidden="true">
      ${along([[38, 240], [38, 190], [26, 132], [50, 96]], [[.2, 'leaf', 1, 24], [.4, 'leaf', -1, 26], [.55, 'flower', 1, 14], [.7, 'leaf', 1, 22], [.3, 'bud', -1, .9]], 1, 21)}
      ${along([[50, 96], [68, 56], [118, 36], [178, 46]], [[.22, 'flower', -1, 21], [.3, 'leaf', 1, 27], [.48, 'leaf', -1, 26], [.6, 'flower', 1, 17], [.78, 'bud', -1, 1], [.9, 'leaf', 1, 21]], 1, 22)}
      ${along([[178, 46], [214, 54], [250, 58], [292, 50]], [[.2, 'flower', -1, 14], [.42, 'leaf', 1, 22], [.62, 'bud', 1, 1], [.78, 'leaf', -1, 17], [.95, 'bud', -1, .8]], 1, 23)}
      ${blossom(38, 82, 20, 14, .92)}${blossom(64, 70, 16, 40)}${blossom(52, 56, 12, 70, .85)}
    </svg>`;
  const frameArt = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>${ART_DEFS}</defs></svg>
      <div class="vstrip l" aria-hidden="true"></div>
      <div class="vstrip r" aria-hidden="true"></div>
      <div class="corner tl" aria-hidden="true">${cornerSvg}</div><div class="corner tr" aria-hidden="true">${cornerSvg}</div>
      <div class="corner bl" aria-hidden="true">${cornerSvg}</div><div class="corner br" aria-hidden="true">${cornerSvg}</div>`;
  const divider = `<svg class="divider" viewBox="0 0 220 24" aria-hidden="true"><g fill="none" stroke="#8a7a52" stroke-width="1.4" stroke-linecap="round">
      <path d="M10 12 L88 12 M132 12 L210 12"/><path d="M88 12 q8 -8 16 -2 M132 12 q-8 -8 -16 -2"/></g>
      <path d="M110 18 C102 12 103 6 107 6 C109 6 110 8 110 9.5 C110 8 111 6 113 6 C117 6 118 12 110 18 Z" fill="#c98a7a"/>
      <path d="M70 12 q4 -6 8 0 q-4 6 -8 0 Z M142 12 q4 -6 8 0 q-4 6 -8 0 Z" fill="#9aab72"/></svg>`;

  const reader = document.createElement('div');
  reader.className = 'reader'; reader.hidden = true;
  reader.setAttribute('role', 'dialog'); reader.setAttribute('aria-modal', 'true'); reader.setAttribute('aria-labelledby', 'story-title');
  reader.innerHTML = `<div class="reader-scroll"><article class="page"></article></div>`;
  document.body.appendChild(reader);
  const page = reader.querySelector('.page');
  let lastBook = null;

  function splitTitle(t) {
    const w = t.split(' '); const k = Math.max(1, Math.floor(w.length / 2));
    return [w.slice(0, k).join(' '), w.slice(k).join(' ')];
  }
  // one continuous vine per side: whole tiles stacked (and stretched a touch) to fit the page height exactly,
  // so the stem always meets the corner pieces and never breaks at a seam
  function fillStrips() {
    page.querySelectorAll('.vstrip').forEach(el => {
      const w = el.clientWidth, h = el.clientHeight;
      if (!w || h < 100) { el.innerHTML = ''; return; }
      const H = h * TW / w, n = Math.max(1, Math.round(H / TH)), k = H / (n * TH);
      let copies = '';
      for (let i = 0; i < n; i++) copies += `<g transform="translate(0 ${i * TH})">${tileInner}</g>`;
      el.innerHTML = `<svg viewBox="0 0 ${TW} ${H.toFixed(1)}" width="100%" height="100%" preserveAspectRatio="none" aria-hidden="true"><g transform="scale(1 ${k.toFixed(4)})">${copies}</g></svg>`;
    });
  }
  window.addEventListener('resize', () => { if (!reader.hidden) fillStrips(); });
  function openStory(id, fromEl) {
    const s = (window.STORIES || {})[id]; if (!s) return;
    lastBook = fromEl || null; tip.hidden = true;
    const [t1, t2] = splitTitle(s.title);
    let html = `<button class="close" type="button" aria-label="Close story">&times;</button>
      ${frameArt}
      <header><div class="emblem">${emblemSvg(s.emblem, '#a8823a', 30)}</div>
      <h1 id="story-title"><span class="t1">${t1}</span><span class="t2">${t2}</span></h1>${divider}</header>`;
    s.sections.forEach((sec, i) => {
      html += `<section class="sec ${i % 2 ? 'rev' : ''}"><div class="txt"><p>${sec.text}</p></div>
        <figure>${window.storyScene ? window.storyScene(sec.scene, Math.floor(Math.random() * 1e6)) : ''}</figure></section>`;
      if (i < s.sections.length - 1 && i % 2 === 1) html += `<div class="sec-divider">${divider}</div>`;
    });
    html += `<p class="end-heart" aria-hidden="true">&#9829;</p>
      <aside class="moral"><strong>Moral:</strong> ${s.moral}</aside>
      <button class="back" type="button">Back to the shelf</button>`;
    page.innerHTML = html;
    reader.hidden = false;
    fillStrips();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { if (!reader.hidden) fillStrips(); });
    reader.querySelector('.reader-scroll').scrollTop = 0;
    requestAnimationFrame(() => reader.classList.add('open'));
    page.querySelector('.close').addEventListener('click', closeStory);
    page.querySelector('.back').addEventListener('click', closeStory);
    page.querySelector('.close').focus();
  }
  function closeStory() {
    reader.classList.remove('open');
    setTimeout(() => { reader.hidden = true; page.innerHTML = ''; if (lastBook) lastBook.focus(); }, 350);
  }
  reader.addEventListener('click', e => { if (e.target.classList.contains('reader-scroll')) closeStory(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !reader.hidden) closeStory(); });
  window.openStory = openStory;
})();
