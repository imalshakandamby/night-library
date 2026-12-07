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

  // ---------- page border art (flowering vines, corner tufts, centre ornaments) ----------
  const LEAF_D = '#5f7a45', LEAF_M = '#8aa266', LEAF_L = '#a9bd84', STEM = '#6f7f4a';
  const cub = (p0, p1, p2, p3, t) => {
    const m = 1 - t;
    const x = m*m*m*p0[0] + 3*m*m*t*p1[0] + 3*m*t*t*p2[0] + t*t*t*p3[0];
    const y = m*m*m*p0[1] + 3*m*m*t*p1[1] + 3*m*t*t*p2[1] + t*t*t*p3[1];
    const dx = 3*m*m*(p1[0]-p0[0]) + 6*m*t*(p2[0]-p1[0]) + 3*t*t*(p3[0]-p2[0]);
    const dy = 3*m*m*(p1[1]-p0[1]) + 6*m*t*(p2[1]-p1[1]) + 3*t*t*(p3[1]-p2[1]);
    return [x, y, Math.atan2(dy, dx) * 180 / Math.PI];
  };
  const leaf = (x, y, ang, L, fill) =>
    `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(ang + 90).toFixed(1)})">
      <path d="M0 0 C${L*.42} ${-L*.25} ${L*.38} ${-L*.75} 0 ${-L} C${-L*.38} ${-L*.75} ${-L*.42} ${-L*.25} 0 0 Z" fill="${fill}" stroke="${LEAF_D}" stroke-width=".9"/>
      <path d="M0 -1 L0 ${-L*.82}" stroke="${LEAF_D}" stroke-width=".7" opacity=".7"/>
      <path d="M${-L*.12} ${-L*.2} L${-L*.32} ${-L*.42}" stroke="#fff" stroke-width=".9" opacity=".35"/></g>`;
  const flower = (x, y, r, petal = '#eaa58c', edge = '#b5664f') => {
    let s = '';
    for (let i = 0; i < 5; i++) {
      const a = i * 72 - 90;
      s += `<ellipse cx="${x}" cy="${y - r * .55}" rx="${r * .46}" ry="${r * .62}" transform="rotate(${a + 90} ${x} ${y})" fill="${petal}" stroke="${edge}" stroke-width=".8"/>`;
    }
    s += `<circle cx="${x}" cy="${y}" r="${r * .3}" fill="#e9c46a" stroke="#a8823a" stroke-width=".7"/>`;
    for (let i = 0; i < 5; i++) { const a = (i * 72 - 54) * Math.PI / 180; s += `<path d="M${x} ${y} L${(x + Math.cos(a) * r * .55).toFixed(1)} ${(y + Math.sin(a) * r * .55).toFixed(1)}" stroke="${edge}" stroke-width=".5" opacity=".6"/>`; }
    return s;
  };
  const bud = (x, y, ang) => `<g transform="translate(${x} ${y}) rotate(${ang})"><path d="M0 0 L0 -6" stroke="${STEM}" stroke-width="1"/>
      <path d="M0 -5 C3 -7 3 -12 0 -14 C-3 -12 -3 -7 0 -5 Z" fill="#eaa58c" stroke="#b5664f" stroke-width=".7"/>
      <path d="M0 -5 C2 -6 2.5 -8 1.5 -9 M0 -5 C-2 -6 -2.5 -8 -1.5 -9" stroke="${LEAF_D}" stroke-width=".9" fill="none"/></g>`;
  function vine(curve, n, Lmax, Lmin, seed) {
    let s = `<path d="M${curve[0]} C${curve[1]} ${curve[2]} ${curve[3]}" fill="none" stroke="${STEM}" stroke-width="1.7" stroke-linecap="round"/>`;
    for (let i = 0; i < n; i++) {
      const t = 0.08 + i * (0.9 / n);
      const [x, y, a] = cub(curve[0], curve[1], curve[2], curve[3], t);
      const side = i % 2 ? 1 : -1;
      const L = Lmax - (Lmax - Lmin) * (i / n);
      s += leaf(x, y, a + side * (52 + ((i * seed) % 3) * 6), L, [LEAF_M, LEAF_L, LEAF_M][(i + seed) % 3]);
    }
    return s;
  }
  // corner branch: origin = frame corner (top-left orientation), mirrored with CSS for the others
  const branch = `<svg viewBox="0 0 230 230" aria-hidden="true">
      ${vine([[16, 22], [70, 6], [130, 4], [222, 26]], 12, 20, 10, 1)}
      ${vine([[22, 16], [6, 70], [4, 130], [26, 214]], 10, 19, 10, 2)}
      ${vine([[40, 30], [70, 40], [92, 54], [110, 76]], 5, 14, 8, 3)}
      ${bud(222, 26, 70)}${bud(26, 214, 170)}${bud(110, 76, 135)}
      ${flower(40, 38, 15)}${flower(60, 22, 8, '#f0c2ad')}${flower(138, 16, 9, '#f0c2ad')}${flower(16, 132, 8.5, '#f0c2ad')}
      <circle cx="62" cy="62" r="2.4" fill="#c97e6a"/><circle cx="68" cy="56" r="1.8" fill="#c97e6a"/><circle cx="57" cy="69" r="1.6" fill="#c97e6a"/>
    </svg>`;
  const smallBranch = `<svg viewBox="0 0 160 160" aria-hidden="true">
      ${vine([[16, 20], [56, 8], [100, 8], [150, 22]], 8, 15, 8, 2)}
      ${vine([[20, 16], [8, 56], [8, 100], [22, 150]], 8, 15, 8, 1)}
      ${flower(30, 30, 9)}${bud(150, 22, 70)}${bud(22, 150, 170)}
    </svg>`;
  const tuft = `<svg viewBox="-20 -20 40 40" aria-hidden="true">
      ${leaf(0, 0, -135, 15, LEAF_M)}${leaf(0, 0, -100, 12, LEAF_L)}${leaf(0, 0, -170, 12, LEAF_L)}
      <circle cx="0" cy="0" r="2.4" fill="#c97e6a" stroke="#8a4a3a" stroke-width=".6"/></svg>`;
  const topOrn = `<svg viewBox="0 0 160 30" aria-hidden="true">
      <rect x="18" y="8" width="124" height="14" fill="#f5ecd9"/>
      <g fill="none" stroke="#9a7f52" stroke-width="1.3" stroke-linecap="round">
        <path d="M68 15 C58 6 46 6 42 12 C39 17 45 21 49 17 M42 12 C34 18 26 18 20 15"/>
        <path d="M92 15 C102 6 114 6 118 12 C121 17 115 21 111 17 M118 12 C126 18 134 18 140 15"/></g>
      ${leaf(30, 15, -100, 7, LEAF_L)}${leaf(130, 15, -80, 7, LEAF_L)}
      <path d="M80 22 C70 15 71 8 75.5 8 C78 8 80 10 80 12 C80 10 82 8 84.5 8 C89 8 90 15 80 22 Z" fill="#c98a7a" stroke="#9a5a4a" stroke-width=".8"/></svg>`;
  const botOrn = `<svg viewBox="0 0 160 34" aria-hidden="true">
      <rect x="24" y="9" width="112" height="16" fill="#f5ecd9"/>
      <path d="M30 17 C55 10 105 10 130 17" fill="none" stroke="${STEM}" stroke-width="1.4"/>
      ${leaf(50, 14, -150, 11, LEAF_M)}${leaf(62, 13, -30, 10, LEAF_L)}${leaf(98, 13, -150, 10, LEAF_L)}${leaf(110, 14, -30, 11, LEAF_M)}
      ${leaf(80, 12, -90, 12, LEAF_M)}${flower(80, 18, 6)}<circle cx="36" cy="17" r="2" fill="#c97e6a"/><circle cx="124" cy="17" r="2" fill="#c97e6a"/></svg>`;
  const frameArt = `<div class="frame" aria-hidden="true"></div><div class="frame inner" aria-hidden="true"></div>
      <div class="branch tl">${branch}</div><div class="branch tr">${branch}</div>
      <div class="branch small bl">${smallBranch}</div><div class="branch small br">${smallBranch}</div>
      <div class="tuft tl">${tuft}</div><div class="tuft tr">${tuft}</div><div class="tuft bl">${tuft}</div><div class="tuft br">${tuft}</div>
      <div class="orn top">${topOrn}</div><div class="orn bottom">${botOrn}</div>`;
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
