/* The agents, drawn from code. Each one's body is the thing it looks after. */
(function (g) {
  const C = { cod: "#2F5BFF", sub: "#7A5CF0", cart: "#0A9CC0", fb: "#E08A1E", disp: "#2B3C78", rto: "#12936C", cash: "#C24C9A", rti: "#4F78B0", set: "#3A8F86", kyc: "#7F6BC4" };
  const B = {
    cod: [44, c => `<rect x="11" y="18" width="58" height="52" rx="9" fill="url(#G)" stroke="${c}" stroke-width="2.5"/><path d="M33 18h14v13l-7-4-7 4z" fill="${c}"/>`],
    sub: [43, c => `<circle cx="40" cy="43" r="27" fill="url(#G)" stroke="${c}" stroke-width="2.5"/><path d="M14 23A33 33 0 0 1 62 18" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round"/><path d="M58 8l10 12-15 3z" fill="${c}"/>`],
    cart: [46, c => `<path d="M25 31C25 6 55 6 55 31" fill="none" stroke="${c}" stroke-width="5"/><path d="M15 29h50a5 5 0 0 1 5 6l-6 30a6 6 0 0 1-6 5H22a6 6 0 0 1-6-5l-6-30a5 5 0 0 1 5-6z" fill="url(#G)" stroke="${c}" stroke-width="2.5"/>`],
    fb: [36, c => `<path d="M22 12h36a13 13 0 0 1 13 13v22a13 13 0 0 1-13 13H38L23 73V60h-1A13 13 0 0 1 9 47V25a13 13 0 0 1 13-13z" fill="url(#G)" stroke="${c}" stroke-width="2.5" stroke-linejoin="round"/><circle cx="66" cy="15" r="7" fill="${c}"/>`],
    disp: [38, c => `<path d="M40 7l28 10v24c0 17-13 27-28 33C25 68 12 58 12 41V17z" fill="url(#G)" stroke="${c}" stroke-width="2.5" stroke-linejoin="round"/><path d="M40 7l12 4.300v6L40 14l-12 3.300v-6z" fill="${c}"/>`],
    rto: [35, c => `<path d="M40 75C27 60 12 50 12 34a28 28 0 0 1 56 0c0 16-15 26-28 41z" fill="url(#G)" stroke="${c}" stroke-width="2.5"/><circle cx="40" cy="58" r="4.500" fill="${c}"/>`],
    cash: [51, c => `<rect x="17" y="21" width="11" height="20" rx="3" fill="${c}"/><rect x="34.500" y="13" width="11" height="26" rx="3" fill="${c}"/><rect x="52" y="5" width="11" height="34" rx="3" fill="${c}"/><rect x="10" y="32" width="60" height="38" rx="12" fill="url(#G)" stroke="${c}" stroke-width="2.5"/>`],
    rti: [48, c => `<path d="M58 20H30M30 20l9-8M30 20l9 8" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><rect x="11" y="32" width="58" height="38" rx="9" fill="url(#G)" stroke="${c}" stroke-width="2.5"/>`],
    set: [48, c => `<path d="M40 6l31 21H9z" fill="${c}" stroke="${c}" stroke-width="3" stroke-linejoin="round"/><rect x="13" y="29" width="54" height="41" rx="6" fill="url(#G)" stroke="${c}" stroke-width="2.5"/>`],
    kyc: [38, c => `<rect x="31" y="6" width="18" height="10" rx="4" fill="${c}"/><rect x="14" y="13" width="52" height="58" rx="9" fill="url(#G)" stroke="${c}" stroke-width="2.5"/><path d="M27 60h26" stroke="${c}" stroke-width="4" stroke-linecap="round"/>`]
  };
  let n = 0;
  function eyes(m, y) {
    if (m === "happy") return `<path d="M29 ${y + 2}q3.500-6 7 0M44 ${y + 2}q3.500-6 7 0" fill="none" stroke="#9FE8FF" stroke-width="3" stroke-linecap="round"/>`;
    if (m === "wait") return `<g fill="#9FE8FF"><rect x="33" y="${y - 1}" width="6" height="4" rx="2"/><rect x="48" y="${y - 1}" width="6" height="4" rx="2"/></g>`;
    if (m === "off" || m === "stop") return `<path d="M29 ${y + 1}h7M44 ${y + 1}h7" stroke="${m === "off" ? "#7C8AB3" : "#FFB3A3"}" stroke-width="3" stroke-linecap="round"/>`;
    return `<g class="eyes" fill="#9FE8FF"><rect x="30" y="${y - 5}" width="5.500" height="10" rx="2.700"/><rect x="44.500" y="${y - 5}" width="5.500" height="10" rx="2.700"/></g>`;
  }
  g.ART = { C, av(id, m) { const c = C[id], [y, f] = B[id], u = "g" + (++n); return `<svg class="av ${m || "on"}" viewBox="0 0 80 80" aria-hidden="true" style="--c:${c}"><defs><linearGradient id="${u}" x1="0" y1="0" x2=".7" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="${c}" stop-opacity=".42"/></linearGradient></defs><g>${f(c).replace("url(#G)", "#fff").replace(/(<[^>]*fill=")#fff("[^>]*>)/, (a) => a + a.replace('fill="#fff"', `fill="url(#${u})"`))}<rect x="21" y="${y - 10}" width="38" height="20" rx="10" fill="#0B1640"/>${eyes(m, y)}</g></svg>`; },
    mark: `<svg class="mark" viewBox="0 0 40 32" aria-hidden="true"><path d="M13 2h9L11 30H2z" fill="#0B1640"/><path d="M29 2h9L27 30h-9z" fill="#2F5BFF"/><path d="M15 18.500h11l-2 5H13z" fill="#5CC8F2"/></svg>` };
})(window);
