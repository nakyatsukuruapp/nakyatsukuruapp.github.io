/* ----- 図鑑の画面。host に3Dの地図と一覧を作る -----
   conf: title sub name yaw yawS pitch items[{id,name,one,text,c,x,z,w,d,h,draw(g,o,t),link}] back(g,t,see) story{btn,steps} */
function zukan(host, conf) {
  const I = conf.items, N = I.length; /* 場所を決めていない模型は、曲がった一本道に並べる */
  I.forEach((i, n) => { i.w ??= 2.6; i.d ??= 2.6; i.h ??= 2; if (i.x == null) { i.x = I.slice(0, n).reduce((a, b) => a + b.w + .55, 0); i.z = n % 2 ? 1.15 : -1.15; } }); const way = I[0].w && !conf.back;
  if (way) conf.back = (g, t, on) => I.forEach((i, n) => { const j = I[n + 1]; if (j && on(i.id) && on(j.id)) { toy.road(g, [i.x, i.z], [j.x, j.z], .8); toy.flow(g, [[i.x, 0, i.z], [j.x, 0, j.z]], t && t + n * 900, 2, conf.ball || '#FF8A1F', 2600, .14); } }); let sel = null, story = null, pop = {}, op = {}; I.forEach(i => { pop[i.id] = 1; op[i.id] = 0; });
  if (host.clientWidth && host.clientWidth < 860) host.classList.add('col');
  host.innerHTML = `<div class="zkv"><canvas tabindex="0" role="img" aria-label="${conf.name}。同じ説明は一覧のボタンから読めます"></canvas><div class="tags"></div><div class="zkh"><p class="zkt">${conf.title}</p><p>${conf.sub || '模型を押すと、近付いて中が見えます。横になぞると回ります。'}</p></div>
    <div class="zkb" role="group" aria-label="3Dの図の向き"><button type="button" aria-label="左へ回す">←</button><button type="button" aria-label="右へ回す">→</button><button type="button" aria-label="大きくする">＋</button><button type="button" aria-label="小さくする">－</button><button type="button">上から</button><button type="button">戻す</button></div></div><div class="zkp" aria-live="polite"></div>`;
  const pn = host.querySelector('.zkp'), vis = i => !story || story.see.includes(i.id);
  let last = 0;
  const box = i => [i.x - (i.w || 2.6) / 2, i.x + (i.w || 2.6) / 2, i.h || 2.2, i.z - (i.d || 2.6) / 2, i.z + (i.d || 2.6) / 2];
  const all = () => I.filter(vis).map(box);
  const E = J3D(host.querySelector('canvas'), {bg: conf.bg, yaw: conf.yaw ?? (way ? .3 : .55), yawS: conf.yawS ?? (way ? 1.2 : undefined), pitch: conf.pitch ?? (way ? .62 : .72), tags: host.querySelector('.tags'), box: all, pad: s => s ? [.17, .03, .14, .03] : [.15, .03, .1, .03], live: () => !E.still, tap: id => pick(id),
    scene(g, now) {
      const dt = Math.min(60, now - last), s = E && E.still; last = now; const t = s ? 0 : now, go = (v, to, k) => s ? to : Math.abs(to - v) < .004 ? to : v + (to - v) * Math.min(1, dt / k);
      conf.back && conf.back(g, t, id => pop[id] > .6);
      I.forEach((i, n) => { pop[i.id] = go(pop[i.id], vis(i) ? 1 : 0, 170); op[i.id] = go(op[i.id], sel === i.id ? 1 : 0, 260); const p = pop[i.id]; if (p < .02) return;
        g.in(i.x, 0, i.z, () => { toy.tile(g, i.w || 2.6, i.d || 2.6, i.c); g.in(0, .16, 0, () => i.draw(g, op[i.id], t)); g.hit(i.id, 0, 0, 0, i.w || 2.6, (i.h || 2.2), i.d || 2.6); if (!sel) g.tag(i.id, i.tx || 0, (i.h || 2.2) + .12, i.tz || 0, `<i style="background:${i.c}">${n + 1}</i>${i.name}`); }, {s: p}); });
    }});
  if (!E) { host.querySelector('.zkv').innerHTML = '<p class="zkn">このブラウザでは3Dの図を表示できません。説明は、一覧から読めます。</p>'; }
  const eng = E || {aim() {}, reset() {}, kick() {}, turn() {}, size() {}, top() {}};
  const row = (i, n) => `<li><button type="button" class="zki" data-id="${i.id}"><i style="background:${i.c}">${n + 1}</i><span><b>${i.name}</b><small>${i.one}</small></span><em aria-hidden="true">›</em></button></li>`;
  const list = () => { pn.innerHTML = (conf.story ? `<button type="button" class="zks">▶ ${conf.story.btn}</button>` : '') + `<p class="zkc">押して開く模型</p><ul>${I.map(row).join('')}</ul>`; if (conf.story) pn.querySelector('.zks').onclick = begin; pn.querySelectorAll('.zki').forEach(b => b.onclick = () => pick(b.dataset.id)); };
  const pick = id => { if (story) return; const i = I.find(x => x.id === id); if (!i) return; if (sel === id) return show(null); show(i); };
  const show = i => { sel = i ? i.id : null; host.classList.toggle('near', !!i); if (!i) { list(); eng.reset(); return; } const n = I.indexOf(i), L = I.length; eng.reset(); const b = box(i); eng.aim([b[0] - .2, b[1] + .2, b[2] + (i.up || .5), b[3], b[4] + (i.out || .4)], {yaw: i.yaw ?? .5, pitch: i.pitch ?? .42});
    pn.innerHTML = `<button type="button" class="zkl">‹ 一覧へ</button><p class="zkd"><i style="background:${i.c}">${n + 1}</i><b>${i.name}</b></p><p class="zk1">${i.one}</p>${i.text}${i.link ? `<p><button type="button" class="chip zkg">${i.link[0]}</button></p>` : ''}<div class="zkm"><button type="button" class="chip">‹ ${I[(n + L - 1) % L].name}</button><button type="button" class="chip">${I[(n + 1) % L].name} ›</button></div>`;
    pn.querySelector('.zkl').onclick = () => show(null); const m = pn.querySelectorAll('.zkm button'); m[0].onclick = () => show(I[(n + L - 1) % L]); m[1].onclick = () => show(I[(n + 1) % L]); if (i.link) pn.querySelector('.zkg').onclick = typeof i.link[1] === 'function' ? i.link[1] : () => { const b = document.getElementById(i.link[1]); b.click(); b.scrollIntoView({behavior: eng.still ? 'auto' : 'smooth', block: 'start'}); }; };
  /* 物語：困りごとに合う対策を選ぶと、模型が増える */
  const begin = () => { sel = null; host.classList.remove('near'); story = {n: 0, see: [...conf.story.start]}; step(); }, quit = () => { story = null; list(); eng.reset(); };
  const step = () => { const S = conf.story.steps, s = S[story.n]; eng.reset(); if (!s) { pn.innerHTML = `<p class="zkc">最後まで進みました</p>${conf.story.end}<button type="button" class="zks">一覧へ戻る</button>`; pn.querySelector('.zks').onclick = quit; return; }
    pn.innerHTML = `<button type="button" class="zkl">‹ やめる</button><p class="zkc">場面 ${story.n + 1} / ${S.length}</p><p class="zkq">${s.q}</p>${s.text}<div class="zko">${s.opts.map((o, k) => `<button type="button" class="chip" data-k="${k}">${o[0]}</button>`).join('')}</div><div class="zkr"></div>`; pn.querySelector('.zkl').onclick = quit;
    pn.querySelectorAll('.zko button').forEach(b => b.onclick = () => { const o = s.opts[b.dataset.k], r = pn.querySelector('.zkr'); r.className = 'zkr ' + (o[1] ? 'ok' : 'ng'); r.innerHTML = `<p><b>${o[1] ? '正解です。' : 'もう一度考えましょう。'}</b>${o[2]}</p>`; if (o[1]) { pn.querySelectorAll('.zko button').forEach(x => x.disabled = true); b.classList.add('hit'); story.see.push(...s.add); eng.reset(); const n = document.createElement('button'); n.type = 'button'; n.className = 'zks'; n.textContent = story.n + 1 < S.length ? '次の場面へ' : 'まとめを見る'; n.onclick = () => { story.n++; step(); }; r.append(n); } }); };
  const act = [() => eng.turn(-.45), () => eng.turn(.45), () => eng.size(1.25), () => eng.size(.8), () => eng.top(), () => show(sel && !story ? I.find(i => i.id === sel) : null)]; host.querySelectorAll('.zkb button').forEach((b, k) => b.onclick = () => k === 5 && story ? eng.reset() : act[k]());
  list(); return {show: id => show(I.find(i => i.id === id)), eng};
}
/* ===== j3d:end ===== */
