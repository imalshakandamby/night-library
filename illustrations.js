// Storybook illustrations: small watercolour-style scenes built from SVG pieces.
// scene({ t: time, p: place, props: [[name,x,y,scale]], c: [[character,x,y,scale,flip]] }, id)
(function () {
  const L = '#4a3424';                       // soft brown outline, like the shelf
  const ol = (w = 1.3) => `stroke="${L}" stroke-opacity=".7" stroke-width="${(w * .85).toFixed(2)}" stroke-linejoin="round" stroke-linecap="round"`;
  const at = (x, y, s = 1, flip = false, inner = '') =>
    `<g transform="translate(${x} ${y}) scale(${flip ? -s : s} ${s})">${inner}</g>`;

  // small drawing helpers shared by the characters
  const eye = (x, y, r = 1.8, c = '#2a1c14') =>
    `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${(r * 1.12).toFixed(2)}" fill="${c}"/><circle cx="${(x - r * .32).toFixed(2)}" cy="${(y - r * .42).toFixed(2)}" r="${(r * .42).toFixed(2)}" fill="#fff"/><circle cx="${(x + r * .36).toFixed(2)}" cy="${(y + r * .38).toFixed(2)}" r="${(r * .2).toFixed(2)}" fill="#fff" opacity=".7"/>`;
  const whisk = (x, y, dir, len = 9, c = '#e9e1d3') =>
    [-1, 0, 1].map(i => `<path d="M${x} ${y + i * .9} q${dir * len * .5} ${i * 1.4 - .6} ${dir * len} ${i * 3.4}" fill="none" stroke="${c}" stroke-width=".55" stroke-linecap="round" opacity=".85"/>`).join('');
  const blush = (x, y, rx = 2.8, c = '#e9a0a0', op = .5) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${(rx * .62).toFixed(2)}" fill="${c}" opacity="${op}"/>`;
  const hl = (d, c = '#fff', w = 1.2, op = .4) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" opacity="${op}"/>`;
  const nose = (x, y, c = '#d98f96') => `<path d="M${x - 1.8} ${y - .8} Q${x} ${y - 1.6} ${x + 1.8} ${y - .8} Q${x + 1} ${y + 1.4} ${x} ${y + 1.6} Q${x - 1} ${y + 1.4} ${x - 1.8} ${y - .8} Z" fill="${c}"/>`;

  // ---------------- characters (feet at 0,0, facing right) ----------------
  const CH = {
    bunny: () => `
      <circle cx="-15" cy="-12" r="5.4" fill="#fbf7f0" ${ol(.9)}/>${hl('M-18.5 -14.5 q2 -3.4 5 -2.4', '#fff', 1, .7)}
      <path d="M-15 -3 C-21 -12 -18 -26 -6 -29 C5 -31 15 -25 16 -14 C17 -6 12 -1 5 -1 Z" fill="#f5efe4" ${ol()}/>
      ${hl('M-12 -9 C-14 -16 -10 -23 -4 -26', '#fff', 1.6, .55)}
      <path d="M-3 -4 C2 -9 9 -10 13 -7" fill="none" stroke="#d6cab4" stroke-width="1.1" stroke-linecap="round" opacity=".8"/>
      <ellipse cx="-4" cy="-2.6" rx="9.6" ry="3.8" fill="#f3ecdf" ${ol(.9)}/>
      <path d="M6 -22 C3 -16 4 -8 7 -3 L12 -3 C13 -9 12 -16 10 -22 Z" fill="#f1e9db" ${ol(.9)}/>
      <ellipse cx="9.6" cy="-2.4" rx="4.8" ry="2.6" fill="#f5efe4" ${ol(.9)}/><path d="M8 -3.6 v2 M10.4 -3.8 v2.2" stroke="#d6cab4" stroke-width=".6"/>
      <path d="M1 -44 C-5 -60 -3 -71 3 -71 C9 -70 10 -57 9 -45 Z" fill="#f2eadc" ${ol(.9)}/>
      <path d="M3 -48 C0 -59 0 -66 3 -66 C6 -65 7 -58 6.6 -48 Z" fill="#e9b7b4"/>
      <path d="M11 -46 C12 -62 17 -71 22 -68 C26 -64 21 -52 16 -44 Z" fill="#f5efe4" ${ol(.9)}/>
      <path d="M14 -49 C14 -59 17 -65 20 -63 C22 -60 19 -53 16.6 -48 Z" fill="#eebfbc"/>
      <path d="M-3 -34 C-3 -46 7 -49 15 -46 C23 -43 25 -34 21 -28 C17 -23 6 -22 0 -26 C-2 -28 -3 -31 -3 -34 Z" fill="#f7f1e6" ${ol()}/>
      ${hl('M-1 -38 C0 -44 5 -47 10 -46', '#fff', 1.6, .7)}
      <ellipse cx="9" cy="-24.5" rx="8" ry="2.4" fill="#e3d8c4" opacity=".55"/>
      ${eye(16, -37, 2.2)}<path d="M13.4 -40 q3 -1.6 5.6 .2" fill="none" stroke="#6a5240" stroke-width=".6" stroke-linecap="round" opacity=".6"/>
      ${nose(23.6, -32.6)}<path d="M23.6 -31 q-.8 2.2 -3 2.2 M23.6 -31 q1.4 1.8 3.2 .8" fill="none" stroke="#6a4a44" stroke-width=".7" stroke-linecap="round"/>
      ${blush(17.5, -29.4)}${whisk(22, -31.5, 1, 8)}${whisk(8, -31, -1, 7)}`,
    fox: () => `
      <path d="M-9 -9 C-31 -3 -45 -20 -37 -39 C-34 -46 -24 -43 -22 -33 C-20 -24 -13 -19 -5 -18 Z" fill="#dc7a3e" ${ol()}/>
      <path d="M-37 -39 C-34 -46 -24 -43 -22 -33 C-27 -36 -33 -36 -37 -39 Z" fill="#fbf4e8"/>
      ${hl('M-30 -14 C-35 -22 -34 -30 -30 -35', '#f6b07a', 1.8, .7)}
      <path d="M-14 0 C-19 -11 -15 -27 -2 -31 C8 -33 17 -25 16 -12 C15 -5 11 -1 4 0 Z" fill="#dc7a3e" ${ol()}/>
      ${hl('M-11 -9 C-13 -17 -8 -25 -2 -28', '#f6b07a', 1.8, .6)}
      <path d="M3 -29 C11 -29 15 -21 13 -11 C10 -6 5 -6 3 -11 Z" fill="#fbf4e8"/>
      <path d="M-8 -9 C-9 -5 -9 -2 -8 0 L-1 0 C-1 -3 -1 -5 -1 -9 Z" fill="#4a3426" ${ol(.8)}/>
      <path d="M6 -11 C5 -6 5 -2 6 0 L12.5 0 C12.5 -3 11.5 -7 11.5 -11 Z" fill="#4a3426" ${ol(.8)}/>
      <path d="M0 -41 C-1 -51 1 -58 4 -59 C9 -55 12 -48 12 -41 Z" fill="#dc7a3e" ${ol(.9)}/>
      <path d="M2 -52 C3 -56 3.4 -58.6 4 -59 C7 -56 9 -53 10 -49 C7 -51 4.5 -52 2 -52 Z" fill="#4a3426"/>
      <path d="M12 -43 C15 -53 20 -58 25 -57 C26 -50 23 -44 19 -39 Z" fill="#dc7a3e" ${ol(.9)}/>
      <path d="M20 -53 C22 -55.6 24 -57 25 -57 C25.6 -53 24 -48 21 -44 C21.6 -48 21.4 -51 20 -53 Z" fill="#4a3426"/>
      <path d="M4 -47 C4.6 -51 5.4 -54 6 -55 C7.6 -52 8.6 -49 9 -45 Z" fill="#f2d6b8"/>
      <path d="M-1 -35 C-1 -45 6 -48 13 -46 C20 -44 22 -38 20 -33 C16 -28 6 -26 0 -30 Z" fill="#dc7a3e" ${ol()}/>
      ${hl('M1 -40 C3 -44 8 -46 12 -45', '#f6b07a', 1.6, .6)}
      <path d="M13 -37 C19 -38.4 25 -36 30 -32 C29 -28 22 -27 15 -28 C11 -29 11 -34 13 -37 Z" fill="#fbf4e8" ${ol(.9)}/>
      <path d="M0 -31 C5 -29 9 -29.6 13 -29 C9 -25.6 4 -25.6 0 -31 Z" fill="#fbf4e8"/>
      <ellipse cx="29.6" cy="-32.2" rx="2.3" ry="1.8" fill="#2f2018"/><ellipse cx="29" cy="-33" rx=".8" ry=".5" fill="#fff" opacity=".7"/>
      <path d="M29 -30.4 q-3.4 2.6 -8 1.6" fill="none" stroke="#6a4a3a" stroke-width=".7" stroke-linecap="round"/>
      <path d="M9.2 -40 q3.2 -2.8 6.6 -.4 q-3.2 3 -6.6 .4 Z" fill="#8a4a1e"/>${eye(13, -39.6, 1.3, '#1f140c')}
      ${whisk(24, -31, 1, 7, '#fff')}`,
    owl: () => `
      <path d="M-6 0 q-.6 2.6 -3.2 3 M-6 0 q.2 3 -1 3.6 M-6 0 q1.2 2.8 1.4 3.4 M4 0 q-.6 2.6 -3.2 3 M4 0 q.2 3 -1 3.6 M4 0 q1.2 2.8 1.4 3.4" fill="none" stroke="#d99b4a" stroke-width="1.3" stroke-linecap="round"/>
      <path d="M0 -2 C-14 -2 -17.5 -16 -15.5 -26 C-13.5 -37 -6 -42 0 -42 C6 -42 13.5 -37 15.5 -26 C17.5 -16 14 -2 0 -2 Z" fill="#9c7a55" ${ol()}/>
      ${hl('M-12 -12 C-14 -20 -11 -30 -5 -35', '#c9a77a', 1.8, .55)}
      <path d="M-14.6 -26 C-21.4 -18 -19.6 -8 -11 -3 C-10 -12 -12 -20 -14.6 -26 Z" fill="#7b5d40" ${ol(.9)}/>
      <path d="M14.6 -26 C21.4 -18 19.6 -8 11 -3 C10 -12 12 -20 14.6 -26 Z" fill="#7b5d40" ${ol(.9)}/>
      <path d="M0 -4 C-8 -4 -10.4 -14 -9.4 -22 C-8.4 -29 -4 -31 0 -31 C4 -31 8.4 -29 9.4 -22 C10.4 -14 8 -4 0 -4 Z" fill="#ebdcc0"/>
      <path d="M-6 -9 q3 3 6 0 q3 3 6 0 M-6.6 -14 q3.2 3 6.6 0 q3.4 3 6.6 0 M-6.4 -19 q3.2 3 6.4 0 q3.2 3 6.4 0 M-5 -24 q2.6 2.6 5 0 q2.4 2.6 5 0" fill="none" stroke="#b39874" stroke-width=".9" stroke-linecap="round"/>
      <path d="M-12.4 -38 C-14.6 -43 -13.4 -46.4 -11 -47 C-8 -45 -6 -42 -5 -38.6 Z" fill="#9c7a55" ${ol(.9)}/>
      <path d="M12.4 -38 C14.6 -43 13.4 -46.4 11 -47 C8 -45 6 -42 5 -38.6 Z" fill="#9c7a55" ${ol(.9)}/>
      <ellipse cx="0" cy="-31" rx="13" ry="9.2" fill="#c9ab80" opacity=".45"/>
      <circle cx="-5.8" cy="-31" r="6.6" fill="#f4e9d0" ${ol(.9)}/><circle cx="5.8" cy="-31" r="6.6" fill="#f4e9d0" ${ol(.9)}/>
      <circle cx="-5.4" cy="-31" r="4.4" fill="#d9a23c"/><circle cx="6.2" cy="-31" r="4.4" fill="#d9a23c"/>
      <circle cx="-5.2" cy="-31" r="2.6" fill="#2a1c14"/><circle cx="6.4" cy="-31" r="2.6" fill="#2a1c14"/>
      <circle cx="-6.2" cy="-32.2" r="1" fill="#fff"/><circle cx="5.4" cy="-32.2" r="1" fill="#fff"/>
      <path d="M0 -27.6 C-2.2 -26 -1.8 -23.4 0 -21.8 C1.8 -23.4 2.2 -26 0 -27.6 Z" fill="#d99b4a" ${ol(.7)}/>`,
    hedgehog: () => {
      const cx = -3, cy = -10;
      let back = '', front = '';
      for (let i = 0; i < 36; i++) {
        const t = Math.PI * (1.02 + i * 0.0275 * 0.95 * 1.02), c = Math.cos(t), s = Math.sin(t);
        const bend = (i % 2 ? 1 : -1) * 1.1;
        back += `<path d="M${(cx + c * 15).toFixed(1)} ${(cy + s * 12).toFixed(1)} Q${(cx + c * 21 + s * bend).toFixed(1)} ${(cy + s * 17 - c * bend).toFixed(1)} ${(cx + c * 25.5).toFixed(1)} ${(cy + s * 21).toFixed(1)}" fill="none" stroke="#5a4028" stroke-width="2" stroke-linecap="round"/>`;
        front += `<path d="M${(cx + c * 11).toFixed(1)} ${(cy + s * 9).toFixed(1)} Q${(cx + c * 17 + s * bend).toFixed(1)} ${(cy + s * 13.6 - c * bend).toFixed(1)} ${(cx + c * 21.6).toFixed(1)} ${(cy + s * 17.6).toFixed(1)}" fill="none" stroke="${i % 3 ? '#7d5c3e' : '#a07c54'}" stroke-width="1.8" stroke-linecap="round"/>`;
      }
      return `
      <ellipse cx="-8" cy="-1.3" rx="4.6" ry="2.2" fill="#6b5036" ${ol(.8)}/><ellipse cx="7" cy="-1.3" rx="4.6" ry="2.2" fill="#6b5036" ${ol(.8)}/>
      ${back}
      <path d="M-22 -3 C-26 -13 -20 -26 -5 -27 C9 -28 18 -22 20 -12 C21 -6 16 -2 10 -2 Z" fill="#7d5c3e" ${ol(.9)}/>
      ${front}
      <path d="M-18 -6 C-20 -14 -14 -22 -4 -23 C6 -23.6 12 -20 14 -14 C8 -9 -8 -8 -18 -6 Z" fill="#8a6a4a"/>
      ${hl('M-14 -17 C-10 -22 -3 -23 3 -22', '#c9a77a', 1.6, .5)}
      <path d="M8 -23 C16 -24 24 -18 29 -11.4 C27.4 -6 20 -3 11 -3 C4.6 -7 4.6 -18 8 -23 Z" fill="#ead6b6" ${ol()}/>
      ${hl('M12 -20 C17 -21 22 -18 25 -14', '#fff', 1.2, .5)}
      <circle cx="29.2" cy="-11.4" r="2.2" fill="#2f2018"/><circle cx="28.6" cy="-12.2" r=".7" fill="#fff" opacity=".7"/>
      ${eye(17, -13.6, 1.7)}
      <ellipse cx="11" cy="-20.6" rx="3" ry="3.4" fill="#d9bb94" ${ol(.7)}/><ellipse cx="11" cy="-20.4" rx="1.6" ry="2" fill="#e9a99a" opacity=".6"/>
      <path d="M28 -8.8 q-4 2.6 -8.6 1.4" fill="none" stroke="#6a4a3a" stroke-width=".7" stroke-linecap="round"/>
      ${blush(19, -8.6, 2.6)}`;
    },
    mouse: () => `
      <path d="M-11 -5 C-27 -2 -31 -17 -22 -21 C-17 -23 -14 -19 -17 -16" fill="none" stroke="#d8a8a6" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M-12 0 C-15.4 -10 -10.4 -20 0 -21.4 C9 -22.4 15 -14 14 -6 C13 -1 9 0 4 0 Z" fill="#bcb4ab" ${ol()}/>
      ${hl('M-9 -7 C-10 -13 -7 -18 -2 -19', '#e8e1d6', 1.6, .6)}
      <path d="M2 -3 C0 -8 2 -13 6 -15 C10 -13 11.4 -8 10 -3 Z" fill="#ece3d4"/>
      <ellipse cx="-4" cy="-1.6" rx="4.4" ry="2" fill="#c6beb4" ${ol(.8)}/><ellipse cx="7" cy="-1.6" rx="4" ry="2" fill="#c6beb4" ${ol(.8)}/>
      <circle cx="3" cy="-31" r="7.4" fill="#bcb4ab" ${ol(.9)}/><circle cx="3" cy="-31" r="4.6" fill="#e9b7b4"/>
      <circle cx="14" cy="-31.4" r="6.8" fill="#c3bbb2" ${ol(.9)}/><circle cx="14" cy="-31.4" r="4.2" fill="#eec0bc"/>
      <path d="M0 -24 C1 -33 9 -35.4 14.4 -31 L23 -23.4 C19 -16.6 9 -15.6 4 -18 C-1 -20 -1 -22 0 -24 Z" fill="#c6beb4" ${ol()}/>
      ${hl('M3 -28 C6 -32 11 -32.6 14 -30', '#f0eae0', 1.4, .6)}
      <ellipse cx="22.8" cy="-23.4" rx="1.9" ry="1.5" fill="#d98f96"/>
      ${eye(12.4, -23.4, 1.7)}
      <path d="M22 -22 q-3 2.4 -7 1.6" fill="none" stroke="#7a5a58" stroke-width=".6" stroke-linecap="round"/>
      ${blush(15, -20, 2.4, '#e9a0a0', .45)}${whisk(20, -22.4, 1, 8, '#f3eee6')}${whisk(4, -22, -1, 6, '#f3eee6')}`,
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
      <path d="M-18 -1 C-24 -8 -16 -15 -8 -11 C-6 -7 -8 -2 -10 -1 Z" fill="#6c9250" ${ol(.9)}/>
      <path d="M-24 -1 q3 1.6 6 0 M-20 .4 q3 1 6 -.2" fill="none" stroke="#56743c" stroke-width=".9" stroke-linecap="round"/>
      <path d="M-15 -2 C-18.4 -12 -10 -20.6 0 -20.6 C10 -20.6 18.4 -12 15 -2 C10 1 -10 1 -15 -2 Z" fill="#7fa35a" ${ol()}/>
      ${hl('M-11 -9 C-12 -14 -8 -18 -2 -19', '#c4d98e', 1.8, .55)}
      <path d="M-9 -2 C-9 -8 -4 -11 2 -11 C8 -11 11 -7 11 -2 C5 0 -4 0 -9 -2 Z" fill="#dbe6ac"/>
      <path d="M4 -7 C4 -3 5 -1 7 0 L12.6 0 C12.6 -2 11 -4 10.6 -7 Z" fill="#76995a" ${ol(.8)}/>
      <path d="M9 -.4 q2 1.2 4.6 .2 M11.4 -.2 q1.8 .8 3.4 -.2" fill="none" stroke="#56743c" stroke-width=".8" stroke-linecap="round"/>
      <circle cx="-3" cy="-13" r="1.2" fill="#6c9250" opacity=".7"/><circle cx="-8" cy="-11" r="1" fill="#6c9250" opacity=".7"/><circle cx="2.4" cy="-16.6" r=".9" fill="#6c9250" opacity=".7"/>
      <circle cx="-5.6" cy="-23.4" r="5.8" fill="#7fa35a" ${ol(.9)}/><circle cx="7.6" cy="-23.4" r="5.8" fill="#7fa35a" ${ol(.9)}/>
      <circle cx="-5.2" cy="-23.6" r="4" fill="#f6f0d8"/><circle cx="8" cy="-23.6" r="4" fill="#f6f0d8"/>
      <ellipse cx="-4.6" cy="-23.6" rx="2.2" ry="2.6" fill="#2a1c14"/><ellipse cx="8.6" cy="-23.6" rx="2.2" ry="2.6" fill="#2a1c14"/>
      <circle cx="-5.4" cy="-24.8" r=".9" fill="#fff"/><circle cx="7.8" cy="-24.8" r=".9" fill="#fff"/>
      <path d="M-6 -14.4 Q2 -9.4 11 -14.4" fill="none" stroke="#3f5a2e" stroke-width="1.2" stroke-linecap="round"/>
      <circle cx="9.2" cy="-17.6" r=".6" fill="#3f5a2e"/><circle cx="6.6" cy="-18" r=".6" fill="#3f5a2e"/>
      ${blush(-8.4, -14.6, 2.4, '#e9a99a', .5)}${blush(12.4, -14.6, 2.4, '#e9a99a', .5)}`,
    bear: () => `
      <path d="M-19 0 C-22 -12 -18 -29 -3 -32 C11 -34 21 -25 20 -10 C19 -3 14 0 8 0 Z" fill="#8a6142" ${ol()}/>
      ${hl('M-15 -9 C-17 -18 -12 -27 -4 -30', '#b98a62', 2, .55)}
      <path d="M-4 -6 C-8 -14 -4 -26 4 -28 C12 -26 14 -14 10 -6 C6 -2 -1 -2 -4 -6 Z" fill="#cfa87e"/>
      <ellipse cx="-9" cy="-2.6" rx="7.6" ry="3.6" fill="#7a5436" ${ol(.9)}/><ellipse cx="10" cy="-2.6" rx="7.6" ry="3.6" fill="#7a5436" ${ol(.9)}/>
      <ellipse cx="-9" cy="-2.2" rx="3" ry="1.6" fill="#a8845f"/><ellipse cx="10" cy="-2.2" rx="3" ry="1.6" fill="#a8845f"/>
      <path d="M9 -26 C15 -24 18 -17 16 -10 C14 -7 10 -8 9 -12 Z" fill="#7f5a3d" ${ol(.9)}/>
      <circle cx="-4" cy="-52" r="5.8" fill="#8a6142" ${ol(.9)}/><circle cx="-4" cy="-52" r="3" fill="#c9a27a"/>
      <circle cx="15" cy="-52" r="5.8" fill="#8a6142" ${ol(.9)}/><circle cx="15" cy="-52" r="3" fill="#c9a27a"/>
      <path d="M-8 -41 C-8 -53 2 -56 9 -54 C17 -52 20.6 -45 18.6 -38 C15.6 -30 4 -29 -3 -33 C-7 -35 -8 -38 -8 -41 Z" fill="#8a6142" ${ol()}/>
      ${hl('M-5 -46 C-3 -52 3 -54 8 -53', '#b98a62', 1.8, .6)}
      <path d="M7.6 -40 C13.6 -41 19 -38 18.6 -33.6 C16.6 -29.6 10.4 -29.6 7.4 -32.6 C5.4 -35.6 6 -38.6 7.6 -40 Z" fill="#e6cfaa" ${ol(.8)}/>
      <ellipse cx="17" cy="-37.6" rx="2.6" ry="1.9" fill="#2f2018"/><ellipse cx="16.4" cy="-38.4" rx=".9" ry=".55" fill="#fff" opacity=".7"/>
      <path d="M17 -35.8 L17 -33.8 Q14.8 -32 12.6 -33.4 M17 -33.8 Q19 -32.4 20.4 -33.4" fill="none" stroke="#2f2018" stroke-width=".9" stroke-linecap="round"/>
      ${eye(2.4, -42.6, 1.7, '#2f2018')}${eye(11, -43.2, 1.7, '#2f2018')}${blush(-1, -37, 2.8, '#e9a99a', .5)}`,
    bird: () => `
      <path d="M-1.6 0 L-1.6 -4.4 M3.4 0 L3.4 -4.4 M-3 .2 h3 M2 .2 h3" stroke="#d99b4a" stroke-width="1.1" stroke-linecap="round" fill="none"/>
      <path d="M-8 -10 C-14 -12 -19 -16 -21 -15 C-19 -11 -17 -8 -9 -6 Z" fill="#7d5c40" ${ol(.9)}/>
      <path d="M-10 -9 C-10 -19 0 -22.4 8 -18 C13.6 -14.6 12.6 -6 6 -3 C-1 .4 -10 -1 -10 -9 Z" fill="#a47f58" ${ol()}/>
      ${hl('M-6 -14 C-3 -18 2 -19 6 -17', '#d0ad82', 1.5, .6)}
      <path d="M-2 -5 C2 -2.6 8 -3.4 10.4 -7 C12 -13 8 -17 4 -16 C6 -11 4 -7 -2 -5 Z" fill="#efdfc0"/>
      <path d="M-8 -12 C-3 -17 4 -14 4 -9 C-1 -6 -6 -8 -8 -12 Z" fill="#7d5c40" ${ol(.8)}/>
      <path d="M-5 -11 C-2 -13 1 -12 2 -10 M-4 -9 C-1 -11 1 -10.4 2 -9" fill="none" stroke="#a47f58" stroke-width=".8" stroke-linecap="round"/>
      <circle cx="8" cy="-17.4" r="6.4" fill="#a47f58" ${ol()}/>
      ${hl('M4 -21 C6 -23 10 -23 12 -20', '#d0ad82', 1.3, .55)}
      <path d="M13.4 -18.6 C16 -18.4 18.6 -17.2 19 -16.2 C18.4 -15.2 16 -14.6 13.4 -15 Z" fill="#e0a54c" ${ol(.7)}/>
      ${eye(9.4, -18, 1.4)}${blush(11, -14.4, 1.8, '#e9a99a', .5)}`,
    turtle: () => `
      <ellipse cx="-11" cy="-2.6" rx="5" ry="3" fill="#b8c48a" ${ol(.9)}/><ellipse cx="10" cy="-2.6" rx="5" ry="3" fill="#b8c48a" ${ol(.9)}/>
      <path d="M-18 -7 C-24 -8 -24 -4 -19 -4 Z" fill="#b8c48a" ${ol(.8)}/>
      <path d="M15 -10 C20 -17.4 28 -15.6 29 -9 C28 -3.6 21.6 -2.6 16 -5 Z" fill="#c2cc94" ${ol()}/>
      ${hl('M18 -13.4 C21 -15 25 -14.4 27 -12.4', '#e6edc2', 1.3, .6)}
      <circle cx="24" cy="-10.6" r="1.4" fill="#2f2018"/><circle cx="23.5" cy="-11.2" r=".5" fill="#fff"/>
      <path d="M28 -7.6 q-3 1.8 -6 1" fill="none" stroke="#56743c" stroke-width=".8" stroke-linecap="round"/>
      <path d="M-18 -5 C-18.6 -22 -8 -29 0 -29 C8 -29 18.6 -22 18 -5 Z" fill="#7d9a5a" ${ol()}/>
      <path d="M-7 -6 C-8.4 -12 -6 -18 0 -21 C6 -18 8.4 -12 7 -6 Z" fill="#8fb06a" stroke="#56743c" stroke-width="1" stroke-linejoin="round"/>
      <path d="M-7 -14 C-10 -13 -13 -12 -15 -9 M7 -14 C10 -13 13 -12 15 -9 M0 -21 C0 -24 0 -26 0 -28 M-7 -6 C-11 -5.4 -14 -4.4 -16 -3 M7 -6 C11 -5.4 14 -4.4 16 -3" fill="none" stroke="#56743c" stroke-width="1" stroke-linecap="round"/>
      ${hl('M-12 -18 C-9 -23 -4 -26 1 -26.4', '#c4d98e', 1.8, .55)}
      <path d="M-19.4 -5.4 Q0 1 19.4 -5.4 L19.4 -3.2 Q0 3.4 -19.4 -3.2 Z" fill="#a89a6a" ${ol(.8)}/>`,
  };

  // ---------------- props ----------------
  const star5 = (r, inner = .45) => {
    let p = []; for (let i = 0; i < 10; i++) { const rr = i % 2 ? r * inner : r, t = -Math.PI / 2 + i * Math.PI / 5; p.push(`${(rr * Math.cos(t)).toFixed(1)},${(rr * Math.sin(t)).toFixed(1)}`); }
    return p.join(' ');
  };
  const PR = {
    moon: () => `<circle r="44" fill="url(#moonglow)"/><path d="M5 -15 A15 15 0 1 0 5 15 A18 18 0 0 1 5 -15 Z" fill="#f6e7b0" ${ol(.9)}/>
      <path d="M-7 -9 C-10 -2 -9 6 -4 11" fill="none" stroke="#fffbe6" stroke-width="2" stroke-linecap="round" opacity=".6"/>
      <circle cx="-5" cy="-3" r="2" fill="#e4d198" opacity=".7"/><circle cx="-2" cy="6.5" r="1.5" fill="#e4d198" opacity=".7"/><circle cx="-8" cy="3" r="1.1" fill="#e4d198" opacity=".7"/>`,
    star: () => `<circle r="15" fill="url(#moonglow)"/><polygon points="${star5(6.4, .5)}" fill="#f2d27a" stroke="#c9a24a" stroke-width=".7" stroke-linejoin="round"/>
      <path d="M0 -9.6 L0 9.6 M-9.6 0 L9.6 0" stroke="#fff6d8" stroke-width=".6" stroke-linecap="round" opacity=".75"/><circle r="1.6" fill="#fffbe6" opacity=".9"/>`,
    sun: () => `<circle r="34" fill="#ffe7a8" opacity=".28"/>${Array.from({ length: 12 }, (_, i) => `<path d="M-2.6 -19 L0 -29 L2.6 -19 Z" transform="rotate(${i * 30})" fill="#f6d27a" opacity=".55"/>`).join('')}
      <circle r="15.5" fill="#f6d27a" ${ol(.9)}/><path d="M-8 -6 C-6 -10 -2 -12 2 -12" fill="none" stroke="#fff3c4" stroke-width="2.2" stroke-linecap="round" opacity=".7"/>`,
    tree: () => (() => {
      let t = `<path d="M-6 0 C-5 -10 -3 -20 -4 -32 L4 -32 C3 -20 5 -10 6 0 C2 2 -2 2 -6 0 Z" fill="#7a5638" ${ol(1)}/>
        <path d="M-3 -24 C-9 -30 -12 -36 -13 -42 M3 -26 C8 -32 10 -38 9 -44" fill="none" stroke="#6a4930" stroke-width="2.4" stroke-linecap="round"/>
        <path d="M-2 -2 C-2 -12 -1 -22 -1.6 -30" fill="none" stroke="#a0784f" stroke-width="1.4" stroke-linecap="round" opacity=".6"/>
        <path d="M-6 0 q-5 1 -8 3 M6 0 q5 1 8 3" fill="none" stroke="#6a4930" stroke-width="2" stroke-linecap="round"/>`;
      const clumps = [[-17, -42, 13, '#668547'], [16, -42, 14, '#6a874a'], [0, -50, 18, '#789856'], [-12, -60, 13, '#86a462'], [12, -62, 13, '#7d9a5a'], [0, -71, 12, '#93ad6c'], [-22, -52, 10, '#729150'], [23, -52, 10, '#6f8e4e']];
      clumps.forEach(([x, y, r, c]) => { t += `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${L}" stroke-opacity=".28" stroke-width=".8"/>`; });
      [[-9, -64, 4.4], [7, -68, 4], [-15, -50, 4], [13, -52, 4.6], [1, -57, 4.4], [-4, -44, 3.6], [16, -40, 3.4]].forEach(([x, y, r]) => { t += `<circle cx="${x}" cy="${y}" r="${r}" fill="#c4d49a" opacity=".5"/>`; });
      [[-12, -38, 3], [10, -45, 3], [-2, -62, 3]].forEach(([x, y, r]) => { t += `<circle cx="${x}" cy="${y}" r="${r}" fill="#4f6b3a" opacity=".4"/>`; });
      return t;
    })(),
    pine: () => `<rect x="-2.6" y="-10" width="5.2" height="10" fill="#6a4930" ${ol(.8)}/>
      <path d="M-17 -9 Q-9 -7 0 -12 Q9 -7 17 -9 L0 -35 Z" fill="#46633a" ${ol(1)}/><path d="M-14 -23 Q-7 -21 0 -26 Q7 -21 14 -23 L0 -47 Z" fill="#4e6b3a" ${ol(1)}/><path d="M-10 -38 Q-5 -36 0 -40 Q5 -36 10 -38 L0 -58 Z" fill="#58773f" ${ol(1)}/>
      <path d="M-3 -34 L0 -44 M-2 -50 L0 -55" stroke="#8fae6e" stroke-width="1.2" stroke-linecap="round" opacity=".6"/>`,
    flowers: () => [[-9, 0, '#e9a3a0', 3.4], [0, -4, '#f2d27a', 3.6], [9, 0, '#b9a3d8', 3.4], [-3.4, 3, '#f6efe3', 3], [5, 4, '#e9a3a0', 3]]
      .map(([x, y, c, r]) => `<path d="M${x} ${y + 6} C${x - 1} ${y + 9} ${x + 1} ${y + 11} ${x} ${y + 13}" fill="none" stroke="#6b8748" stroke-width="1.2" stroke-linecap="round"/><path d="M${x} ${y + 10} q-4 -1 -5 -4 q4 0 5 4 Z" fill="#7c9a58"/>` + [0, 72, 144, 216, 288].map(a => `<circle cx="${(x + Math.cos((a - 90) * Math.PI / 180) * r * .78).toFixed(1)}" cy="${(y + 4 + Math.sin((a - 90) * Math.PI / 180) * r * .78).toFixed(1)}" r="${(r * .62).toFixed(1)}" fill="${c}" ${ol(.6)}/>`).join('') + `<circle cx="${x}" cy="${y + 4}" r="${(r * .42).toFixed(1)}" fill="#e2b04a"/>`).join(''),
    mushroom: () => `<path d="M-3.4 0 C-2.4 -4 -2.4 -8 -2.6 -11 L2.6 -11 C2.4 -8 2.4 -4 3.4 0 Z" fill="#f2e8d2" ${ol(1)}/><path d="M-12 -10 C-12 -23 -5 -25 0 -25 C5 -25 12 -23 12 -10 Q0 -7 -12 -10 Z" fill="#c95e4b" ${ol(1)}/>
      <path d="M-8 -20 C-6 -23 -2 -24 1 -24" fill="none" stroke="#e98a78" stroke-width="1.8" stroke-linecap="round" opacity=".7"/><circle cx="-4.4" cy="-16" r="2" fill="#fff"/><circle cx="3.4" cy="-19" r="1.6" fill="#fff"/><circle cx="6.6" cy="-14" r="1.3" fill="#fff"/>
      <path d="M-10 -9.6 Q0 -6.4 10 -9.6" fill="none" stroke="#e8d8bc" stroke-width="1.2" opacity=".7"/>`,
    lantern: () => `<circle cx="0" cy="-12" r="22" fill="#ffd98a" opacity=".35"/><path d="M-6 -26 L6 -26 L4 -30 L-4 -30 Z" fill="#3c4a5e" ${ol(1)}/><rect x="-6" y="-26" width="12" height="20" fill="#fbe2a0" ${ol(1)}/><path d="M0 -21 Q3 -16 0 -11 Q-3 -16 0 -21 Z" fill="#f29a3e"/><rect x="-7" y="-6" width="14" height="4" fill="#3c4a5e" ${ol(1)}/><path d="M0 -30 L0 -36" stroke="${L}" stroke-width="1.2"/>`,
    acorn: () => `<path d="M-7 -12 Q0 -20 7 -12 Z" fill="#8a6142" ${ol(1)}/><path d="M-6 -12 Q-6 -2 0 0 Q6 -2 6 -12 Z" fill="#d6a25a" ${ol(1)}/><path d="M0 -17 L1.5 -21" stroke="${L}" stroke-width="1.4"/>`,
    crystal: () => `<circle cx="0" cy="-16" r="24" fill="#d9c9ef" opacity=".3"/>` + [[-9, 24, '#b9a3e8', -12], [0, 34, '#d9c9ef', 0], [9, 22, '#9a7fc0', 14]].map(([x, h, c, r]) =>
      `<g transform="rotate(${r} ${x} 0)"><path d="M${x - 5} 0 L${x - 5} ${-h + 7} L${x} ${-h} L${x + 5} ${-h + 7} L${x + 5} 0 Z" fill="${c}" ${ol(1)}/><path d="M${x - 2} -3 L${x - 2} ${-h + 9}" stroke="#fff" stroke-width="1.2" opacity=".7"/></g>`).join(''),
    cauldron: () => `<circle cx="-4" cy="-30" r="4" fill="#b8e0a0" opacity=".8"/><circle cx="5" cy="-36" r="3" fill="#b8e0a0" opacity=".7"/><circle cx="0" cy="-43" r="2.2" fill="#b8e0a0" opacity=".6"/>
      <ellipse cx="0" cy="-20" rx="17" ry="4" fill="#8fd07a" ${ol(1)}/><path d="M-17 -20 Q-18 0 0 0 Q18 0 17 -20 Z" fill="#3a3238" ${ol()}/><path d="M-12 -12 Q-10 -5 -4 -4" fill="none" stroke="#6a5f68" stroke-width="1.6"/>`,
    bee: () => `<ellipse cx="-3" cy="-6" rx="4" ry="2.6" transform="rotate(-30 -3 -6)" fill="#fff" opacity=".85" ${ol(.7)}/><ellipse cx="3" cy="-6" rx="4" ry="2.6" transform="rotate(30 3 -6)" fill="#fff" opacity=".85" ${ol(.7)}/>
      <ellipse cx="0" cy="0" rx="6" ry="4.5" fill="#f2c94c" ${ol(.9)}/><path d="M-1.5 -4.2 L-1.5 4.2 M2 -4 L2 4" stroke="#3a2a20" stroke-width="1.5"/><circle cx="5" cy="-1" r=".9" fill="#2f2018"/>`,
    umbrella: () => `<path d="M0 0 L0 -30 M0 0 Q0 4 -4 4" fill="none" stroke="${L}" stroke-width="1.6" stroke-linecap="round"/><path d="M-22 -28 Q0 -52 22 -28 Q16 -31 11 -28 Q5 -31 0 -28 Q-5 -31 -11 -28 Q-16 -31 -22 -28 Z" fill="#c95e4b" ${ol(1)}/>`,
    puddle: () => `<ellipse rx="31" ry="6.4" fill="#9cc3c6" ${ol(.9)}/><ellipse cx="2" cy="-.4" rx="25" ry="4.2" fill="#b9d8da" opacity=".8"/><ellipse cx="-9" cy="-1.6" rx="10" ry="1.4" fill="#fff" opacity=".6"/><ellipse cx="9" cy="1.2" rx="5" ry="1" fill="none" stroke="#fff" stroke-width=".7" opacity=".7"/><ellipse cx="9" cy="1.2" rx="9" ry="1.8" fill="none" stroke="#fff" stroke-width=".5" opacity=".45"/>`,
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
    rock: () => `<path d="M-15 0 C-18 -9 -10 -15 -2 -15 C8 -17 16 -10 15 0 Z" fill="#a9a196" ${ol(1)}/><path d="M-8 -11 C-4 -14 4 -15 9 -12" fill="none" stroke="#cfc8bc" stroke-width="2" stroke-linecap="round" opacity=".7"/>
      <path d="M-12 -3 C-6 -1 4 -1 13 -4" fill="none" stroke="#857d72" stroke-width="1.2" stroke-linecap="round" opacity=".6"/><path d="M-10 -9 C-7 -12 -2 -12 0 -10 C-4 -9 -7 -8 -10 -9 Z" fill="#7d9a5a" opacity=".8"/>`,
    cloud: () => `<g opacity=".95"><ellipse cx="0" cy="-1" rx="27" ry="6" fill="#e3ded4" opacity=".7"/><circle cx="-15" cy="-8" r="9" fill="#fbf8f0"/><circle cx="-3" cy="-15" r="12" fill="#fdfaf3"/><circle cx="11" cy="-11" r="10" fill="#fbf8f0"/><circle cx="21" cy="-5" r="7" fill="#f6f2e8"/><circle cx="-23" cy="-3" r="6" fill="#f6f2e8"/><path d="M-22 -2 Q0 4 24 -2" fill="none" stroke="#d9d3c6" stroke-width="1.6" stroke-linecap="round" opacity=".6"/></g>`,
    raincloud: () => `<g opacity=".97"><ellipse cx="0" cy="-1" rx="27" ry="6" fill="#6f7a84" opacity=".7"/><circle cx="-15" cy="-8" r="9" fill="#8e98a2"/><circle cx="-3" cy="-15" r="12" fill="#9aa4ad"/><circle cx="11" cy="-11" r="10" fill="#8e98a2"/><circle cx="21" cy="-5" r="7" fill="#858f99"/><circle cx="-23" cy="-3" r="6" fill="#858f99"/><path d="M-22 -2 Q0 4 24 -2" fill="none" stroke="#6a747e" stroke-width="1.6" stroke-linecap="round" opacity=".6"/></g>`,
    rainbow: () => ['#e9a3a0', '#f2c98a', '#f2e29a', '#b8d49a', '#9cc3d6', '#b9a3d8'].map((c, i) => `<path d="M${-70 + i * 5} 0 A${70 - i * 5} ${60 - i * 5} 0 0 1 ${70 - i * 5} 0" fill="none" stroke="${c}" stroke-width="5" opacity=".75"/>`).join(''),
    basket: () => `<path d="M-14 -8 Q0 -26 14 -8" fill="none" stroke="#8a6142" stroke-width="2"/>${[-8, -3, 2, 7, -5, 4].map((x, i) => `<circle cx="${x}" cy="${-9 - (i > 3 ? 4 : 0)}" r="3.2" fill="#c95e4b" ${ol(.6)}/>`).join('')}<path d="M-14 -8 L14 -8 L11 0 L-11 0 Z" fill="#c9a06a" ${ol(1)}/>`,
    cottage: () => `<path d="M-26 0 L-26 -29 L26 -29 L26 0 Z" fill="#efe2c4" ${ol()}/><path d="M-26 -29 L26 -29 L26 -24 L-26 -24 Z" fill="#d9c9a4" opacity=".6"/>
      <rect x="12" y="-52" width="7" height="16" fill="#b9715a" ${ol(.9)}/><path d="M13 -54 C9 -60 17 -62 14 -69 C20 -63 12 -60 18 -54 Z" fill="#e8e2d8" opacity=".6"/>
      <path d="M-32 -27 C-22 -34 -10 -46 0 -56 C10 -46 22 -34 32 -27 Z" fill="#a8574a" ${ol()}/>
      <path d="M-24 -31 q4 3 8 0 M-14 -37 q4 3 8 0 M-4 -44 q4 3 8 0 M-18 -35 q4 3 8 0 M6 -37 q4 3 8 0 M14 -31 q4 3 8 0" fill="none" stroke="#7d3c34" stroke-width="1" stroke-linecap="round" opacity=".6"/>
      <path d="M-6 0 L-6 -15 Q-6 -22 0 -22 Q6 -22 6 -15 L6 0 Z" fill="#9c6a3e" ${ol()}/><circle cx="3.4" cy="-10" r="1" fill="#e2c37e"/><path d="M0 -21 L0 0" stroke="#7a5030" stroke-width=".8"/>
      <rect x="-21" y="-21" width="10" height="9" fill="#ffd98a" ${ol(.9)}/><path d="M-16 -21 L-16 -12 M-21 -16.5 L-11 -16.5" stroke="#8a5a30" stroke-width="1"/>
      <rect x="11" y="-21" width="10" height="9" fill="#ffd98a" ${ol(.9)}/><path d="M16 -21 L16 -12 M11 -16.5 L21 -16.5" stroke="#8a5a30" stroke-width="1"/>
      <rect x="-22" y="-11" width="12" height="3" fill="#8a5a30"/><circle cx="-19" cy="-12.6" r="1.4" fill="#d98a8a"/><circle cx="-15" cy="-12.6" r="1.4" fill="#f2d27a"/><circle cx="-12" cy="-12.6" r="1.4" fill="#d98a8a"/>`,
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
      for (let i = 0; i < 7; i++) { const x = (i * 71 + 30) % 300 + 8, y = (i * 37 + 14) % 100 + 6; g += `<path d="M${x} ${y - 4} L${x} ${y + 4} M${x - 4} ${y} L${x + 4} ${y}" stroke="#fff4d6" stroke-width=".7" stroke-linecap="round" opacity=".6"/>` + blob(x, y, 1.1, '#fffbe8', .9); }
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
    g += `<path d="M0 120 Q40 86 98 106 Q152 72 216 102 Q272 84 320 104 L320 160 L0 160 Z" fill="${night ? dark(P.far, .1) : light(P.far, .16)}" opacity=".6" filter="url(#bl1_ID)"/>`;
    g += `<path d="M0 132 Q60 104 130 122 Q200 98 320 120 L320 220 L0 220 Z" fill="${P.far}"/>`;
    g += treeLine(142, P.trees, p === 'forest', 3, p === 'snowhill' || t === 'snow');
    g += `<rect y="96" width="320" height="60" fill="url(#mist_ID)"/>`;
    g += `<path d="M0 156 Q80 134 160 150 Q240 134 320 152 L320 220 L0 220 Z" fill="${P.mid}"/>`;
    if (p === 'forest') {
      g += treeLine(164, dark(P.trees, .15), true, 7);
      [[22, 9], [96, 7], [214, 8], [300, 10]].forEach(([x, w]) => { g += `<path d="M${x - w / 2} 176 C${x - w / 2 + 1} 140 ${x - w / 2} 110 ${x - w / 3} 84 L${x + w / 3} 84 C${x + w / 2} 110 ${x + w / 2 - 1} 140 ${x + w / 2} 176 Z" fill="${dark(P.trees, night ? .1 : .32)}" opacity=".26" filter="url(#bl2_ID)"/><path d="M${x - w / 4} 176 C${x - w / 4} 140 ${x - w / 4} 110 ${x - w / 6} 84" fill="none" stroke="${light(P.trees, .25)}" stroke-width="1.2" opacity=".12"/>`; });
    }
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
    if (night) for (let i = 0; i < 9; i++) { const x = (i * 83 + 20) % 300 + 10, y = 150 + (i * 29) % 56; g += blob(x, y, 5, '#fff3a8', .16) + blob(x, y, 1.5, '#fffbd6', .9); }
    else if (p !== 'snowhill' && t !== 'snow') for (let i = 0; i < 7; i++) g += blob((i * 61 + 25) % 300 + 10, (i * 37 + 40) % 120 + 20, 3 + (i % 3) * 2.4, '#fff8e6', .1);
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
      s *= 1.22;                                                  // characters read better a little larger
      fg += `<ellipse cx="${x}" cy="${y + 1}" rx="${19 * s}" ry="${3.8 * s}" fill="#1e140c" opacity=".26" filter="url(#bl2${id})"/>`;
      fg += `<g filter="url(#chs${id})">` + at(x, y, s, f, CH[n]()) + `</g>`;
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
        <filter id="chs${id}" x="-15%" y="-15%" width="130%" height="135%"><feDropShadow dx=".6" dy="1.4" stdDeviation="1.1" flood-color="#2a1a0c" flood-opacity=".28"/></filter>
        <filter id="wc${id}" x="-2%" y="-2%" width="104%" height="104%">
          <feTurbulence type="fractalNoise" baseFrequency=".018" numOctaves="2" seed="${id % 89}" result="n"/>
          <feDisplacementMap in="SourceGraphic" in2="n" scale="1.1" xChannelSelector="R" yChannelSelector="G" result="d"/>
          <feTurbulence type="fractalNoise" baseFrequency=".7" numOctaves="2" seed="${(id + 3) % 89}" result="g"/>
          <feColorMatrix in="g" type="matrix" values="0 0 0 0 .35  0 0 0 0 .25  0 0 0 0 .15  0 0 0 -.16 .12" result="grain"/>
          <feComposite in="grain" in2="d" operator="in" result="gr"/>
          <feMerge><feMergeNode in="d"/><feMergeNode in="gr"/></feMerge>
        </filter>
        <filter id="edge${id}" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation="4"/></filter>
        <mask id="mk${id}" maskUnits="userSpaceOnUse" x="0" y="0" width="320" height="220"><g filter="url(#edge${id})"><rect x="9" y="9" width="302" height="202" rx="58" fill="#fff"/></g></mask>
        ${Object.values(grads).join('')}
      </defs>
      <g mask="url(#mk${id})"><g filter="url(#wc${id})">${body}</g></g>
    </svg>`;
  };
})();
