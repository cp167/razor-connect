/* Decides who speaks. Pure functions, so the page and the tests use the same code. */
(function (g) {
  const inr = n => "₹" + n.toLocaleString("en-IN");
  function fresh() { return { on: { cod: 1, sub: 1, cart: 1, fb: 1, disp: 1, rto: 1, cash: 1 }, pause: 0, mess: 1, order: ["cod", "sub", "cart", "fb"], limit: 2, notes: 1, links: { stop: 1, dispute: 1, refund: 1, address: 1, cash: 1 }, cap: { cod: 20, sub: 20, cart: 20, fb: 20 }, auto: { cod: 0, sub: 0, cart: 0, fb: 0 }, added: [], said: {}, ans: {}, goal: "orders", free: "all", over: {}, ok: {}, edit: {}, sent: {}, learned: [], log: [["09:58", "Four agents asked to contact 13 customers"], ["09:59", "Razor Connect made today's plan"]] }; }
  const name = (id) => [...g.SB.agents, ...g.SB.store].find(a => a.id === id).n;
  const linkOn = (S, l) => { const k = g.SB.links.find(x => x.id === l); return S.links[l] && (!k.need || S.on[k.need]); };
  function score(S, r) { const i = S.order.indexOf(r.a); return (S.order.length - i) * 12 + Math.min(30, r.amt / 200) + (r.due <= 6 ? 25 : r.due <= 12 ? 18 : r.due <= 24 ? 8 : 0); }
  function because(S, r) { const p = []; const i = S.order.indexOf(r.a); p.push(i === 0 ? "It's first on your list" : "It's number " + (i + 1) + " on your list"); if (r.amt) p.push(inr(r.amt) + " is at stake"); if (r.due <= 12) p.push("it matters in the next " + r.due + " hours"); return (p.length > 1 ? p.slice(0, -1).join(", ") + " and " + p[p.length - 1] : p[0]) + "."; }
  const STOP = /\b(stop|unsubscribe|opt ?out|leave me alone|(do not|don'?t|never) (contact|message|text) me)\b/i;
  // What we know from the customer's own words: typed in the demo, or in the sample data
  const heard = (S, c) => S.said[c.id] || { t: c.note, read: c.read, fx: c.fx, ch: c.ch };
  const stopped = (S, c) => !!c.stop || (S.said[c.id] && STOP.test(S.said[c.id].t));
  function decide(S, c) {
    const H = heard(S, c), rows = c.req.filter(r => S.on[r.a] && !S.pause).map(r => ({ r, s: "", why: "", score: score(S, r) }));
    const set = (x, s, why) => { if (!x.s) { x.s = s; x.why = why; } };
    if (stopped(S, c)) rows.forEach(x => set(x, "stop", "Asked us to stop. No agent can contact them again."));
    const ov = S.over[c.id];
    if (ov && !stopped(S, c)) { rows.forEach(x => x.r.a === ov ? set(x, "go", "You chose this.") : set(x, "wait", ov === "none" ? "You chose to send nothing today." : "You put " + name(ov) + " first.")); }
    if (c.dispute && linkOn(S, "dispute")) rows.forEach(x => ["cart", "fb"].includes(x.r.a) && set(x, "stop", "Dispute Responder says a " + inr(c.dispute) + " dispute is open."));
    if (c.refund && linkOn(S, "refund")) rows.forEach(x => ["cart", "fb"].includes(x.r.a) && set(x, "wait", "A " + inr(c.refund) + " refund hasn't reached the customer yet."));
    if (H.fx && S.notes) {
      const ans = S.ans[c.id]; let asked = 0;
      rows.forEach(x => { const f = H.fx[x.r.a] || H.fx["*"]; if (!f || x.s || f[0] === "go") return; if (f[0] !== "ask") return set(x, f[0], f[1]); if (asked++ || ans === "again") return; set(x, ans === "yes" ? "done" : "ask", ans === "yes" ? "You said the reply was a yes." : f[1]); });
      const q = rows.find(x => x.s === "ask" || x.s === "done"); if (q) rows.forEach(x => set(x, "wait", q.s === "ask" ? "Waits until you answer." : "Can follow up tomorrow."));
    }
    const open = rows.filter(x => !x.s).sort((a, b) => b.score - a.score);
    open.forEach((x, i) => {
      if (c.seen >= S.limit && !(x.r.due <= 12)) return set(x, "wait", "Already contacted " + c.seen + (c.seen === 1 ? " time" : " times") + " this week. Your limit is " + S.limit + ".");
      const lead = rows.find(y => y.s === "go");
      if (lead) return set(x, "wait", "Waits until " + name(lead.r.a) + " gets a reply.");
      set(x, "go", because(S, x.r));
    });
    return { c, rows: rows.sort((a, b) => (RANK[a.s] - RANK[b.s]) || b.score - a.score) };
  }
  const RANK = { ask: 0, go: 0, done: 0, wait: 1, stop: 2 };
  function plan(S) {
    const P = g.SB.customers.map(c => decide(S, c));
    S.order.forEach(a => { P.map(p => p.rows.find(x => x.s === "go" && x.r.a === a)).filter(Boolean).sort((x, y) => y.score - x.score).slice(S.cap[a]).forEach(x => { if (x.why !== "You chose this.") { x.s = "wait"; x.why = "This agent has reached its limit of " + S.cap[a] + " a day."; } }); });
    P.forEach(p => { p.go = p.rows.find(x => x.s === "go"); p.ask = p.rows.find(x => x.s === "ask"); p.done = p.rows.find(x => x.s === "done"); p.clash = p.rows.length > 1; });
    return P;
  }
  function message(S, p) { if (!p.go) return ""; if (S.edit[p.c.id] && S.edit[p.c.id].a === p.go.r.a) return S.edit[p.c.id].t; let m = p.go.r.msg; if (p.go.r.a === "cod") { if (p.c.address && linkOn(S, "address")) m += " We're missing your house number, could you send it?"; if (linkOn(S, "cash")) m += " You can also pay online now."; } return m; }
  // Three ways to run the same morning
  const BASE = { cod: .7, sub: .4, cart: .1, fb: 0 };
  function compare(S, A = { dull: 25, leave: 4, worth: 1500, mix: 10 }) {
    const C = g.SB.customers, P = plan(S), dead = c => stopped(S, c);
    const against = (c, r) => { const H = heard(S, c), f = H.fx && (H.fx[r.a] || H.fx["*"]); return (f && f[0] !== "go") || (c.dispute && ["cart", "fb"].includes(r.a)) || (c.refund && ["cart", "fb"].includes(r.a)); };
    const run = (pick, later) => { const o = { sent: 0, twice: 0, missed: 0, amt: 0, bad: 0, won: 0, lost: 0 }; C.forEach(c => {
      const live = dead(c) ? [] : c.req.filter(r => S.on[r.a] && !S.pause), s = pick(c, live); o.sent += s.length; if (s.length > 1) o.twice++;
      let stay = 1; s.forEach((r, k) => { const no = against(c, r); if (no) o.bad++; o.won += r.amt * BASE[r.a] * Math.pow(1 - A.dull / 100, s.length - 1) * (no ? .2 : 1); stay *= 1 - Math.min(1, ((k ? 1 : 0) + (no ? 1 : 0)) * A.leave / 100); });
      if (later) later(c, live, s).forEach(r => o.won += r.amt * BASE[r.a] * stay * .9);
      o.lost += 1 - stay; live.forEach(r => { if (r.due <= 12 && !against(c, r) && !s.includes(r)) { o.missed++; o.amt += r.amt; } }); }); o.net = o.won - o.lost * A.worth; return o; };
    const row = c => P.find(p => p.c === c);
    return { none: run((c, l) => l), cap: run((c, l) => c.seen ? [] : l.slice().sort((a, b) => a.at - b.at).slice(0, 1)),
      sb: run(c => row(c).go ? [row(c).go.r] : [], (c, l) => row(c).rows.filter(x => x.s === "wait" && !/opt|complain|Nothing|nothing/.test(x.why) && c.seen < 3 || x.s === "ask" || x.s === "done").map(x => x.r)) };
  }
  // Extra money for every 1,000 customers contacted. Only the ones several agents want make a difference.
  function gain(S, A) { const c = compare(S, A), n = Math.max(1, c.none.twice), per = (c.sb.net - c.none.net) / n, k = 10 * A.mix; return { per, money: per * k, stay: (c.none.lost - c.sb.lost) / n * k, c }; }
  g.CORE = { gain, heard, stopped, STOP, BASE, inr, fresh, name, plan, message, compare, linkOn, score };
})(typeof window !== "undefined" ? window : globalThis);
