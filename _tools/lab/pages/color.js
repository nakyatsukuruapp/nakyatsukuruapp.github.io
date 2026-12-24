/* 色の箱：赤・緑・青を3つの方向に取った立方体の中で、色を探す */
function labColor(host) {
  host.className = 'lab lc';
  host.innerHTML = `<div class="lv"><canvas tabindex="0" role="img" aria-label="赤・緑・青を3つの方向に取った色の立方体"></canvas><div class="tags"></div></div><div class="lp">
    <p class="ask">「探す色」は、箱のどこにあるでしょうか</p><div class="sw"><span class="a"><small>探す色</small></span><span class="b"><small>今の色</small></span></div>
    <label class="sl" style="--c:#D93025">赤<input type="range" min="0" max="255" step="5"><output></output></label><label class="sl" style="--c:#1E8E3E">緑<input type="range" min="0" max="255" step="5"><output></output></label><label class="sl" style="--c:#1A5FE0">青<input type="range" min="0" max="255" step="5"><output></output></label>
    <div class="row"><button class="go" id="lcA">答え合わせ</button><button id="lcN">別の色</button></div><p class="say" aria-live="polite"></p>
    <hr><p><b>1つの色を何段階で表すと、何色作れるでしょうか</b></p><div class="row seg"><button data-n="2">2段階</button><button data-n="4">4段階</button><button data-n="6">6段階</button><button data-n="8">8段階</button></div><p class="cnt"></p><div class="row"><button id="lcG" aria-pressed="false">灰色だけ残す</button></div><p class="sm gy"></p></div>`;
  const q = s => host.querySelector(s), R = [...host.querySelectorAll('input')], O = [...host.querySelectorAll('output')], hex = c => '#' + c.map(v => Math.round(v).toString(16).padStart(2, '0')).join('');
  const T = [['橙色', [255, 140, 0]], ['水色', [120, 200, 240]], ['桃色', [245, 150, 180]], ['黄緑', [150, 210, 50]], ['紺色', [20, 40, 110]], ['茶色', [130, 75, 35]], ['紫', [130, 60, 180]], ['黄色', [255, 230, 0]]];
  let k = 0, v = [130, 130, 130], n = 4, gray = false, open = false; const S = 3.2, at = c => [c[0] / 255 * S - S / 2, .5 + c[1] / 255 * S, S / 2 - c[2] / 255 * S];
  const E = J3D(q('canvas'), {yaw: .62, pitch: .36, tags: q('.tags'), box: () => [-S / 2 - .5, S / 2 + .5, S + 1, -S / 2 - .5, S / 2 + .5], pad: () => [.06, .05, .06, .05],
    scene(g) {
      const L = [[[0, 0, 0], [255, 0, 0], '#D93025'], [[0, 0, 0], [0, 255, 0], '#1E8E3E'], [[0, 0, 0], [0, 0, 255], '#1A5FE0']]; L.forEach(([a, b, c]) => g.bar(at(a).map((x, i) => x - [.0, 0, 0][i]), at(b), .06, c));
      const w = Math.min(.42, S / n * .34);
      for (let r = 0; r < n; r++) for (let u = 0; u < n; u++) for (let b = 0; b < n; b++) { if (gray && (r !== u || u !== b)) continue; const c = [r, u, b].map(x => x / (n - 1) * 255), p = at(c), near = Math.hypot(...p.map((x, i) => x - at(v)[i])) < .38; g.vox(p[0], p[1] - w / 2, p[2], near ? w * .5 : w, near ? w * .5 : w, near ? w * .5 : w, hex(c), {r: w * .12, g: .55}); }
      const p = at(v), f = at([v[0], 0, v[2]]); g.ball(...p, .3, hex(v), {g: .5}); g.ring(p[0], p[1], p[2], .36, .05, '#FFFFFF', {g: 1}); g.bar(p, f, .04, '#17181C'); g.bar(f, at([0, 0, v[2]]), .04, '#17181C'); g.bar(f, at([v[0], 0, 0]), .04, '#17181C');
      if (open) { const a = at(T[k][1]); g.ball(...a, .24, hex(T[k][1]), {g: .5}); g.bar(p, a, .06, '#FFFFFF', {g: 1}); g.tag('ans', a[0], a[1] + .4, a[2], T[k][0] + 'はここ', 'ok'); }
      const m = (id, c, s, d) => { const a = at(c); g.tag(id, a[0] + d[0], a[1] + d[1], a[2] + d[2], s, ''); }; m('r', [255, 0, 0], '赤が強い', [.3, 0, 0]); m('g', [0, 255, 0], '緑が強い', [0, .35, 0]); m('b', [0, 0, 255], '青が強い', [-.55, .25, 0]);
      if (gray) { m('k', [0, 0, 0], '黒', [0, .3, .1]); m('w', [255, 255, 255], '白', [0, .4, 0]); }
    }});
  const show = () => { O.forEach((o, i) => o.textContent = v[i]); q('.a').style.background = hex(T[k][1]); q('.b').style.background = hex(v); q('.a').style.color = q('.b').style.color = '#fff'; host.querySelectorAll('.seg button').forEach(b => b.setAttribute('aria-pressed', +b.dataset.n === n));
    q('.cnt').innerHTML = `${n}×${n}×${n}＝<span class="num">${n ** 3}色</span><br><span class="sm">多くの画面は1色256段階なので、256×256×256＝約1,677万色です。</span>`; q('#lcG').setAttribute('aria-pressed', gray); q('.gy').textContent = gray ? '黒から白までの、斜めの一直線だけが残りました。赤・緑・青が同じ強さの所が、灰色です。' : ''; E && E.kick(); };
  R.forEach((r, i) => { r.value = v[i]; r.oninput = () => { v[i] = +r.value; if (open) { open = false; q('.say').textContent = ''; } show(); }; });
  q('#lcA').onclick = () => { const d = T[k][1].map((t, i) => t - v[i]), D = Math.hypot(...d), s = q('.say'); open = true; const ok = D < 55; s.className = 'say ' + (ok ? 'ok' : 'ng');
    const w = d.map((x, i) => [Math.abs(x), '赤緑青'[i] + (x > 0 ? 'をもっと強く' : 'をもっと弱く')]).sort((a, b) => b[0] - a[0]).filter(x => x[0] > 25).slice(0, 2).map(x => x[1]); s.innerHTML = ok ? `<b>見付けました。</b>${T[k][0]}は、赤${T[k][1][0]}・緑${T[k][1][1]}・青${T[k][1][2]}の位置にあります。` : `<b>まだ離れています。</b>${w.join('、')}すると近付きます。白い線が、正解までの道のりです。`; show(); };
  q('#lcN').onclick = () => { k = (k + 1) % T.length; open = false; q('.say').className = 'say'; q('.say').textContent = ''; show(); };
  host.querySelectorAll('.seg button').forEach(b => b.onclick = () => { n = +b.dataset.n; show(); }); q('#lcG').onclick = () => { gray = !gray; if (gray && n < 6) n = 8; show(); }; show();
}
