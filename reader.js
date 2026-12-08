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

  // ---------- page border art (botanical vines: shaded roses, daisies, blossoms, veined leaves, berries) ----------
  const LEAF_D = '#3f5a2c', STEM = '#5a6b38', STEM_HI = '#9bb06a';
  const rng = (seed) => () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const cub = (p0, p1, p2, p3, t) => {
    const m = 1 - t;
    const x = m*m*m*p0[0] + 3*m*m*t*p1[0] + 3*m*t*t*p2[0] + t*t*t*p3[0];
    const y = m*m*m*p0[1] + 3*m*m*t*p1[1] + 3*m*t*t*p2[1] + t*t*t*p3[1];
    const dx = 3*m*m*(p1[0]-p0[0]) + 6*m*t*(p2[0]-p1[0]) + 3*t*t*(p3[0]-p2[0]);
    const dy = 3*m*m*(p1[1]-p0[1]) + 6*m*t*(p2[1]-p1[1]) + 3*t*t*(p3[1]-p2[1]);
    return [x, y, Math.atan2(dy, dx) * 180 / Math.PI];
  };
  // shared gradients and filters (one hidden <svg>, referenced by every piece of border art)
  const artDefs = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
      <linearGradient id="fb-leafA" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#b3c985"/><stop offset=".55" stop-color="#7d9b52"/><stop offset="1" stop-color="#587a3a"/></linearGradient>
      <linearGradient id="fb-leafB" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#9fb872"/><stop offset=".55" stop-color="#6c8d47"/><stop offset="1" stop-color="#476830"/></linearGradient>
      <linearGradient id="fb-leafC" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#c3d493"/><stop offset=".5" stop-color="#8fab5f"/><stop offset="1" stop-color="#628244"/></linearGradient>
      <radialGradient id="fb-rose" cx=".5" cy=".95" r="1"><stop offset="0" stop-color="#c8584f"/><stop offset=".45" stop-color="#e99a8a"/><stop offset="1" stop-color="#fbd9cb"/></radialGradient>
      <radialGradient id="fb-roseIn" cx=".5" cy=".95" r="1"><stop offset="0" stop-color="#b94a45"/><stop offset=".5" stop-color="#dc8173"/><stop offset="1" stop-color="#f4b9a8"/></radialGradient>
      <radialGradient id="fb-blush" cx=".5" cy=".95" r="1"><stop offset="0" stop-color="#d98aa0"/><stop offset=".55" stop-color="#f0b9c3"/><stop offset="1" stop-color="#fdeaea"/></radialGradient>
      <radialGradient id="fb-lav" cx=".5" cy=".95" r="1"><stop offset="0" stop-color="#8f74b8"/><stop offset=".55" stop-color="#c3aedd"/><stop offset="1" stop-color="#f1e8f8"/></radialGradient>
      <linearGradient id="fb-daisy" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#e9d8a0"/><stop offset=".5" stop-color="#fbf4dc"/><stop offset="1" stop-color="#ffffff"/></linearGradient>
      <radialGradient id="fb-core" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#f9de78"/><stop offset=".6" stop-color="#d9a032"/><stop offset="1" stop-color="#9c6a1c"/></radialGradient>
      <radialGradient id="fb-berry" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#f08e7c"/><stop offset=".55" stop-color="#c24a45"/><stop offset="1" stop-color="#7a2528"/></radialGradient>
      <filter id="fb-drop" x="-15%" y="-15%" width="140%" height="140%"><feDropShadow dx="1" dy="1.6" stdDeviation="1.3" flood-color="#3a2a1c" flood-opacity=".38"/></filter>
      <filter id="fb-organic" x="-20%" y="-20%" width="140%" height="140%"><feTurbulence type="fractalNoise" baseFrequency=".09" numOctaves="2" seed="3" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="2.4"/></filter>
    </defs></svg>`;
  const LEAF_FILLS = ['url(#fb-leafA)', 'url(#fb-leafB)', 'url(#fb-leafC)'];
  const leaf = (x, y, ang, L, tone = 0) => {
    let veins = '';
    for (let k = 1; k <= 4; k++) {
      const yy = -L * (.12 + .19 * k), w = L * (.3 - k * .03);
      veins += `<path d="M0 ${yy} Q${w * .6} ${yy - L * .03} ${w} ${yy - L * .16} M0 ${yy} Q${-w * .6} ${yy - L * .03} ${-w} ${yy - L * .16}" fill="none" stroke="#e8f0c8" stroke-opacity=".5" stroke-width=".55" stroke-linecap="round"/>`;
    }
    return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(ang + 90).toFixed(1)})">
      <path d="M0 0 C${L*.5} ${-L*.18} ${L*.44} ${-L*.8} 0 ${-L} C${-L*.4} ${-L*.82} ${-L*.5} ${-L*.2} 0 0 Z" fill="${LEAF_FILLS[tone % 3]}" stroke="${LEAF_D}" stroke-opacity=".7" stroke-width=".8"/>
      <path d="M0 0 C${-L*.5} ${-L*.2} ${-L*.4} ${-L*.82} 0 ${-L} Z" fill="#2c4420" fill-opacity=".16"/>
      <path d="M0 1 Q${L*.04} ${-L*.5} 0 ${-L*.94}" fill="none" stroke="#e9f0c6" stroke-opacity=".75" stroke-width=".9" stroke-linecap="round"/>
      ${veins}</g>`;
  };
  const rose = (x, y, r, rot = 0) => {
    const petal = (n, sz, off, fill) => { let s = ''; for (let i = 0; i < n; i++) s += `<g transform="rotate(${(off + i * 360 / n).toFixed(1)})"><path d="M0 0 C${-sz*.78} ${-sz*.1} ${-sz*.9} ${-sz*.92} 0 ${-sz} C${sz*.9} ${-sz*.92} ${sz*.78} ${-sz*.1} 0 0 Z" fill="${fill}" stroke="#a8453f" stroke-opacity=".5" stroke-width=".6"/><path d="M${-sz*.35} ${-sz*.86} Q0 ${-sz*1.0} ${sz*.35} ${-sz*.86}" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width=".8"/></g>`; return s; };
    return `<g transform="translate(${x} ${y}) rotate(${rot})" filter="url(#fb-organic)"><g filter="url(#fb-drop)">
      ${petal(7, r, 0, 'url(#fb-rose)')}${petal(6, r * .76, 26, 'url(#fb-rose)')}${petal(5, r * .54, 8, 'url(#fb-roseIn)')}${petal(4, r * .34, 40, 'url(#fb-roseIn)')}
      <path d="M0 0 m-${r*.1} 0 a${r*.1} ${r*.1} 0 1 1 ${r*.2} 0 a${r*.2} ${r*.2} 0 1 1 -${r*.34} ${r*.08}" fill="none" stroke="#8f3434" stroke-opacity=".7" stroke-width=".7"/></g></g>`;
  };
  const daisy = (x, y, r, rot = 0) => {
    let s = '';
    for (let i = 0; i < 14; i++) s += `<ellipse cx="0" cy="${-r * .56}" rx="${r * .13}" ry="${r * .46}" transform="rotate(${i * 360 / 14})" fill="url(#fb-daisy)" stroke="#c9b680" stroke-opacity=".75" stroke-width=".5"/>`;
    let dots = '';
    for (let i = 0; i < 9; i++) { const a = i * 137.5 * Math.PI / 180, d = r * .07 * Math.sqrt(i + 1) * 1.1; dots += `<circle cx="${(Math.cos(a) * d).toFixed(1)}" cy="${(Math.sin(a) * d).toFixed(1)}" r=".6" fill="#7a4c14" opacity=".55"/>`; }
    return `<g transform="translate(${x} ${y}) rotate(${rot})" filter="url(#fb-organic)"><g filter="url(#fb-drop)">${s}<circle r="${r * .26}" fill="url(#fb-core)" stroke="#8a5c18" stroke-opacity=".6" stroke-width=".6"/>${dots}</g></g>`;
  };
  const blossom = (x, y, r, grad = 'url(#fb-blush)', rot = 0) => {
    let s = '', st = '';
    for (let i = 0; i < 5; i++) s += `<g transform="rotate(${i * 72})"><path d="M0 0 C${-r*.7} ${-r*.2} ${-r*.78} ${-r*.95} ${-r*.12} ${-r*.98} Q0 ${-r*.86} ${r*.12} ${-r*.98} C${r*.78} ${-r*.95} ${r*.7} ${-r*.2} 0 0 Z" fill="${grad}" stroke="#9a5a68" stroke-opacity=".45" stroke-width=".55"/><path d="M0 ${-r*.18} L0 ${-r*.7}" stroke="#fff" stroke-opacity=".4" stroke-width=".5"/></g>`;
    for (let i = 0; i < 8; i++) { const a = i * 45 * Math.PI / 180, l = r * .5; st += `<path d="M0 0 L${(Math.cos(a) * l).toFixed(1)} ${(Math.sin(a) * l).toFixed(1)}" stroke="#c9a24a" stroke-width=".5"/><circle cx="${(Math.cos(a) * l).toFixed(1)}" cy="${(Math.sin(a) * l).toFixed(1)}" r="${(r * .06 + .4).toFixed(1)}" fill="#e9b94a"/>`; }
    return `<g transform="translate(${x} ${y}) rotate(${rot})" filter="url(#fb-organic)"><g filter="url(#fb-drop)">${s}<circle r="${r * .16}" fill="#d6a640"/>${st}</g></g>`;
  };
  const bud = (x, y, ang, grad = 'url(#fb-blush)') => `<g transform="translate(${x} ${y}) rotate(${ang})" filter="url(#fb-drop)"><path d="M0 0 L0 -7" stroke="${STEM}" stroke-width="1.3" stroke-linecap="round"/>
      <path d="M0 -6 C4.5 -8 4.5 -15 0 -18 C-4.5 -15 -4.5 -8 0 -6 Z" fill="${grad}" stroke="#9a5a68" stroke-opacity=".5" stroke-width=".6"/>
      <path d="M0 -6 C3 -8 3.4 -11 2 -13 M0 -6 C-3 -8 -3.4 -11 -2 -13 M0 -6 C0 -9 0 -11 0 -13" stroke="#fff" stroke-opacity=".35" stroke-width=".5" fill="none"/>
      <path d="M0 -5 C3.4 -6 4.6 -9 3.4 -11.5 M0 -5 C-3.4 -6 -4.6 -9 -3.4 -11.5" stroke="${LEAF_D}" stroke-width="1" fill="#6c8d47" stroke-linecap="round"/></g>`;
  const berries = (x, y, r, seed) => {
    const R = rng(seed); let s = `<path d="M${x} ${y} Q${x + r * 2} ${y - r * 2} ${x + r * 4} ${y - r * 3}" fill="none" stroke="${STEM}" stroke-width="1"/>`;
    for (let i = 0; i < 5; i++) { const bx = x + (R() - .3) * r * 5, by = y + (R() - .6) * r * 4, br = r * (.8 + R() * .5); s += `<circle cx="${bx.toFixed(1)}" cy="${by.toFixed(1)}" r="${br.toFixed(1)}" fill="url(#fb-berry)" stroke="#5e1c20" stroke-opacity=".5" stroke-width=".5"/><ellipse cx="${(bx - br * .3).toFixed(1)}" cy="${(by - br * .35).toFixed(1)}" rx="${(br * .28).toFixed(1)}" ry="${(br * .18).toFixed(1)}" fill="#fff" opacity=".6" transform="rotate(-30 ${bx.toFixed(1)} ${by.toFixed(1)})"/>`; }
    return `<g filter="url(#fb-drop)">${s}</g>`;
  };
  // curling tendril: logarithmic spiral from (x, y) heading at ang
  const tendril = (x, y, ang, size, dir = 1) => {
    let d = `M${x} ${y}`; const a0 = ang * Math.PI / 180;
    for (let i = 1; i <= 18; i++) { const t = i / 18, th = t * 2.2 * Math.PI * dir, rr = size * (1 - t * .85) * t * 1.6; const px = x + Math.cos(a0) * size * t * 1.2 + Math.cos(a0 + th) * rr - Math.cos(a0) * rr, py = y + Math.sin(a0) * size * t * 1.2 + Math.sin(a0 + th) * rr - Math.sin(a0) * rr; d += ` L${px.toFixed(1)} ${py.toFixed(1)}`; }
    return `<path d="${d}" fill="none" stroke="${STEM}" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/>`;
  };
  function vine(curve, n, Lmax, Lmin, seed) {
    const [p0, p1, p2, p3] = curve, R = rng(seed * 977 + 13);
    const d = `M${p0} C${p1} ${p2} ${p3}`;
    let leaves = '';
    for (let i = 0; i < n; i++) {
      const t = 0.07 + i * (0.9 / n) + R() * .02;
      const [x, y, a] = cub(p0, p1, p2, p3, t);
      const side = i % 2 ? 1 : -1, L = (Lmax - (Lmax - Lmin) * (i / n)) * (.9 + R() * .2);
      leaves += `<path d="M${x.toFixed(1)} ${y.toFixed(1)} L${(x + Math.cos((a + side * 50) * Math.PI / 180) * 3).toFixed(1)} ${(y + Math.sin((a + side * 50) * Math.PI / 180) * 3).toFixed(1)}" stroke="${STEM}" stroke-width="1"/>` + leaf(x, y, a + side * (48 + R() * 20), L, (i + seed) % 3);
    }
    return `<g filter="url(#fb-drop)"><path d="${d}" fill="none" stroke="#3e4d26" stroke-width="3" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${STEM}" stroke-width="2.1" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${STEM_HI}" stroke-width=".7" stroke-linecap="round" stroke-opacity=".7" transform="translate(-.5 -.5)"/>${leaves}</g>`;
  }
  // corner branch: origin = frame corner (top-left orientation), mirrored with CSS for the others
  const branch = `<svg viewBox="0 0 230 230" aria-hidden="true">
      ${vine([[16, 22], [70, 6], [130, 4], [222, 26]], 12, 22, 11, 1)}
      ${vine([[22, 16], [6, 70], [4, 130], [26, 214]], 10, 21, 11, 2)}
      ${vine([[40, 30], [70, 40], [92, 54], [118, 82]], 5, 16, 9, 3)}
      ${tendril(150, 11, 8, 14)}${tendril(11, 150, 98, 14, -1)}${tendril(100, 62, 40, 11)}
      ${berries(64, 66, 3.4, 5)}
      ${bud(222, 26, 72)}${bud(26, 214, 168, 'url(#fb-lav)')}${bud(118, 82, 138)}
      ${blossom(104, 14, 10, 'url(#fb-blush)', 10)}${daisy(168, 14, 11, 8)}${blossom(14, 108, 10, 'url(#fb-lav)', 20)}${daisy(14, 170, 11, -10)}
      ${blossom(88, 46, 8, 'url(#fb-lav)', 30)}${rose(42, 40, 23, -8)}${daisy(70, 90, 8, 25)}
    </svg>`;
  const smallBranch = `<svg viewBox="0 0 160 160" aria-hidden="true">
      ${vine([[16, 20], [56, 8], [100, 8], [150, 22]], 8, 16, 9, 2)}
      ${vine([[20, 16], [8, 56], [8, 100], [22, 150]], 8, 16, 9, 1)}
      ${tendril(110, 9, 6, 11)}${berries(46, 44, 2.8, 8)}
      ${rose(30, 30, 15, 12)}${blossom(76, 12, 8, 'url(#fb-lav)', 5)}${daisy(12, 80, 8, 0)}${bud(150, 22, 72)}${bud(22, 150, 168)}
    </svg>`;
  const tuft = `<svg viewBox="-20 -20 40 40" aria-hidden="true"><g filter="url(#fb-drop)">
      ${leaf(0, 0, -135, 17, 0)}${leaf(0, 0, -100, 13, 2)}${leaf(0, 0, -170, 13, 1)}</g>
      <circle cx="0" cy="0" r="3" fill="url(#fb-berry)" stroke="#5e1c20" stroke-opacity=".5" stroke-width=".5"/><ellipse cx="-.8" cy="-1" rx=".9" ry=".6" fill="#fff" opacity=".6"/></svg>`;
  const topOrn = `<svg viewBox="0 0 160 30" aria-hidden="true">
      <rect x="18" y="8" width="124" height="14" fill="#f5ecd9"/>
      <g fill="none" stroke="${STEM}" stroke-width="1.3" stroke-linecap="round">
        <path d="M68 15 C58 6 46 6 42 12 C39 17 45 21 49 17 M42 12 C34 18 26 18 20 15"/>
        <path d="M92 15 C102 6 114 6 118 12 C121 17 115 21 111 17 M118 12 C126 18 134 18 140 15"/></g>
      ${leaf(30, 15, -100, 8, 2)}${leaf(130, 15, -80, 8, 2)}${leaf(54, 10, -60, 7, 0)}${leaf(106, 10, -120, 7, 0)}
      ${blossom(80, 15, 9, 'url(#fb-blush)')}</svg>`;
  const botOrn = `<svg viewBox="0 0 160 34" aria-hidden="true">
      <rect x="24" y="9" width="112" height="16" fill="#f5ecd9"/>
      <path d="M30 17 C55 10 105 10 130 17" fill="none" stroke="${STEM}" stroke-width="1.6" stroke-linecap="round"/>
      ${leaf(50, 14, -150, 12, 0)}${leaf(62, 13, -30, 11, 2)}${leaf(98, 13, -150, 11, 2)}${leaf(110, 14, -30, 12, 0)}
      ${leaf(80, 12, -90, 12, 1)}${daisy(80, 17, 8)}${berries(34, 18, 2.2, 3)}${berries(126, 18, 2.2, 4)}</svg>`;
  const frameArt = `${artDefs}<div class="frame" aria-hidden="true"></div><div class="frame inner" aria-hidden="true"></div>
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
