/* ===== j3d:start 触れる3Dの図（WebGL2。外部の部品なし） =====
   角の丸い箱・円柱・玉だけを組み合わせて、机の上の模型のように描く。全ページ共通の部品なので、直す時は全ページをそろえる */
const J3D = (() => {
const VS = `#version 300 es
precision highp float; in vec3 s,n; in vec4 a,b,q,c; uniform mat4 M,L; out vec3 w,m; out vec4 k,l;
vec3 rot(vec3 p){return p+2.*cross(q.xyz,cross(q.xyz,p)+q.w*p);}
void main(){vec3 p=s*(b.xyz-a.w)+n*a.w; float t=(p.y+b.y)/max(2.*b.y,1e-4); p.xz*=mix(1.,b.w,t); vec3 u=n; u.y+=(1.-b.w)*b.x/max(2.*b.y,1e-4)*length(n.xz);
w=rot(p)+a.xyz; m=rot(normalize(u)); k=c; l=L*vec4(w,1.); gl_Position=M*vec4(w,1.);}`;
const FS = `#version 300 es
precision highp float; precision highp sampler2DShadow; in vec3 w,m; in vec4 k,l; uniform sampler2DShadow S; uniform vec3 E,B; uniform float G; out vec4 o;
const vec3 D=vec3(-.46,.76,.46);
float sh(float bias){vec3 p=l.xyz/l.w*.5+.5; if(p.x<0.||p.y<0.||p.x>1.||p.y>1.)return 1.; float r=0.; for(int i=-2;i<=2;i++)for(int j=-2;j<=2;j++)r+=texture(S,vec3(p.xy+vec2(i,j)*.0015,p.z-bias)); return r/25.;}
void main(){ if(G>.5){float f=sh(.0012); o=vec4(B*mix(.72,1.,f),1.); return;}
vec3 N=normalize(m),d=normalize(D),V=normalize(E-w),H=normalize(d+V); float t=max(dot(N,d),0.),f=t>0.?sh(.0016+.003*(1.-t)):0.; vec3 c=pow(k.rgb,vec3(2.2));
float ao=.74+.26*smoothstep(0.,.55,w.y); vec3 r=c*(mix(vec3(.36,.33,.32),vec3(.60,.62,.68),.5+.5*N.y)*ao+vec3(1.,.95,.87)*.86*t*f)+vec3(.16)*pow(max(dot(N,H),0.),40.)*f; r=mix(r,c*1.25,k.a); o=vec4(pow(min(r,1.),vec3(1./2.2)),1.);}`;
const DS = `#version 300 es
precision mediump float; void main(){}`;
const rgb = {}, col = h => rgb[h] ||= [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255);
const qm = (a, b) => [a[3] * b[0] + a[0] * b[3] + a[1] * b[2] - a[2] * b[1], a[3] * b[1] - a[0] * b[2] + a[1] * b[3] + a[2] * b[0], a[3] * b[2] + a[0] * b[1] - a[1] * b[0] + a[2] * b[3], a[3] * b[3] - a[0] * b[0] - a[1] * b[1] - a[2] * b[2]];
const qv = (q, v) => { const [x, y, z, w] = q, a = y * v[2] - z * v[1] + w * v[0], b = z * v[0] - x * v[2] + w * v[1], c = x * v[1] - y * v[0] + w * v[2]; return [v[0] + 2 * (y * c - z * b), v[1] + 2 * (z * a - x * c), v[2] + 2 * (x * b - y * a)]; };
const qe = (x = 0, y = 0, z = 0) => { let q = [0, Math.sin(y / 2), 0, Math.cos(y / 2)]; if (x) q = qm(q, [Math.sin(x / 2), 0, 0, Math.cos(x / 2)]); if (z) q = qm(q, [0, 0, Math.sin(z / 2), Math.cos(z / 2)]); return q; };
const mul = (a, b) => { const o = new Float32Array(16); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { let s = 0; for (let k = 0; k < 4; k++) s += a[k * 4 + j] * b[i * 4 + k]; o[i * 4 + j] = s; } return o; };
const nrm = v => { const l = Math.hypot(...v) || 1; return v.map(x => x / l); }, crs = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const look = (e, f) => { const u = [0, 1, 0], z = nrm(e.map((v, i) => v - f[i])), x = nrm(crs(u, z)), y = crs(z, x); return {m: new Float32Array([x[0], y[0], z[0], 0, x[1], y[1], z[1], 0, x[2], y[2], z[2], 0, -dot(x, e), -dot(y, e), -dot(z, e), 1]), x, y, z}; };
/* 形のもと。s＝角の向き、n＝面の向き */
function shape(round, lite) {
  const K = round ? 7 : lite ? 1 : 4, N = round ? 36 : 4 * (K + 1), v = [], ix = [], lon = [];
  for (let j = 0; j < N; j++) if (round) { const t = j / N * 2 * Math.PI; lon.push([Math.cos(t), Math.sin(t), Math.cos(t), Math.sin(t)]); } else { const Q = Math.floor(j / (K + 1)), t = (Q + (j % (K + 1)) / K) * Math.PI / 2, m = (Q + .5) * Math.PI / 2; lon.push([Math.cos(t), Math.sin(t), Math.sign(Math.cos(m)), Math.sign(Math.sin(m))]); }
  const R = 2 * (K + 1);
  for (let i = 0; i < R; i++) { const up = i > K, f = ((i % (K + 1)) / K - (up ? 0 : 1)) * Math.PI / 2; for (const [c, s, a, b] of lon) v.push(a, up ? 1 : -1, b, c * Math.cos(f), Math.sin(f), s * Math.cos(f)); }
  for (let i = 0; i < R - 1; i++) for (let j = 0; j < N; j++) { const a = i * N + j, b = i * N + (j + 1) % N; ix.push(a, a + N, b, b, a + N, b + N); }
  for (const i of [0, R - 1]) { const c = v.length / 6; v.push(0, i ? 1 : -1, 0, 0, i ? 1 : -1, 0); for (let j = 0; j < N; j++) { const a = i * N + j, b = i * N + (j + 1) % N; i ? ix.push(a, c, b) : ix.push(b, c, a); } }
  return [new Float32Array(v), new Uint16Array(ix)];
}
return function J3D(cv, o) {
  const gl = cv.getContext('webgl2', {antialias: true, alpha: false, powerPreference: 'low-power'}); if (!gl) { cv.parentNode.insertAdjacentHTML('beforeend', '<p style="position:absolute;inset:0;margin:auto;height:4em;padding:0 20px;text-align:center">このブラウザでは3Dの図を表示できません。下の操作と説明は使えます。</p>'); const f = () => {}; return {kick: f, turn: f, size: f, aim: f, reset: f, top: f, goal: {yaw: 0, pitch: .5}, still: true}; }
  const prog = fs => { const p = gl.createProgram(); for (const [t, s] of [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, fs]]) { const h = gl.createShader(t); gl.shaderSource(h, s); gl.compileShader(h); gl.attachShader(p, h); } ['s', 'n', 'a', 'b', 'q', 'c'].forEach((n, i) => gl.bindAttribLocation(p, i, n)); gl.linkProgram(p); return p; };
  let P, PD, U, UD, kinds, tex, fb; const SZ = 2048;
  const init = () => {
    P = prog(FS); PD = prog(DS); U = n => gl.getUniformLocation(P, n); UD = n => gl.getUniformLocation(PD, n);
    kinds = [shape(0), shape(1), shape(0, 1)].map(([v, ix]) => { const a = gl.createVertexArray(); gl.bindVertexArray(a); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, v, gl.STATIC_DRAW); [0, 1].forEach(i => { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, 3, gl.FLOAT, false, 24, i * 12); }); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, ix, gl.STATIC_DRAW); const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); for (let i = 0; i < 4; i++) { gl.enableVertexAttribArray(2 + i); gl.vertexAttribPointer(2 + i, 4, gl.FLOAT, false, 64, i * 16); gl.vertexAttribDivisor(2 + i, 1); } return {a, b, n: ix.length, d: new Float32Array(16 * 256), c: 0}; });
    tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tex); gl.texStorage2D(gl.TEXTURE_2D, 1, gl.DEPTH_COMPONENT24, SZ, SZ); for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE], [gl.TEXTURE_COMPARE_FUNC, gl.LEQUAL]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
    fb = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, fb); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, tex, 0); gl.drawBuffers([gl.NONE]); gl.readBuffer(gl.NONE); gl.enable(gl.DEPTH_TEST); gl.enable(gl.CULL_FACE);
  };
  init(); cv.addEventListener('webglcontextlost', e => e.preventDefault()); cv.addEventListener('webglcontextrestored', () => { init(); kick(); });
  /* ----- 部品を置く命令。y は底の高さ ----- */
  let T = {p: [0, 0, 0], q: [0, 0, 0, 1], s: 1}; const st = []; let hits = [], tags = [];
  const wpt = p => { const v = qv(T.q, p.map(x => x * T.s)); return v.map((x, i) => x + T.p[i]); };
  const put = (k, x, y, z, hx, hy, hz, c, e = {}) => {
    const K = kinds[k]; if (K.c * 16 >= K.d.length) { const n = new Float32Array(K.d.length * 2); n.set(K.d); K.d = n; }
    const s = T.s, r = Math.min(e.r ?? .06, hx, hy, hz), p = wpt([x, y, z]), q = e.rx || e.ry || e.rz ? qm(T.q, qe(e.rx, e.ry, e.rz)) : T.q, C = col(c); K.d.set([p[0], p[1], p[2], r * s, hx * s, hy * s, hz * s, e.t ?? 1, q[0], q[1], q[2], q[3], C[0], C[1], C[2], e.g || 0], K.c++ * 16);
  };
  const g = {
    box: (x, y, z, w, h, d, c, e) => put(0, x, y + h / 2, z, w / 2, h / 2, d / 2, c, e),
    cyl: (x, y, z, R, h, c, e) => put(1, x, y + h / 2, z, R, h / 2, R, c, e),
    vox: (x, y, z, w, h, d, c, e) => put(2, x, y + h / 2, z, w / 2, h / 2, d / 2, c, e),
    ball: (x, y, z, R, c, e) => put(R > .19 ? 1 : 0, x, y, z, R, R, R, c, {...e, r: R}),
    in(x, y, z, f, e = {}) { st.push(T); T = {p: wpt([x, y, z]), q: qm(T.q, qe(e.rx, e.ry, e.rz)), s: T.s * (e.s ?? 1)}; f(); T = st.pop(); },
    /* 2点をつなぐ棒 */
    bar(a, b, w, c, e) { const d = b.map((v, i) => v - a[i]), l = Math.hypot(...d); put(0, ...a.map((v, i) => v + d[i] / 2), w / 2, w / 2, l / 2, c, {r: w / 2, ...e, ry: Math.atan2(d[0], d[2]), rx: -Math.asin(d[1] / (l || 1))}); },
    ring(x, y, z, R, w, c, e) { for (let i = 0; i < 28; i++) { const t = i / 28 * 2 * Math.PI; put(0, x + R * Math.cos(t), y, z + R * Math.sin(t), w / 2, w / 2, R * .125, c, {r: w / 2, ry: -t, ...e}); } },
    tag(id, x, y, z, html, cls = '') { tags.push({id, p: wpt([x, y, z]), html, cls}); },
    hit(id, x, y, z, w, h, d) { const p = wpt([x, y, z]), s = T.s; hits.push([id, [p[0] - w / 2 * s, p[1], p[2] - d / 2 * s], [p[0] + w / 2 * s, p[1] + h * s, p[2] + d / 2 * s]]); }
  };
  /* ----- 見る向き ----- */
  const still = matchMedia('(prefers-reduced-motion:reduce)').matches, F = .42, cam = {yaw: null}, goal = {}, bg = col(o.bg || '#DAD8D4');
  let raf = 0, seen = false, idle = false, eye = [0, 0, 9], V = null, W = 1, H = 1, base = {}, zoom = 1, t0 = 0;
  const narrow = () => cv.clientWidth < 480;
  /* 箱 [x0,x1,h,z0,z1]（いくつでも）が全部入る位置を決める */
  const fit = (b, yaw, pitch, pad = o.pad(narrow())) => {
    const A = cv.clientWidth / Math.max(1, cv.clientHeight), tn = Math.tan(F / 2), d = [Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), Math.cos(yaw) * Math.cos(pitch)], L = look(d, [0, 0, 0]); let r = 1e9, l = -1e9, u = 1e9, v = -1e9; const ps = [];
    const B = Array.isArray(b[0]) ? b : [b]; for (const b of B) for (const x of [b[0], b[1]]) for (const y of [0, b[2]]) for (const z of [b[3], b[4]]) ps.push([x, y, z]); b = hull(B);
    let D = 5, c = [(b[0] + b[1]) / 2, b[2] / 2, (b[3] + b[4]) / 2];
    for (let i = 0; i < 9; i++) { r = u = 1e9; l = v = -1e9; for (const p of ps) { const q = p.map((e, j) => e - c[j]), z = D - dot(q, L.z), X = dot(q, L.x) / z / tn / A, Y = dot(q, L.y) / z / tn; r = Math.min(r, X); l = Math.max(l, X); u = Math.min(u, Y); v = Math.max(v, Y); }
      const sx = (l - r) / (2 - 2 * (pad[1] + pad[3])), sy = (v - u) / (2 - 2 * (pad[0] + pad[2])), k = Math.max(sx, sy), mx = ((r + l) / 2 - (pad[3] - pad[1]) * k) * D * tn * A, my = ((u + v) / 2 - (pad[2] - pad[0]) * k) * D * tn; c = c.map((e, j) => e + L.x[j] * mx + L.y[j] * my); D = Math.max(1, D * k); }
    return {D, x: c[0], y: c[1], z: c[2]};
  };
  const hull = L => Array.isArray(L[0]) ? [0, 1, 2, 3, 4].map(i => Math[i % 3 ? 'max' : 'min'](...L.map(b => b[i]))) : L;
  const paint = now => {
    const w = cv.clientWidth, h = cv.clientHeight, r = Math.min(2, devicePixelRatio || 1); if (!w || gl.isContextLost()) return; W = w; H = h;
    if (cv.width !== Math.round(w * r) || cv.height !== Math.round(h * r)) { cv.width = Math.round(w * r); cv.height = Math.round(h * r); }
    kinds.forEach(k => k.c = 0); hits = []; tags = []; o.scene(g, now, w);
    const f = [cam.x, cam.y, cam.z], D = cam.D / zoom; eye = [f[0] + Math.sin(cam.yaw) * Math.cos(cam.pitch) * D, f[1] + Math.sin(cam.pitch) * D, f[2] + Math.cos(cam.yaw) * Math.cos(cam.pitch) * D];
    V = look(eye, f); const n = Math.max(.3, D * .12), fa = D * 4 + 60, t = 1 / Math.tan(F / 2), A = w / h; const M = mul(new Float32Array([t / A, 0, 0, 0, 0, t, 0, 0, 0, 0, (fa + n) / (n - fa), -1, 0, 0, 2 * fa * n / (n - fa), 0]), V.m); V.M = M;
    const b = hull(o.box()), R = Math.hypot(b[1] - b[0], b[4] - b[3]) / 2 + b[2] * .7 + .6, c = [(b[0] + b[1]) / 2, 0, (b[3] + b[4]) / 2], q = look(c.map((v, i) => v + [-.46, .76, .46][i] * R * 3), c), L = mul(new Float32Array([1 / R, 0, 0, 0, 0, 1 / R, 0, 0, 0, 0, -1 / (R * 3), 0, 0, 0, -1, 1]), q.m);
    kinds.forEach(k => { gl.bindBuffer(gl.ARRAY_BUFFER, k.b); gl.bufferData(gl.ARRAY_BUFFER, k.d.subarray(0, k.c * 16), gl.DYNAMIC_DRAW); });
    const all = () => kinds.forEach(k => { if (k.c) { gl.bindVertexArray(k.a); gl.drawElementsInstanced(gl.TRIANGLES, k.n, gl.UNSIGNED_SHORT, 0, k.c); } });
    gl.bindFramebuffer(gl.FRAMEBUFFER, fb); gl.viewport(0, 0, SZ, SZ); gl.clear(gl.DEPTH_BUFFER_BIT); gl.useProgram(PD); gl.uniformMatrix4fv(UD('M'), false, L); gl.uniformMatrix4fv(UD('L'), false, L); all();
    gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, cv.width, cv.height); gl.clearColor(bg[0], bg[1], bg[2], 1); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.useProgram(P); gl.uniformMatrix4fv(U('M'), false, M); gl.uniformMatrix4fv(U('L'), false, L); gl.uniform3fv(U('E'), eye); gl.uniform3fv(U('B'), bg); gl.bindTexture(gl.TEXTURE_2D, tex); gl.uniform1f(U('G'), 0); all();
    /* 床 */ const k = kinds[0]; k.c = 0; T = {p: [0, 0, 0], q: [0, 0, 0, 1], s: 1}; g.box(c[0], -.4, c[2], R * 40, .4, R * 40, '#FFFFFF', {r: 0}); gl.bindBuffer(gl.ARRAY_BUFFER, k.b); gl.bufferData(gl.ARRAY_BUFFER, k.d.subarray(0, 16), gl.DYNAMIC_DRAW); gl.uniform1f(U('G'), 1); all1(k);
    if (o.tags) label(); if (o.after) o.after(scr, eye);
  };
  const all1 = k => { gl.bindVertexArray(k.a); gl.drawElementsInstanced(gl.TRIANGLES, k.n, gl.UNSIGNED_SHORT, 0, 1); };
  const scr = p => { const M = V.M, w = M[3] * p[0] + M[7] * p[1] + M[11] * p[2] + M[15]; return [((M[0] * p[0] + M[4] * p[1] + M[8] * p[2] + M[12]) / w * .5 + .5) * W, (.5 - (M[1] * p[0] + M[5] * p[1] + M[9] * p[2] + M[13]) / w * .5) * H]; };
  /* 名札。重なったら上へずらす */
  const els = new Map();
  const label = () => {
    const use = new Set(), done = [], sc = H / (goal.D / zoom) > 38; tags.map(t => ({...t, s: scr(t.p)})).sort((a, b) => b.s[1] - a.s[1]).forEach(t => {
      use.add(t.id); let e = els.get(t.id); if (!e) { e = document.createElement(o.tap ? 'button' : 'span'); if (o.tap) { e.type = 'button'; e.onclick = () => o.tap(t.id.split('/')[0]); } o.tags.append(e); els.set(t.id, e); }
      if (e.dataset.h !== t.html) { e.dataset.h = t.html; e.innerHTML = t.html; e.dataset.w = ''; } const cl = 'tg ' + t.cls + (sc ? '' : ' s'); if (e.className !== cl) { e.className = cl; e.dataset.w = ''; } if (!e.dataset.w) { e.dataset.w = e.offsetWidth; e.dataset.k = e.offsetHeight; }
      const w = +e.dataset.w, h = +e.dataset.k; const pl = t.cls[0] === 't'; let x = pl ? t.s[0] : Math.max(w / 2 + 2, Math.min(W - w / 2 - 2, t.s[0])), y = t.s[1] - (pl ? h / 2 : h); if (!pl) for (let i = 0; i < 6; i++) { const b = done.find(d => Math.abs(d[0] - x) < (d[2] + w) / 2 + 1 && y < d[1] + d[3] + 1 && y + h + 1 > d[1]); if (!b) break; y = b[1] - h - 2; }
      if (!pl) { y = Math.max(2, y); done.push([x, y, w, h]); } e.style.transform = `translate(${(x - w / 2).toFixed(1)}px,${y.toFixed(1)}px)`; e.style.visibility = t.s[1] < -30 || t.s[1] > H + h + 10 || t.s[0] < -40 || t.s[0] > W + 40 ? 'hidden' : '';
    }); for (const [k, e] of els) if (!use.has(k)) { e.remove(); els.delete(k); }
  };
  const home = () => ({yaw: narrow() && o.yawS != null ? o.yawS : o.yaw, pitch: narrow() && !o.fix ? Math.min(1, o.pitch + .12) : o.pitch});
  const aim = (b, h = {}) => { Object.assign(goal, home(), h); base = {b, h}; Object.assign(goal, fit(b, goal.yaw, goal.pitch)); kick(); };
  const refit = () => Object.assign(goal, fit(base.b, goal.yaw, goal.pitch));
  const loop = now => {
    raf = 0; if (!seen || !cv.clientWidth) return; if (idle && now - t0 < 30) return kick(); const dt = Math.min(50, now - (t0 || now)); t0 = now;
    if (cam.yaw === null) { aim(o.box()); Object.assign(cam, goal); if (!still) { cam.yaw += .6; cam.D *= 1.12; } } else if (cv.clientWidth !== W || cv.clientHeight !== H) refit();
    let move = false; const a = still ? 1 : 1 - Math.pow(.0022, dt / 1000 * 1.4); for (const k of ['yaw', 'pitch', 'D', 'x', 'y', 'z']) { const e = goal[k] - cam[k]; if (Math.abs(e) < .002) cam[k] = goal[k]; else { cam[k] += e * a; move = true; } }
    paint(now); idle = !move && !pts.size; if (move || (o.live && o.live())) kick(); else { t0 = 0; idle = false; }
  };
  const kick = () => { raf ||= requestAnimationFrame(loop); };
  new IntersectionObserver(e => { seen = e[e.length - 1].isIntersecting; if (seen) kick(); }).observe(cv); new ResizeObserver(() => kick()).observe(cv);
  const turn = (dy, dp = 0) => { goal.yaw += dy; goal.pitch = Math.max(.12, Math.min(1.5, goal.pitch + dp)); refit(); kick(); }, size = k => { zoom = Math.max(.6, Math.min(3.5, zoom * k)); kick(); };
  cv.addEventListener('keydown', e => { const k = {ArrowLeft: [-.3, 0], ArrowRight: [.3, 0], ArrowUp: [0, .15], ArrowDown: [0, -.15]}[e.key]; if (k) turn(...k); else if (e.key === '+') size(1.25); else if (e.key === '-') size(.8); else return; e.preventDefault(); });
  /* 横になぞると回る。スマホの縦なぞりはページのスクロールに残す。2本指で大きさを変える */
  const pts = new Map(); let far = 0, pin = 0; const up = e => { pts.delete(e.pointerId); pin = 0; };
  cv.addEventListener('pointerdown', e => { pts.set(e.pointerId, [e.clientX, e.clientY]); if (pts.size === 1) far = 0; pin = 0; if (e.pointerType === 'mouse') cv.setPointerCapture(e.pointerId); });
  cv.addEventListener('pointermove', e => { const p = pts.get(e.pointerId); if (!p) return; const dx = e.clientX - p[0], dy = e.clientY - p[1]; pts.set(e.pointerId, [e.clientX, e.clientY]);
    if (pts.size > 1) { const [a, b] = [...pts.values()], n = Math.hypot(a[0] - b[0], a[1] - b[1]); if (pin) size(n / pin); pin = n; far = 99; } else { far += Math.abs(dx) + Math.abs(dy); if (far > 6) { turn(-dx * .008, e.pointerType === 'mouse' ? dy * .005 : 0); cam.yaw = goal.yaw; cam.pitch = goal.pitch; } } });
  cv.addEventListener('pointercancel', up); cv.addEventListener('lostpointercapture', up);
  cv.addEventListener('pointerup', e => { const tap = pts.has(e.pointerId) && far <= 6; up(e); if (!tap || !o.tap || !V) return;
    const b = cv.getBoundingClientRect(), tn = Math.tan(F / 2), X = ((e.clientX - b.left) / W * 2 - 1) * tn * W / H, Y = (1 - (e.clientY - b.top) / H * 2) * tn, d = nrm(V.x.map((v, i) => v * X + V.y[i] * Y - V.z[i])); let id = null, m = 1e9;
    for (const [h, l, u] of hits) { let a = 0, z = 1e9; for (let i = 0; i < 3; i++) { const p = (l[i] - eye[i]) / d[i], q = (u[i] - eye[i]) / d[i]; a = Math.max(a, Math.min(p, q)); z = Math.min(z, Math.max(p, q)); } if (a <= z && a < m) { m = a; id = h; } } o.tap(id); });
  return {kick, turn, size, aim, reset() { zoom = 1; aim(o.box()); }, top() { zoom = 1; aim(o.box(), {yaw: 0, pitch: 1.45}); }, goal, still};
}; })();
