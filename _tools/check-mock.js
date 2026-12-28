// 直前ミニ模試（mock）の問題データの検証：
//   node _tools/check-mock.js
// 答えを計算し直して、正解が1つだけであること、教材へのリンクとタブがあること、
// プログラムが穴埋め演習（dncl-quiz）と同じであることを確かめる
const fs=require('fs'), path=require('path'), R=path.join(__dirname,'..');
const rd=p=>fs.readFileSync(path.join(R,p),'utf8');
const src=rd('mock/index.html'), dq=rd('dncl-quiz/index.html');
const {AREAS,MOCK,SURVEY,BOX,CODE}=new Function(src.slice(src.indexOf('const AREAS='),src.indexOf('/* DATA END */'))+';return {AREAS,MOCK,SURVEY,BOX,CODE};')();
const e0=dq.indexOf('(function(root){'), e1=dq.indexOf(';',dq.indexOf('})(typeof window',e0))+1; new Function(dq.slice(e0,e1))();
const QS=new Function(dq.slice(dq.indexOf('const QUESTIONS='),dq.indexOf('/* QUESTIONS END */'))+';return QUESTIONS;')();
const E=globalThis.PEngine; let bad=0;
const ok=(c,m)=>{ console.log((c?'  OK  ':'  NG  ')+m); if(!c) bad++; };
const run=(code,v,inp)=>{ try{ const r=new E.Runner(E.parse(code.replace(/【([アイ])】/g,(m,n)=>v[n])),{maxSteps:1e5,inputs:inp.slice()}); while(r.step()!==null){} return r.out.join('\n'); }catch(e){ return 'ERR '+e.message; } };

console.log('形');
ok(MOCK.length===20,'20問'); AREAS.forEach((a,i)=>ok(MOCK.filter(q=>q.a===i).length===5,a+' 5問'));
MOCK.forEach((q,i)=>{ const b=q.c.length===4&&new Set(q.c).size===4&&q.note.length===4&&q.note[q.ans]===''&&q.note.every((n,k)=>k===q.ans||n); if(!b) ok(false,'問'+(i+1)+' の選択肢か説明'); });
console.log('  正解の位置',[0,1,2,3].map(k=>MOCK.filter(q=>q.ans===k).length).join(' / '));

console.log('教材へのリンク');
MOCK.forEach((q,i)=>{ const p=rd(q.m[0]+'/index.html');
  const hit= q.m[0]==='dncl-quiz' ? QS.some(x=>x.id===q.m[1]&&q.m[3].includes(x.title)&&q.m[3].startsWith('問'+(QS.indexOf(x)+1)))
    : new RegExp('id="'+q.m[1]+'"[^>]*>'+q.m[3].replace(/[？?()（）]/g,'\\$&')+'<').test(p);
  if(!hit) ok(false,'問'+(i+1)+' '+q.m.join(' ')); }); ok(true,'20問分を確認');

console.log('プログラムの3問');
MOCK.forEach((q,i)=>{ if(!q.dq) return; const o=QS.find(x=>x.id===q.dq); ok(o.code===CODE[q.dq],'問'+(i+1)+' は穴埋め演習と同じプログラム');
  const want=o.tests.map(t=>run(o.code,o.answer,t)).join('|');
  q.f.forEach((v,k)=>{ const g=o.tests.map(t=>run(CODE[q.dq],v,t)).join('|'); ok((g===want)===(k===q.ans),`問${i+1} 選択肢${k+1} → ${g.replace(/\n/g,' ')}`); }); });

console.log('計算の問題');
const T={展示:[5,4,2],ゲーム:[3,3,4],劇:[2,1,5]}, best=w=>Object.entries(T).map(([k,v])=>[k,v.reduce((s,x,i)=>s+x*w[i],0)]).sort((a,b)=>b[1]-a[1]);
const b1=best([1,2,3]), b2=best([3,2,1]); ok(b1[0][0]==='ゲーム'&&b1[0][1]>b1[1][1]&&b2[0][0]==='展示'&&MOCK[1].c[MOCK[1].ans]==='ゲームから展示に変わる','問2 '+JSON.stringify([b1,b2]));
ok(MOCK[5].c[MOCK[5].ans]===(1200*800*24/8/1e6)+'MB','問6 '+1200*800*24/8/1e6+'MB');
const d=(f,b,c,s)=>f*b*c*s, z=d(48000,16,2,60); const r7=[d(48000,8,2,60),d(24000,4,2,60),d(48000,4,2,120),d(24000,16,1,60)].map(x=>x/z); ok(r7.filter(x=>x===.25).length===1&&r7[MOCK[6].ans]===.25,'問7 '+r7);
const h=10*1+5*2+3*3+2*3; ok(MOCK[7].c[MOCK[7].ans]===h/40*100+'％','問8 '+h+'ビット '+h/40*100+'％');
ok(parseInt('80',16)===128&&(128).toString(2)==='10000000'&&MOCK[9].c[MOCK[9].ans].startsWith('128'),'問10 128');
const F=[(a,b,c)=>a|(b&c),(a,b,c)=>(a|b)&c,(a,b,c)=>(a&b)|c,(a,b,c)=>(a&b)&c]; ok(F.every((f,k)=>MOCK[10].c[k].endsWith('は '+f(1,0,0))),'問11 A=1,B=0,C=0 → '+F.map(f=>f(1,0,0)));
let same=true; for(let n=0;n<8;n++){ const a=n>>2&1,b=n>>1&1,c=n&1; if(F[1](a,b,c)!==+((a||b)&&c)) same=false; } ok(same&&MOCK[10].ans===1,'問11 式');
const iv=r=>r<.2?1:r<.7?2:3; ok(MOCK[14].c[MOCK[14].ans]===[.65,.12,.7].reduce((s,r)=>s+iv(r),0)+'分','問15');
const cor=(a,b)=>{ const n=a.length,m=x=>x.reduce((s,v)=>s+v,0)/n,p=m(a),q=m(b),f=(x,mx,y,my)=>x.reduce((s,v,i)=>s+(v-mx)*(y[i]-my),0); return f(a,p,b,q)/Math.sqrt(f(a,p,a,p)*f(b,q,b,q)); };
const c=[cor(SURVEY.sleep,SURVEY.test),cor(SURVEY.sleep,SURVEY.phone),cor(SURVEY.phone,SURVEY.test)]; ok(SURVEY.sleep.length===15&&c[1]<-.8&&c[0]>.4&&c[2]>-.4&&MOCK[18].ans===1,'問19 相関係数 '+c.map(x=>x.toFixed(2)));
// 箱ひげ図に合う40人の得点をたくさん作り、4つの文が成り立つかを数える
const q=(s)=>{ const md=x=>(x[(x.length>>1)-1]+x[x.length>>1])/2; return [s[0],md(s.slice(0,20)),md(s),md(s.slice(20)),s[39]]; };
const make=b=>{ for(;;){ const u=(l,h)=>l+Math.floor(Math.random()*(h-l+1)), s=[b[0],b[4]]; for(let k=0;k<4;k++) for(let i=0;i<(k===0||k===3?9:10);i++) s.push(u(b[k],b[k+1])); s.sort((x,y)=>x-y);
  [[9,10,1],[19,20,2],[29,30,3]].forEach(([i,j,k])=>{ const e=Math.min(b[k]-s[i-1],s[j+1]-b[k],u(0,6)); s[i]=b[k]-e; s[j]=b[k]+e; }); if(q(s).every((v,k)=>v===b[k])) return s; } };
const cnt=[0,0,0,0], N=3000; for(let k=0;k<N;k++){ const A=make(BOX.A),B=make(BOX.B),av=x=>x.reduce((s,v)=>s+v)/40; if(av(A)>av(B)) cnt[0]++; if(BOX.A[3]-BOX.A[1]>BOX.B[3]-BOX.B[1]) cnt[1]++; if(B.filter(v=>v>=80).length<10) cnt[2]++; if(A.filter(v=>v>=60).length>=20) cnt[3]++; }
ok(cnt[3]===N&&cnt[0]<N&&cnt[1]<N&&cnt[2]<N&&MOCK[19].ans===3,'問20 成り立った回数 '+cnt+' / '+N);
console.log(bad?`\n問題あり: ${bad}`:'\nOK：20問とも、計算した答えと正解が合っています'); process.exit(bad?1:0);
