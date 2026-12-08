// Storybook illustrations: small watercolour-style scenes built from SVG pieces.
// scene({ t: time, p: place, props: [[name,x,y,scale]], c: [[character,x,y,scale,flip]] }, id)
(function () {
  const L = '#4a3424';                       // soft brown outline, like the shelf
  const ol = (w = 1.3) => `stroke="${L}" stroke-opacity=".7" stroke-width="${(w * .85).toFixed(2)}" stroke-linejoin="round" stroke-linecap="round"`;
  const at = (x, y, s = 1, flip = false, inner = '') =>
    `<g transform="translate(${x} ${y}) scale(${flip ? -s : s} ${s})">${inner}</g>`;

  // ---------------- characters (feet at 0,0, facing right) ----------------
  const CH = {
    bunny: () => `
      <circle cx="-14" cy="-13" r="4.5" fill="#fbf7f0" ${ol(1)}/>
      <ellipse cx="0" cy="-15" rx="15" ry="14.5" fill="#f5efe4" ${ol()}/>
      <ellipse cx="-5" cy="-2.5" rx="9" ry="3.6" fill="#f5efe4" ${ol()}/>
      <path d="M3 -43 Q-3 -66 4 -68 Q10 -64 8.5 -44 Z" fill="#f5efe4" ${ol()}/>
      <path d="M4.5 -47 Q2 -61 4.5 -63 Q7 -60 6.5 -47 Z" fill="#e9b7b4"/>
      <path d="M10 -45 Q12 -66 19 -66 Q21 -59 14.5 -43 Z" fill="#f5efe4" ${ol()}/>
      <path d="M12.5 -48 Q14 -61 17.5 -62 Q18 -57 14.5 -47 Z" fill="#e9b7b4"/>
      <circle cx="8" cy="-35" r="11.5" fill="#f5efe4" ${ol()}/>
      <circle cx="12.5" cy="-37" r="1.7" fill="#3a2a20"/><circle cx="12.9" cy="-37.6" r=".5" fill="#fff"/>
      <path d="M18.5 -33.5 l1.6 1 l-1.8 .9 Z" fill="#d98f96"/>
      <circle cx="14" cy="-31" r="2.6" fill="#f0b9b6" opacity=".55"/>
      <ellipse cx="9" cy="-4" rx="4" ry="2.8" fill="#f5efe4" ${ol(1)}/>`,
    fox: () => `
      <path d="M-11 -10 C-33 -10 -38 -32 -24 -37 C-20 -25 -12 -21 -4 -19 Z" fill="#d9783e" ${ol()}/>
      <path d="M-27 -33 C-30 -35 -25 -38 -24 -37 C-23 -33 -26 -31 -27 -33 Z" fill="#f6efe3"/>
      <ellipse cx="0" cy="-15" rx="14" ry="13.5" fill="#d9783e" ${ol()}/>
      <ellipse cx="6" cy="-17" rx="6" ry="9" fill="#f6efe3"/>
      <path d="M-6 -4 L-6 0 L-2 0 L-2 -4 M5 -4 L5 0 L9 0 L9 -4" fill="#4a3426" ${ol(1)}/>
      <path d="M1 -40 L2.5 -55 L11 -43 Z M9 -43 L17 -54 L18 -40 Z" fill="#d9783e" ${ol()}/>
      <path d="M3.5 -43 L4 -51 L8.5 -44 Z M11.5 -43 L15.5 -50 L16 -42 Z" fill="#5b3a26"/>
      <circle cx="9" cy="-34" r="10.5" fill="#d9783e" ${ol()}/>
      <path d="M12 -34 L27 -30.5 L14 -26 Q10 -27 12 -34 Z" fill="#f6efe3" ${ol(1)}/>
      <circle cx="27" cy="-30.6" r="1.8" fill="#2f2018"/>
      <circle cx="13.5" cy="-36" r="1.6" fill="#2f2018"/><circle cx="13.9" cy="-36.5" r=".5" fill="#fff"/>`,
    owl: () => `
      <path d="M-4 0 l-2 3 M-4 0 l0 3 M4 0 l2 3 M4 0 l0 3" stroke="#d99b4a" stroke-width="1.4"/>
      <ellipse cx="0" cy="-19" rx="14" ry="19" fill="#9c7a55" ${ol()}/>
      <path d="M-13 -24 Q-19 -12 -11 -3 Q-9 -14 -13 -24 Z M13 -24 Q19 -12 11 -3 Q9 -14 13 -24 Z" fill="#7b5d40" ${ol(1)}/>
      <ellipse cx="0" cy="-14" rx="8.5" ry="11" fill="#e8d8ba"/>
      <path d="M-4 -16 l2 2 l2 -2 l2 2 l2 -2 M-4 -10 l2 2 l2 -2 l2 2 l2 -2" fill="none" stroke="#b39874" stroke-width="1"/>
      <path d="M-11 -34 L-13 -43 L-5 -37 Z M11 -34 L13 -43 L5 -37 Z" fill="#9c7a55" ${ol()}/>
      <circle cx="-5" cy="-29" r="6" fill="#f6efdc" ${ol(1)}/><circle cx="5" cy="-29" r="6" fill="#f6efdc" ${ol(1)}/>
      <circle cx="-4" cy="-29" r="3" fill="#3a2a20"/><circle cx="6" cy="-29" r="3" fill="#3a2a20"/>
      <circle cx="-3.2" cy="-30" r=".9" fill="#fff"/><circle cx="6.8" cy="-30" r=".9" fill="#fff"/>
      <path d="M0 -25 L-2 -21.5 L2 -21.5 Z" fill="#d99b4a"/>`,
    hedgehog: () => {
      let spikes = '';
      for (let i = 0; i <= 14; i++) {
        const t = Math.PI + (i / 14) * Math.PI * 0.95;
        const x1 = -3 + 18 * Math.cos(t), y1 = -10 + 14 * Math.sin(t);
        const x2 = -3 + 25 * Math.cos(t + 0.08), y2 = -10 + 20 * Math.sin(t + 0.08);
        spikes += `L${x2.toFixed(1)} ${y2.toFixed(1)} L${x1.toFixed(1)} ${y1.toFixed(1)} `;
      }
      return `
      <path d="M-21 -6 ${spikes} L12 -16 Q4 -2 -21 -6 Z" fill="#7d5c3e" ${ol()}/>
      <ellipse cx="-3" cy="-7" rx="17" ry="8" fill="#8a6a4a"/>
      <path d="M6 -20 Q20 -20 25 -10 Q20 -3 8 -3 Q2 -10 6 -20 Z" fill="#e8d3b2" ${ol()}/>
      <circle cx="25.5" cy="-10" r="2" fill="#2f2018"/>
      <circle cx="14" cy="-13" r="1.6" fill="#2f2018"/><circle cx="14.4" cy="-13.5" r=".5" fill="#fff"/>
      <circle cx="16" cy="-8" r="2.4" fill="#e9a99a" opacity=".55"/>
      <ellipse cx="-8" cy="-1" rx="4" ry="2" fill="#5b4632"/><ellipse cx="6" cy="-1" rx="4" ry="2" fill="#5b4632"/>`;
    },
    mouse: () => `
      <path d="M-11 -6 C-26 -4 -28 -18 -19 -19" fill="none" stroke="#c9a0a0" stroke-width="1.8" stroke-linecap="round"/>
      <ellipse cx="0" cy="-11" rx="12" ry="10.5" fill="#b9b1a8" ${ol()}/>
      <circle cx="5" cy="-30" r="6.5" fill="#b9b1a8" ${ol()}/><circle cx="5" cy="-30" r="3.8" fill="#e9b7b4"/>
      <circle cx="14" cy="-30" r="6" fill="#b9b1a8" ${ol()}/><circle cx="14" cy="-30" r="3.4" fill="#e9b7b4"/>
      <path d="M2 -24 Q6 -31 13 -26 L20 -20 Q12 -15 5 -16 Q0 -19 2 -24 Z" fill="#b9b1a8" ${ol()}/>
      <circle cx="20.5" cy="-20" r="1.6" fill="#d98f96"/>
      <circle cx="11" cy="-22" r="1.5" fill="#2f2018"/><circle cx="11.4" cy="-22.5" r=".45" fill="#fff"/>
      <ellipse cx="-4" cy="-1.5" rx="4" ry="2" fill="#b9b1a8" ${ol(1)}/><ellipse cx="6" cy="-1.5" rx="3.5" ry="2" fill="#b9b1a8" ${ol(1)}/>`,
    kitten: () => `
      <path d="M-13 -3 C-34 -2 -38 -26 -26 -31 C-19 -34 -17 -25 -23 -23" fill="none" stroke="#1f1a20" stroke-width="7" stroke-linecap="round"/>
      <path d="M-13 -3 C-34 -2 -38 -26 -26 -31 C-19 -34 -17 -25 -23 -23" fill="none" stroke="#4a3f4c" stroke-width="1.6" stroke-linecap="round" opacity=".5" transform="translate(-1.5 -1)"/>
      <path d="M-17 0 C-22 -8 -21 -26 -9 -32 C-1 -36 14 -35 19 -26 C24 -16 22 -6 17 0 Z" fill="#2a2328" ${ol(1)}/>
      <path d="M-16 -4 C-18 -14 -15 -24 -8 -29" fill="none" stroke="#d9935a" stroke-opacity=".45" stroke-width="1.6" stroke-linecap="round"/>
      <path d="M-14 -6 C-6 -2 8 -2 14 -6 C16 -13 14 -21 8 -25 C-1 -22 -10 -16 -14 -6 Z" fill="#332b36" opacity=".55"/>
      <ellipse cx="-9" cy="-4" rx="8" ry="5.5" fill="#2a2328" ${ol(1)}/>
      <path d="M3 -22 C2 -12 3 -6 5 -1 L14 -1 C16 -5 15 -12 12 -22 Z" fill="#2a2328" ${ol(1)}/>
      <ellipse cx="9" cy="-2" rx="6.6" ry="3.2" fill="#2a2328" ${ol(1)}/>
      <path d="M6 -3 l0 2.4 M9 -3.4 l0 2.8 M12 -3 l0 2.4" stroke="#5a505e" stroke-width=".5"/>
      <path d="M-11 -40 L-13 -56 L-1 -48 Z" fill="#2a2328" ${ol(1)}/>
      <path d="M-10 -43 L-11.2 -52 L-4 -47 Z" fill="#c98a96"/>
      <path d="M13 -48 L24 -56 L24 -40 Z" fill="#2a2328" ${ol(1)}/>
      <path d="M16 -46 L22 -52 L22 -43 Z" fill="#c98a96"/>
      <path d="M5 -50 C20 -50 25 -43 24 -35 C26 -33 25 -30 22 -30 C19 -24 12 -22 5 -22 C-2 -22 -9 -24 -12 -30 C-15 -30 -16 -33 -13 -35 C-14 -43 -9 -50 5 -50 Z" fill="#2a2328" ${ol(1)}/>
      <path d="M-12 -37 C-13 -43 -9 -48 -3 -49" fill="none" stroke="#d9935a" stroke-opacity=".45" stroke-width="1.5" stroke-linecap="round"/>
      <path d="M-4 -49 Q5 -52 14 -49" fill="none" stroke="#5a505e" stroke-width="1.4" stroke-linecap="round" opacity=".7"/>
      <ellipse cx="-2.2" cy="-38.5" rx="5.3" ry="6" fill="#e8c25a" stroke="#120d10" stroke-width=".9"/>
      <ellipse cx="12.2" cy="-38.5" rx="5.3" ry="6" fill="#e8c25a" stroke="#120d10" stroke-width=".9"/>
      <ellipse cx="-1.7" cy="-38.5" rx="1.9" ry="4.6" fill="#120d10"/><ellipse cx="12.7" cy="-38.5" rx="1.9" ry="4.6" fill="#120d10"/>
      <circle cx="-3.4" cy="-40.6" r="1.3" fill="#fff"/><circle cx="11" cy="-40.6" r="1.3" fill="#fff"/>
      <path d="M4 -33.5 l3 0 l-1.5 2 Z" fill="#d98f96" stroke="#1a1218" stroke-width=".4"/>
      <path d="M5.5 -31.5 L5.5 -30 M5.5 -30 Q3 -28.5 1.5 -29.5 M5.5 -30 Q8 -28.5 9.5 -29.5" fill="none" stroke="#1a1218" stroke-width=".7" stroke-linecap="round"/>
      <path d="M-5 -33 l-12 -2 M-5 -31.5 l-12 2 M15 -33 l12 -2 M15 -31.5 l12 2" stroke="#d8d0c4" stroke-width=".6"/>
      <ellipse cx="-8" cy="-31" rx="3" ry="1.8" fill="#c98a96" opacity=".25"/><ellipse cx="18" cy="-31" rx="3" ry="1.8" fill="#c98a96" opacity=".25"/>`,
    frog: () => `
      <ellipse cx="-11" cy="-4" rx="8" ry="4.5" fill="#6f9450" ${ol()}/>
      <ellipse cx="0" cy="-12" rx="15" ry="12" fill="#7fa35a" ${ol()}/>
      <ellipse cx="2" cy="-8" rx="9" ry="6.5" fill="#d8e2a8"/>
      <circle cx="-5" cy="-23" r="5.5" fill="#7fa35a" ${ol()}/><circle cx="8" cy="-23" r="5.5" fill="#7fa35a" ${ol()}/>
      <circle cx="-5" cy="-23.5" r="3.4" fill="#fbf6e6"/><circle cx="8" cy="-23.5" r="3.4" fill="#fbf6e6"/>
      <circle cx="-4.4" cy="-23.5" r="1.8" fill="#2f2018"/><circle cx="8.6" cy="-23.5" r="1.8" fill="#2f2018"/>
      <path d="M-3 -14 Q2 -10 9 -14" fill="none" stroke="#3f5a2e" stroke-width="1.3" stroke-linecap="round"/>
      <circle cx="-7" cy="-15" r="2.2" fill="#e9a99a" opacity=".5"/><circle cx="11" cy="-15" r="2.2" fill="#e9a99a" opacity=".5"/>
      <ellipse cx="6" cy="-1.5" rx="5" ry="2" fill="#6f9450" ${ol(1)}/>`,
    bear: () => `
      <ellipse cx="0" cy="-17" rx="17" ry="17.5" fill="#8a6142" ${ol()}/>
      <ellipse cx="3" cy="-14" rx="10" ry="11" fill="#c9a27a"/>
      <ellipse cx="-8" cy="-2.5" rx="7" ry="3.5" fill="#8a6142" ${ol(1)}/><ellipse cx="9" cy="-2.5" rx="7" ry="3.5" fill="#8a6142" ${ol(1)}/>
      <circle cx="-4" cy="-50" r="5" fill="#8a6142" ${ol()}/><circle cx="14" cy="-50" r="5" fill="#8a6142" ${ol()}/>
      <circle cx="-4" cy="-50" r="2.4" fill="#c9a27a"/><circle cx="14" cy="-50" r="2.4" fill="#c9a27a"/>
      <circle cx="5" cy="-40" r="12.5" fill="#8a6142" ${ol()}/>
      <ellipse cx="8" cy="-36" rx="6.5" ry="5" fill="#e2c9a4"/>
      <ellipse cx="10" cy="-38" rx="2.4" ry="1.7" fill="#2f2018"/>
      <path d="M10 -36.5 L10 -34 Q8 -32.5 6.5 -34" fill="none" stroke="#2f2018" stroke-width="1"/>
      <circle cx="2" cy="-43" r="1.6" fill="#2f2018"/><circle cx="11" cy="-43.5" r="1.6" fill="#2f2018"/>
      <circle cx="0" cy="-37" r="2.6" fill="#e9a99a" opacity=".45"/>`,
    bird: () => `
      <path d="M-2 0 L-2 -4 M3 0 L3 -4" stroke="#d99b4a" stroke-width="1.2"/>
      <path d="M-8 -11 L-19 -15 L-17 -8 Z" fill="#7d5c40" ${ol(1)}/>
      <ellipse cx="0" cy="-10" rx="10" ry="7.5" fill="#a07b55" ${ol()}/>
      <ellipse cx="3" cy="-7.5" rx="6" ry="4.5" fill="#ead9b8"/>
      <path d="M-6 -12 Q0 -16 5 -11 Q0 -7 -6 -12 Z" fill="#7d5c40"/>
      <circle cx="7" cy="-16" r="6" fill="#a07b55" ${ol()}/>
      <path d="M12.5 -17 L18 -15.5 L12.5 -14 Z" fill="#d99b4a"/>
      <circle cx="9" cy="-17" r="1.3" fill="#2f2018"/><circle cx="9.3" cy="-17.4" r=".4" fill="#fff"/>`,
    turtle: () => `
      <ellipse cx="-10" cy="-2.5" rx="4.5" ry="3" fill="#b8c48a" ${ol(1)}/><ellipse cx="9" cy="-2.5" rx="4.5" ry="3" fill="#b8c48a" ${ol(1)}/>
      <path d="M14 -9 Q24 -16 26 -8 Q25 -3 16 -4 Z" fill="#b8c48a" ${ol()}/>
      <circle cx="22" cy="-10" r="1.4" fill="#2f2018"/>
      <path d="M-17 -5 Q-17 -26 0 -26 Q17 -26 17 -5 Z" fill="#7d9a5a" ${ol()}/>
      <path d="M-6 -5 L-6 -15 L0 -20 L6 -15 L6 -5 M-6 -15 L-14 -11 M6 -15 L14 -11 M0 -20 L0 -25.5" fill="none" stroke="#56743c" stroke-width="1.2"/>
      <path d="M-18 -5 L18 -5" stroke="${L}" stroke-width="1.6" stroke-linecap="round"/>`,
  };

  // ---------------- props ----------------
  const star5 = (r, inner = .45) => {
    let p = []; for (let i = 0; i < 10; i++) { const rr = i % 2 ? r * inner : r, t = -Math.PI / 2 + i * Math.PI / 5; p.push(`${(rr * Math.cos(t)).toFixed(1)},${(rr * Math.sin(t)).toFixed(1)}`); }
    return p.join(' ');
  };
  const PR = {
    moon: () => `<circle r="34" fill="url(#moonglow)"/><path d="M5 -14 A14 14 0 1 0 5 14 A17 17 0 0 1 5 -14 Z" fill="#f6e7b0" ${ol(1)}/>`,
    star: () => `<circle r="12" fill="url(#moonglow)"/><polygon points="${star5(6)}" fill="#f2d27a" ${ol(.8)}/>`,
    sun: () => `<circle r="30" fill="#ffe7a8" opacity=".35"/><circle r="15" fill="#f6d27a" ${ol(1)}/>`,
    tree: () => {
      let t = `<path d="M-5 0 Q-3 -16 -4 -30 L-12 -42 M-3 -24 L8 -40 M-4 0 L4 0 Q2 -16 3 -30" fill="none" stroke="#6a4930" stroke-width="2.4" stroke-linecap="round"/>
        <path d="M-5 0 Q-3 -16 -4 -32 L3 -32 Q2 -16 4 0 Z" fill="#7a5638" ${ol(1)}/>`;
      const clumps = [[-16, -40, 12, '#6f8c4e'], [14, -40, 13, '#6a874a'], [0, -48, 16, '#7d9a5a'], [-10, -58, 12, '#86a462'], [10, -60, 12, '#7d9a5a'], [0, -68, 11, '#93ad6c'], [-20, -50, 9, '#7d9a5a'], [21, -52, 9, '#86a462'], [-4, -36, 10, '#6a874a']];
      clumps.forEach(([x, y, r, c]) => { t += `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${L}" stroke-opacity=".35" stroke-width=".8"/>`; });
      [[-8, -62], [6, -66], [-14, -48], [12, -50], [2, -54]].forEach(([x, y]) => { t += `<circle cx="${x}" cy="${y}" r="3.4" fill="#b8c98e" opacity=".55"/>`; });
      return t;
    },
    pine: () => `<rect x="-2.5" y="-10" width="5" height="10" fill="#6a4930"/><path d="M-16 -10 L0 -34 L16 -10 Z M-13 -24 L0 -46 L13 -24 Z M-9 -38 L0 -56 L9 -38 Z" fill="#4e6b3a" ${ol(1)}/>`,
    flowers: () => [[-8, 0, '#e9a3a0'], [0, -3, '#f2d27a'], [8, 0, '#b9a3d8'], [-3, 3, '#f6efe3'], [5, 4, '#e9a3a0']]
      .map(([x, y, c]) => `<path d="M${x} ${y + 6} L${x} ${y + 12}" stroke="#6b8748" stroke-width="1.2"/><circle cx="${x}" cy="${y + 4}" r="3.2" fill="${c}" ${ol(.8)}/><circle cx="${x}" cy="${y + 4}" r="1" fill="#d99b4a"/>`).join(''),
    mushroom: () => `<path d="M-3 0 L-2.5 -10 L2.5 -10 L3 0 Z" fill="#f2e8d2" ${ol(1)}/><path d="M-11 -9 Q-11 -22 0 -22 Q11 -22 11 -9 Z" fill="#c95e4b" ${ol(1)}/><circle cx="-4" cy="-15" r="1.8" fill="#fff"/><circle cx="4" cy="-17" r="1.4" fill="#fff"/><circle cx="6" cy="-12" r="1.2" fill="#fff"/>`,
    lantern: () => `<circle cx="0" cy="-12" r="22" fill="#ffd98a" opacity=".35"/><path d="M-6 -26 L6 -26 L4 -30 L-4 -30 Z" fill="#3c4a5e" ${ol(1)}/><rect x="-6" y="-26" width="12" height="20" fill="#fbe2a0" ${ol(1)}/><path d="M0 -21 Q3 -16 0 -11 Q-3 -16 0 -21 Z" fill="#f29a3e"/><rect x="-7" y="-6" width="14" height="4" fill="#3c4a5e" ${ol(1)}/><path d="M0 -30 L0 -36" stroke="${L}" stroke-width="1.2"/>`,
    acorn: () => `<path d="M-7 -12 Q0 -20 7 -12 Z" fill="#8a6142" ${ol(1)}/><path d="M-6 -12 Q-6 -2 0 0 Q6 -2 6 -12 Z" fill="#d6a25a" ${ol(1)}/><path d="M0 -17 L1.5 -21" stroke="${L}" stroke-width="1.4"/>`,
    crystal: () => `<circle cx="0" cy="-16" r="24" fill="#d9c9ef" opacity=".3"/>` + [[-9, 24, '#b9a3e8', -12], [0, 34, '#d9c9ef', 0], [9, 22, '#9a7fc0', 14]].map(([x, h, c, r]) =>
      `<g transform="rotate(${r} ${x} 0)"><path d="M${x - 5} 0 L${x - 5} ${-h + 7} L${x} ${-h} L${x + 5} ${-h + 7} L${x + 5} 0 Z" fill="${c}" ${ol(1)}/><path d="M${x - 2} -3 L${x - 2} ${-h + 9}" stroke="#fff" stroke-width="1.2" opacity=".7"/></g>`).join(''),
    cauldron: () => `<circle cx="-4" cy="-30" r="4" fill="#b8e0a0" opacity=".8"/><circle cx="5" cy="-36" r="3" fill="#b8e0a0" opacity=".7"/><circle cx="0" cy="-43" r="2.2" fill="#b8e0a0" opacity=".6"/>
      <ellipse cx="0" cy="-20" rx="17" ry="4" fill="#8fd07a" ${ol(1)}/><path d="M-17 -20 Q-18 0 0 0 Q18 0 17 -20 Z" fill="#3a3238" ${ol()}/><path d="M-12 -12 Q-10 -5 -4 -4" fill="none" stroke="#6a5f68" stroke-width="1.6"/>`,
    bee: () => `<ellipse cx="-3" cy="-6" rx="4" ry="2.6" transform="rotate(-30 -3 -6)" fill="#fff" opacity=".85" ${ol(.7)}/><ellipse cx="3" cy="-6" rx="4" ry="2.6" transform="rotate(30 3 -6)" fill="#fff" opacity=".85" ${ol(.7)}/>
      <ellipse cx="0" cy="0" rx="6" ry="4.5" fill="#f2c94c" ${ol(.9)}/><path d="M-1.5 -4.2 L-1.5 4.2 M2 -4 L2 4" stroke="#3a2a20" stroke-width="1.5"/><circle cx="5" cy="-1" r=".9" fill="#2f2018"/>`,
    umbrella: () => `<path d="M0 0 L0 -30 M0 0 Q0 4 -4 4" fill="none" stroke="${L}" stroke-width="1.6" stroke-linecap="round"/><path d="M-22 -28 Q0 -52 22 -28 Q16 -31 11 -28 Q5 -31 0 -28 Q-5 -31 -11 -28 Q-16 -31 -22 -28 Z" fill="#c95e4b" ${ol(1)}/>`,
    puddle: () => `<ellipse rx="30" ry="6" fill="#9cc3c6" ${ol(1)}/><ellipse cx="-8" cy="-1.5" rx="10" ry="1.5" fill="#fff" opacity=".6"/>`,
    door: () => `<path d="M-36 0 Q-38 -46 0 -48 Q38 -46 36 0 Z" fill="#7d9a5a" ${ol()}/><path d="M-14 0 L-14 -20 Q-14 -34 0 -34 Q14 -34 14 -20 L14 0 Z" fill="#9c6a3e" ${ol()}/>
      <path d="M-7 0 L-7 -28 M0 0 L0 -34 M7 0 L7 -28" stroke="#7a5030" stroke-width="1"/><circle cx="8" cy="-14" r="1.6" fill="#e2c37e"/><circle cx="0" cy="-22" r="6" fill="#ffd98a" opacity=".6"/>`,
    key: () => `<circle cx="0" cy="-10" r="10" fill="#fff4c8" opacity=".35"/><circle cx="-7" cy="-10" r="4.5" fill="none" stroke="#c9a24a" stroke-width="2.4"/><path d="M-2.5 -10 L10 -10 M6 -10 L6 -6 M9 -10 L9 -7" stroke="#c9a24a" stroke-width="2.4" stroke-linecap="round"/>`,
    pumpkin: () => `<path d="M0 -20 Q2 -26 6 -27" fill="none" stroke="#5b7a3a" stroke-width="2.4" stroke-linecap="round"/><ellipse cx="-7" cy="-10" rx="9" ry="10" fill="#e08a3c" ${ol(1)}/><ellipse cx="7" cy="-10" rx="9" ry="10" fill="#e08a3c" ${ol(1)}/><ellipse cx="0" cy="-10" rx="8" ry="10.5" fill="#ec9a4a" ${ol(1)}/>`,
    boat: () => `<path d="M-30 -8 L30 -8 L22 4 L-22 4 Z" fill="#a8744a" ${ol()}/><path d="M0 -8 L0 -52" stroke="${L}" stroke-width="1.8"/><path d="M2 -50 L26 -14 L2 -14 Z" fill="#f4ead2" ${ol(1)}/><path d="M-2 -46 L-20 -14 L-2 -14 Z" fill="#e8d4b0" ${ol(1)}/>`,
    whale: () => `<path d="M-46 -6 Q-40 -34 0 -32 Q34 -30 38 -10 Q40 4 10 6 Q-30 8 -46 -6 Z" fill="#6f8fb0" ${ol()}/><path d="M38 -12 L52 -26 L50 -6 L58 4 L40 -2 Z" fill="#6f8fb0" ${ol()}/>
      <path d="M-40 -4 Q-10 4 30 -2" fill="none" stroke="#c9d8e4" stroke-width="5" stroke-linecap="round" opacity=".7"/><circle cx="-30" cy="-16" r="2" fill="#2f2018"/><path d="M-20 -34 Q-24 -46 -30 -48 M-20 -34 Q-16 -46 -10 -48" fill="none" stroke="#bfe0ea" stroke-width="2" stroke-linecap="round"/>`,
    letter: () => `<g transform="rotate(-12)"><rect x="-12" y="-9" width="24" height="16" fill="#f4ead2" ${ol(1)}/><path d="M-12 -9 L0 1 L12 -9" fill="none" ${ol(1)}/><circle cx="0" cy="2" r="2.4" fill="#c95e4b"/></g>`,
    sunflower: () => `<path d="M0 0 L0 -50" stroke="#5b7a3a" stroke-width="2.6"/><path d="M0 -24 Q-14 -28 -16 -18 Q-6 -16 0 -24 Z M0 -32 Q14 -36 16 -26 Q6 -24 0 -32 Z" fill="#6b8748" ${ol(1)}/>` +
      Array.from({ length: 14 }, (_, i) => `<ellipse cx="0" cy="-64" rx="3.6" ry="8" transform="rotate(${i * 360 / 14} 0 -56)" fill="#f2c94c" ${ol(.7)}/>`).join('') + `<circle cx="0" cy="-56" r="7" fill="#7a5030" ${ol(1)}/>`,
    telescope: () => `<path d="M-8 0 L0 -18 L8 0 M0 -18 L0 0" stroke="${L}" stroke-width="1.6" fill="none"/><g transform="rotate(-35 0 -20)"><rect x="-16" y="-25" width="34" height="9" rx="2" fill="#a8744a" ${ol(1)}/><rect x="16" y="-26" width="6" height="11" rx="1.5" fill="#c9a24a" ${ol(1)}/></g>`,
    rock: () => `<path d="M-14 0 Q-16 -10 -6 -13 Q4 -16 12 -9 Q16 -4 14 0 Z" fill="#a9a196" ${ol(1)}/>`,
    cloud: () => `<path d="M-24 0 Q-30 -10 -18 -13 Q-14 -24 0 -22 Q12 -28 18 -16 Q30 -15 26 0 Z" fill="#fbf8f0" opacity=".92" ${ol(.8)}/>`,
    raincloud: () => `<path d="M-24 0 Q-30 -10 -18 -13 Q-14 -24 0 -22 Q12 -28 18 -16 Q30 -15 26 0 Z" fill="#8e98a2" ${ol(.8)}/>`,
    rainbow: () => ['#e9a3a0', '#f2c98a', '#f2e29a', '#b8d49a', '#9cc3d6', '#b9a3d8'].map((c, i) => `<path d="M${-70 + i * 5} 0 A${70 - i * 5} ${60 - i * 5} 0 0 1 ${70 - i * 5} 0" fill="none" stroke="${c}" stroke-width="5" opacity=".75"/>`).join(''),
    basket: () => `<path d="M-14 -8 Q0 -26 14 -8" fill="none" stroke="#8a6142" stroke-width="2"/>${[-8, -3, 2, 7, -5, 4].map((x, i) => `<circle cx="${x}" cy="${-9 - (i > 3 ? 4 : 0)}" r="3.2" fill="#c95e4b" ${ol(.6)}/>`).join('')}<path d="M-14 -8 L14 -8 L11 0 L-11 0 Z" fill="#c9a06a" ${ol(1)}/>`,
    cottage: () => `<rect x="-24" y="-30" width="48" height="30" fill="#efe2c4" ${ol()}/><path d="M-30 -28 L0 -54 L30 -28 Z" fill="#a8574a" ${ol()}/><rect x="-6" y="-18" width="12" height="18" fill="#9c6a3e" ${ol(1)}/><rect x="10" y="-24" width="9" height="9" fill="#ffd98a" ${ol(1)}/><rect x="-19" y="-24" width="9" height="9" fill="#ffd98a" ${ol(1)}/>`,
    heart: () => `<path d="M0 0 C-14 -10 -12 -22 -6 -22 C-3 -22 0 -19 0 -16 C0 -19 3 -22 6 -22 C12 -22 14 -10 0 0 Z" fill="#e08a8a" ${ol(1)}/>`,
    sprout: () => `<path d="M0 0 L0 -12" stroke="#5b7a3a" stroke-width="2"/><path d="M0 -10 Q-10 -14 -11 -20 Q-3 -19 0 -10 Z M0 -12 Q10 -18 12 -24 Q3 -24 0 -12 Z" fill="#8fb36a" ${ol(1)}/>`,
    snowman: () => `<circle cx="0" cy="-12" r="12" fill="#fbfbf8" ${ol(1)}/><circle cx="0" cy="-32" r="8.5" fill="#fbfbf8" ${ol(1)}/><path d="M0 -32 L9 -30 L0 -29 Z" fill="#e08a3c"/><circle cx="-3" cy="-34" r="1.2" fill="#2f2018"/><circle cx="3" cy="-34" r="1.2" fill="#2f2018"/><path d="M-8 -25 Q0 -21 8 -25" stroke="#c95e4b" stroke-width="3" fill="none"/>`,
    leaves: () => [[-10, 0, '#d9783e', 20], [0, -3, '#e0a14a', -30], [10, 0, '#c95e4b', 50], [4, 2, '#b8783e', 0]].map(([x, y, c, r]) => `<path transform="rotate(${r} ${x} ${y})" d="M${x} ${y} Q${x + 5} ${y - 5} ${x} ${y - 11} Q${x - 5} ${y - 5} ${x} ${y} Z" fill="${c}" ${ol(.7)}/>`).join(''),
    fireflies: () => [[-14, -8], [6, -20], [16, -4], [-4, -28], [22, -26]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="#fff3a8" opacity=".35"/><circle cx="${x}" cy="${y}" r="1.6" fill="#fffbd6"/>`).join(''),
    seashell: () => `<path d="M0 0 L-10 -14 Q0 -22 10 -14 Z" fill="#f2d7c8" ${ol(1)}/><path d="M0 0 L-5 -17 M0 0 L0 -19 M0 0 L5 -17" stroke="${L}" stroke-width=".8"/>`,
    nest: () => `<ellipse cx="0" cy="-4" rx="16" ry="6" fill="#a8744a" ${ol(1)}/><path d="M-14 -6 Q0 0 14 -6 M-12 -3 Q0 3 12 -3" stroke="#7a5030" stroke-width="1" fill="none"/><ellipse cx="-4" cy="-8" rx="3.5" ry="4.5" fill="#cfe3ea" ${ol(.8)}/><ellipse cx="4" cy="-8" rx="3.5" ry="4.5" fill="#cfe3ea" ${ol(.8)}/>`,
    bed: () => `<rect x="-30" y="-14" width="60" height="12" rx="3" fill="#a8744a" ${ol(1)}/><rect x="-28" y="-20" width="56" height="8" rx="3" fill="#cfe0d8" ${ol(1)}/><rect x="-28" y="-24" width="14" height="7" rx="3" fill="#f4ead2" ${ol(1)}/><path d="M-30 -2 L-30 0 M30 -2 L30 0" stroke="${L}" stroke-width="2"/>`,
  };

  // ---------------- colour helpers ----------------
  const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const toHex = c => '#' + c.map(v => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join('');
  const mix = (h, t, k) => { const a = hex(h), b = hex(t); return toHex(a.map((v, i) => v + (b[i] - v) * k)); };
  const light = (h, k) => mix(h, '#fff6e6', k), dark = (h, k) => mix(h, '#1e140c', k);

  // ---------------- palettes per time of day (muted, vintage) ----------------
  const PAL = {
    day:    { sky: ['#b9cfd2', '#dfe3d2', '#efe6cf'], far: '#a7b7a4', trees: '#7d9470', mid: '#9cad78', front: '#859d5c', grass: '#62784a', cloud: '#fbf6ea' },
    dawn:   { sky: ['#d9c4b4', '#efd6bb', '#f4e6cc'], far: '#b9b39c', trees: '#8a9070', mid: '#a5aa76', front: '#8c9a5c', grass: '#66784a', cloud: '#fbeee0' },
    sunset: { sky: ['#c89a86', '#eab98e', '#f2dcb8'], far: '#b59c8a', trees: '#7c7a5e', mid: '#9c9a6a', front: '#808a52', grass: '#5d6a42', cloud: '#f6d6c0' },
    night:  { sky: ['#1f2a40', '#33415e', '#4b5872'], far: '#3a4658', trees: '#26323a', mid: '#334438', front: '#2a3a2e', grass: '#22301f', cloud: '#5a6680' },
    rain:   { sky: ['#7f8b90', '#a3aca8', '#c3c6bc'], far: '#8a9690', trees: '#66755f', mid: '#7a8b6c', front: '#677b56', grass: '#4f6140', cloud: '#7a8288' },
    snow:   { sky: ['#c4ced6', '#dfe5e8', '#f0f0ea'], far: '#c3cdd6', trees: '#6f7f86', mid: '#e3e9ec', front: '#f7f8f4', grass: '#c9d3da', cloud: '#f6f6f2' },
    cave:   { sky: ['#2c2632', '#3e3646', '#4c4352'] },
  };

  const blob = (cx, cy, r, fill, op = 1) => `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${r.toFixed(1)}" fill="${fill}" opacity="${op}"/>`;
  function cloud(x, y, w, col, op) {
    return `<g opacity="${op}" filter="url(#bl3_ID)">` + blob(x, y, w * .28, col) + blob(x + w * .25, y - w * .1, w * .32, col) + blob(x + w * .55, y, w * .26, col) + `<ellipse cx="${x + w * .28}" cy="${y + w * .1}" rx="${w * .52}" ry="${w * .14}" fill="${col}"/></g>`;
  }
  function treeLine(y, col, dense, seed, pinesOnly) {
    let g = '';
    const n = dense ? 22 : 13;
    for (let i = 0; i < n; i++) {
      const r0 = ((i * 37 + seed * 13) % 100) / 100;
      const x = i * (340 / n) - 10 + r0 * 12, h = (dense ? 16 : 11) + r0 * (dense ? 16 : 10);
      const c = r0 > .6 ? light(col, .1) : r0 < .3 ? dark(col, .14) : col;
      if (pinesOnly || (dense && i % 3 === 0)) {
        const H = h * 2.6;
        g += `<path d="M${x - h * .55} ${y} L${x} ${y - H} L${x + h * .55} ${y} Z" fill="${dark(c, .1)}"/>`;
      } else {
        g += `<ellipse cx="${x}" cy="${y - h * .7}" rx="${h * .9}" ry="${h}" fill="${c}"/>`
          + `<ellipse cx="${x - h * .55}" cy="${y - h * .35}" rx="${h * .6}" ry="${h * .65}" fill="${dark(c, .06)}"/>`
          + `<ellipse cx="${x + h * .5}" cy="${y - h * .45}" rx="${h * .65}" ry="${h * .7}" fill="${light(c, .05)}"/>`
          + `<ellipse cx="${x - h * .2}" cy="${y - h * 1.1}" rx="${h * .35}" ry="${h * .3}" fill="${light(c, .18)}" opacity=".6"/>`;
      }
    }
    return `<g filter="url(#bl1_ID)">${g}</g>`;
  }
  function grassBlades(y0, y1, col, n, seed) {
    let g = '';
    for (let i = 0; i < n; i++) {
      const x = (i * 37 + seed * 11) % 330, y = y0 + ((i * 13 + seed) % (y1 - y0)), h = 6 + (i * 7) % 9, c = i % 3 ? col : light(col, .25);
      g += `<path d="M${x} ${y} q${i % 2 ? 2 : -2} ${-h / 2} ${i % 2 ? 4 : -3} ${-h}" fill="none" stroke="${c}" stroke-width="1.1" stroke-linecap="round" opacity=".9"/>`;
    }
    return g;
  }
  function wildflowers(y0, y1, n, seed, night) {
    const cols = night ? ['#9aa6b8', '#b7a9c9', '#c9c2a8'] : ['#efe2c4', '#d99a8c', '#e2c37e', '#b7a3c9', '#f2d0c0'];
    let g = '';
    for (let i = 0; i < n; i++) {
      const x = (i * 53 + seed * 29) % 320, y = y0 + (i * 17 + seed) % (y1 - y0), c = cols[i % cols.length];
      g += `<path d="M${x} ${y + 6} L${x} ${y}" stroke="#5d7244" stroke-width=".9"/>` + blob(x - 1.4, y, 1.7, c) + blob(x + 1.4, y, 1.7, c) + blob(x, y - 1.4, 1.7, c) + blob(x, y + .8, 1.5, c) + blob(x, y, .9, '#c9a24a');
    }
    return g;
  }

  // ---------------- background ----------------
  function backdrop(spec, id) {
    const t = spec.t, p = spec.p, P = PAL[p === 'snowhill' ? 'snow' : t] || PAL.day, night = t === 'night';
    let g = '';
    // sky
    if (p === 'home') return home(spec);
    if (p === 'cave') return cave();
    if (t === 'day') g += `<circle cx="270" cy="30" r="90" fill="url(#sunglow_ID)"/>`;
    if (t === 'sunset' || t === 'dawn') g += `<circle cx="${spec.sunx || 230}" cy="142" r="120" fill="url(#sunglow_ID)"/><circle cx="${spec.sunx || 230}" cy="142" r="22" fill="#f8deaa" opacity=".95" filter="url(#bl2_ID)"/>`;
    if (night) {
      for (let i = 0; i < 46; i++) g += blob((i * 47 + 13) % 320, (i * 29 + 9) % 130, i % 5 ? .7 : 1.4, '#fff4d6', .55 + (i % 3) * .15);
      g += `<rect width="320" height="150" fill="url(#nightglow_ID)"/>`;
    }
    if (t !== 'night') {
      g += cloud(30, 46, 70, P.cloud, t === 'rain' ? .9 : .65) + cloud(190, 30, 90, P.cloud, t === 'rain' ? .95 : .55);
      if (t === 'rain') g += cloud(110, 22, 110, dark(P.cloud, .15), .9);
    } else g += cloud(200, 60, 80, P.cloud, .25);
    if (p === 'sky') return g + weather(t);
    if (p === 'sea') {
      const w0 = night ? '#2c3e56' : t === 'sunset' ? '#b99a8e' : '#86aeb2', w1 = night ? '#1c2a3c' : t === 'sunset' ? '#7d8d96' : '#5f8a92';
      g += `<rect x="0" y="122" width="320" height="100" fill="url(#sea_ID)"/>`;
      g = g.replace('url(#sea_ID)', `url(#sea_ID)`);
      g += `<defs><linearGradient id="sea_ID" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${w0}"/><stop offset="1" stop-color="${w1}"/></linearGradient></defs>`;
      if (t === 'sunset') g += `<path d="M${(spec.sunx || 230) - 30} 126 L${(spec.sunx || 230) + 30} 126 L${(spec.sunx || 230) + 12} 200 L${(spec.sunx || 230) - 12} 200 Z" fill="#f8deaa" opacity=".35" filter="url(#bl2_ID)"/>`;
      if (night) g += `<path d="M250 126 L268 126 L262 200 L256 200 Z" fill="#f6e7b0" opacity=".25" filter="url(#bl2_ID)"/>`;
      for (let i = 0; i < 16; i++) g += `<path d="M${(i * 41) % 330 - 10} ${132 + (i * 11) % 60} q8 -3 16 0 t16 0" fill="none" stroke="#fff" stroke-width="${i % 3 ? .8 : 1.3}" opacity="${night ? .25 : .5}"/>`;
      g += `<path d="M0 198 Q110 186 320 194 L320 220 L0 220 Z" fill="${night ? '#5a5a52' : '#e2cfa0'}"/><path d="M0 198 Q110 186 320 194" fill="none" stroke="#fff" stroke-width="2" opacity=".45"/>`;
      return g + weather(t);
    }
    // land
    g += `<path d="M0 132 Q60 104 130 122 Q200 98 320 120 L320 220 L0 220 Z" fill="${P.far}"/>`;
    g += treeLine(142, P.trees, p === 'forest', 3, p === 'snowhill' || t === 'snow');
    g += `<rect y="96" width="320" height="60" fill="url(#mist_ID)"/>`;
    g += `<path d="M0 156 Q80 134 160 150 Q240 134 320 152 L320 220 L0 220 Z" fill="${P.mid}"/>`;
    if (p === 'forest') g += treeLine(164, dark(P.trees, .15), true, 7);
    g += `<path d="M0 174 Q90 160 170 170 Q250 158 320 170 L320 220 L0 220 Z" fill="url(#front_ID)"/>`;
    g += `<defs><linearGradient id="front_ID" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${light(P.front, .12)}"/><stop offset="1" stop-color="${dark(P.front, .2)}"/></linearGradient></defs>`;
    if (p === 'pond') g += `<ellipse cx="205" cy="194" rx="74" ry="14" fill="${night ? '#33465c' : '#8fb2b4'}"/><ellipse cx="205" cy="194" rx="74" ry="14" fill="none" stroke="${dark(P.front, .25)}" stroke-width="2" opacity=".5"/><ellipse cx="188" cy="190" rx="26" ry="2.4" fill="#fff" opacity=".45"/>`;
    if (p !== 'snowhill' && t !== 'snow') {
      g += grassBlades(160, 214, P.grass, 60, 2);
      g += wildflowers(178, 212, p === 'garden' ? 22 : 9, 4, night);
      if (p === 'garden') g += `<path d="M0 176 L320 176" stroke="#9c7b4f" stroke-width="1.6" opacity=".0"/>`;
      // dark foreground tufts framing the picture
      g += `<path d="M0 220 L0 196 q6 -16 10 0 q4 -20 9 2 q5 -14 8 4 L30 220 Z" fill="${dark(P.grass, .25)}"/><path d="M320 220 L320 194 q-6 -16 -10 0 q-4 -18 -9 2 q-5 -14 -8 4 L290 220 Z" fill="${dark(P.grass, .25)}"/>`;
    } else {
      g += `<path d="M0 186 Q120 176 320 184" fill="none" stroke="#b9c6d2" stroke-width="6" opacity=".5"/>`;
    }
    return g + weather(t);
  }
  function home(spec) {
    const t = spec.t, night = t === 'night';
    let g = `<rect width="320" height="220" fill="#45503f"/>`;
    for (let x = 0; x < 320; x += 26) g += `<rect x="${x}" width="9" height="160" fill="#4d5946"/>`;
    for (let x = 18, k = 0; x < 320; x += 26, k++) for (let y = 18 + (k % 2) * 18; y < 150; y += 36) g += `<path d="M${x} ${y} c3 4 3 8 0 12 c-3 -4 -3 -8 0 -12 Z" fill="#b79a5c" opacity=".35"/>`;
    g += `<rect y="150" width="320" height="14" fill="#6b4326"/><rect y="150" width="320" height="3" fill="#9c6a3e"/>`;
    g += `<rect y="164" width="320" height="56" fill="#8d5c33"/>`;
    for (let y = 172; y < 220; y += 12) g += `<path d="M0 ${y} L320 ${y}" stroke="#6b4326" stroke-width="1" opacity=".7"/>`;
    const win = night ? '#2c3a56' : t === 'rain' ? '#9aa5ad' : t === 'dawn' ? '#f2d8bc' : '#c9dcdf';
    g += `<circle cx="250" cy="72" r="32" fill="${win}"/>`;
    if (night) g += blob(240, 58, 1.2, '#fff4d6') + blob(262, 84, 1, '#fff4d6') + blob(236, 84, .9, '#fff4d6') + `<path d="M263 52 A9 9 0 1 0 263 70 A11 11 0 0 1 263 52 Z" fill="#f6e7b0"/>`;
    if (t === 'rain') g += `<path d="M236 50 l-3 8 M252 46 l-3 8 M266 58 l-3 8 M242 76 l-3 8 M260 82 l-3 8" stroke="#6f7c88" stroke-width="1.2"/>`;
    g += `<circle cx="250" cy="72" r="32" fill="none" stroke="#6b4326" stroke-width="7"/><path d="M250 40 L250 104 M218 72 L282 72" stroke="#6b4326" stroke-width="3.4"/>`;
    g += `<circle cx="250" cy="72" r="34" fill="none" stroke="#c9a24a" stroke-width="1" opacity=".6"/>`;
    // small wall shelf with a candle, echoing the bookshelf
    g += `<rect x="40" y="70" width="70" height="6" fill="#8d5c33"/><rect x="40" y="70" width="70" height="2" fill="#b98552"/>`;
    g += `<rect x="52" y="54" width="7" height="16" fill="#efe2c4"/><path d="M55.5 46 q3 4 0 8 q-3 -4 0 -8 Z" fill="#f6c46a"/><circle cx="55.5" cy="52" r="16" fill="url(#candle_ID)"/>`;
    g += `<rect x="70" y="52" width="8" height="18" fill="#8a3a36"/><rect x="79" y="56" width="7" height="14" fill="#2f4560"/><rect x="87" y="50" width="9" height="20" fill="#3e6a66"/>`;
    g += `<circle cx="160" cy="120" r="${night ? 150 : 120}" fill="url(#roomglow_ID)"/>`;
    return g;
  }
  function cave() {
    let g = `<rect width="320" height="220" fill="#3a3240"/>`;
    g += `<circle cx="160" cy="130" r="120" fill="#7e6f92" opacity=".35" filter="url(#bl3_ID)"/>`;
    g += `<path d="M0 0 L320 0 L320 220 L0 220 Z M34 220 Q22 66 160 44 Q298 66 286 220 Z" fill="#2a2430" fill-rule="evenodd"/>`;
    g += `<path d="M34 220 Q22 66 160 44 Q298 66 286 220" fill="none" stroke="#5a4e64" stroke-width="5" opacity=".6"/>`;
    for (let i = 0; i < 9; i++) g += `<path d="M${60 + i * 26} ${52 + (i % 3) * 4} l4 ${14 + (i % 4) * 6} l4 ${-14 - (i % 4) * 6} Z" fill="#4a4152"/>`;
    g += `<path d="M0 192 Q160 178 320 192 L320 220 L0 220 Z" fill="#4e4458"/><path d="M40 192 Q160 182 280 192" fill="none" stroke="#8a7ca0" stroke-width="2" opacity=".35"/>`;
    for (let i = 0; i < 14; i++) g += blob(70 + (i * 37) % 180, 70 + (i * 23) % 110, i % 3 ? 1 : 1.8, '#e9dcff', .7);
    return g;
  }
  function weather(t) {
    let w = '';
    if (t === 'rain') for (let i = 0; i < 56; i++) w += `<path d="M${(i * 31) % 340} ${(i * 17) % 200} l-4 11" stroke="#e8eef0" stroke-width=".9" opacity=".45"/>`;
    if (t === 'snow') for (let i = 0; i < 46; i++) w += blob((i * 29 + 5) % 320, (i * 41) % 210, i % 3 ? 1.4 : 2.3, '#ffffff', .9);
    return w;
  }

  // shading: every flat colour on a character or prop becomes a soft lit-from-the-top-left gradient
  function shaded(markup, id, grads) {
    return markup.replace(/fill="(#[0-9a-fA-F]{6})"/g, (m, h) => {
      const k = h.toLowerCase();
      if (k === '#ffffff' || k === '#fff6d8' || k === '#fffbd6') return m;
      const gid = `sh${id}_${k.slice(1)}`;
      if (!grads[gid]) grads[gid] = `<radialGradient id="${gid}" cx=".34" cy=".28" r=".85"><stop offset="0" stop-color="${light(k, .28)}"/><stop offset=".55" stop-color="${k}"/><stop offset="1" stop-color="${dark(k, .28)}"/></radialGradient>`;
      return `fill="url(#${gid})"`;
    });
  }

  // ---------------- scene ----------------
  window.storyScene = function (spec, id) {
    const grads = {};
    const t = spec.t, night = t === 'night' || (spec.p === 'home' && t === 'night');
    let body = `<rect width="320" height="220" fill="url(#sk${id})"/>` + backdrop(spec, id).replace(/_ID/g, id);
    let fg = '';
    (spec.props || []).forEach(([n, x, y, s = 1, f]) => { if (PR[n]) fg += at(x, y, s, f, PR[n]()); });
    (spec.c || []).forEach(([n, x, y, s = 1, f]) => {
      if (!CH[n]) return;
      fg += `<ellipse cx="${x}" cy="${y + 1}" rx="${17 * s}" ry="${3.4 * s}" fill="#1e140c" opacity=".22" filter="url(#bl2${id})"/>`;
      fg += `<g filter="url(#fur${id})">` + at(x, y, s, f, CH[n]()) + `</g>`;
    });
    body += shaded(fg, id, grads);
    // lighting and vintage grading, like the bookshelf
    if (t === 'day') body += `<g opacity=".08" filter="url(#bl3${id})">${[0, 1, 2, 3].map(k => `<path d="M300 -10 L${120 + k * 38} 220 L${140 + k * 38} 220 Z" fill="#fff8e6"/>`).join('')}</g>`;
    if (t === 'sunset' || t === 'dawn') body += `<rect width="320" height="220" fill="#f2a66a" opacity=".16" style="mix-blend-mode:soft-light"/>`;
    if (night) body += `<rect width="320" height="220" fill="#1a2440" opacity=".22" style="mix-blend-mode:multiply"/>`;
    if (spec.p === 'cave') body += `<rect width="320" height="220" fill="#6a4f8a" opacity=".12" style="mix-blend-mode:screen"/>`;
    body += `<rect width="320" height="220" fill="#8a5a2b" opacity=".1" style="mix-blend-mode:multiply"/>`;
    body += `<rect width="320" height="220" fill="url(#vig${id})"/>`;
    const P = PAL[spec.p === 'snowhill' ? 'snow' : t] || PAL.day;
    const [s0, s1, s2] = P.sky || PAL.day.sky;
    return `<svg viewBox="0 0 320 220" role="img" aria-label="${spec.alt || 'Story illustration'}" class="story-art">
      <defs>
        <linearGradient id="sk${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${s0}"/><stop offset=".55" stop-color="${s1}"/><stop offset="1" stop-color="${s2}"/></linearGradient>
        <radialGradient id="sunglow${id}"><stop offset="0" stop-color="#fff2cf" stop-opacity=".9"/><stop offset="1" stop-color="#fff2cf" stop-opacity="0"/></radialGradient>
        <linearGradient id="nightglow${id}" x1="0" y1="0" x2="0" y2="1"><stop offset=".5" stop-color="#6a7aa0" stop-opacity="0"/><stop offset="1" stop-color="#6a7aa0" stop-opacity=".35"/></linearGradient>
        <linearGradient id="mist${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4efe2" stop-opacity="0"/><stop offset="1" stop-color="#f4efe2" stop-opacity="${night ? .08 : .35}"/></linearGradient>
        <radialGradient id="moonglow"><stop offset="0" stop-color="#fff6d8" stop-opacity=".55"/><stop offset="1" stop-color="#fff6d8" stop-opacity="0"/></radialGradient>
        <radialGradient id="candle${id}"><stop offset="0" stop-color="#ffd890" stop-opacity=".55"/><stop offset="1" stop-color="#ffd890" stop-opacity="0"/></radialGradient>
        <radialGradient id="roomglow${id}"><stop offset="0" stop-color="#ffd890" stop-opacity="${night ? .28 : .18}"/><stop offset="1" stop-color="#ffd890" stop-opacity="0"/></radialGradient>
        <radialGradient id="vig${id}" cx=".5" cy=".5" r=".62"><stop offset=".7" stop-color="#3a2a1c" stop-opacity="0"/><stop offset="1" stop-color="#3a2a1c" stop-opacity=".16"/></radialGradient>
        <filter id="bl1${id}" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation=".7"/></filter>
        <filter id="bl2${id}" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="2"/></filter>
        <filter id="bl3${id}" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="3.5"/></filter>
        <filter id="fur${id}" x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="1.3 .5" numOctaves="2" seed="${id % 97}" result="n"/>
          <feColorMatrix in="n" type="matrix" values="0 0 0 0 .2  0 0 0 0 .13  0 0 0 0 .08  .6 0 0 0 -.25" result="d"/>
          <feComposite in="d" in2="SourceGraphic" operator="in" result="dd"/>
          <feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="dd"/></feMerge>
        </filter>
        <filter id="wc${id}" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency=".03" numOctaves="3" seed="${id % 89}" result="n"/>
          <feDisplacementMap in="SourceGraphic" in2="n" scale="2.6" xChannelSelector="R" yChannelSelector="G" result="d"/>
          <feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="${(id + 3) % 89}" result="g"/>
          <feColorMatrix in="g" type="matrix" values="0 0 0 0 .35  0 0 0 0 .25  0 0 0 0 .15  0 0 0 -.5 .36" result="grain"/>
          <feComposite in="grain" in2="d" operator="in" result="gr"/>
          <feMerge><feMergeNode in="d"/><feMergeNode in="gr"/></feMerge>
        </filter>
        <filter id="edge${id}" x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency=".022" numOctaves="3" seed="${(id + 7) % 83}" result="n"/>
          <feDisplacementMap in="SourceGraphic" in2="n" scale="18" xChannelSelector="R" yChannelSelector="G"/>
          <feGaussianBlur stdDeviation="1.2"/>
        </filter>
        <radialGradient id="fe${id}" cx=".5" cy=".5" r=".5"><stop offset=".8" stop-color="#fff"/><stop offset=".97" stop-color="#000"/></radialGradient>
        <mask id="mk${id}" maskUnits="userSpaceOnUse" x="0" y="0" width="320" height="220"><g filter="url(#edge${id})"><ellipse cx="160" cy="110" rx="152" ry="102" fill="url(#fe${id})"/></g></mask>
        ${Object.values(grads).join('')}
      </defs>
      <g mask="url(#mk${id})"><g filter="url(#wc${id})">${body}</g></g>
    </svg>`;
  };
})();
