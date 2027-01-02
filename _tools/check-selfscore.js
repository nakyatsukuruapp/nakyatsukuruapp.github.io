// 自己採点（selfscore）の検証：
//   node _tools/check-selfscore.js
// 正解の表の写し間違い（解答記号の抜け、配点の合計）と、採点の計算、教材へのリンクを確かめる。
// 正解そのものが公式と同じかは確かめられないので、最後に出る表を公式のPDFと見比べること
const fs=require('fs'), path=require('path'), R=path.join(__dirname,'..');
const rd=p=>fs.readFileSync(path.join(R,p),'utf8');
const src=rd('selfscore/index.html');
const L=new Function(src.slice(src.indexOf('const KEYS='),src.indexOf('/* LOGIC END */'))+';return {KEYS,TOPICS,AREAS,readKey,checkKey,gradeUnit,grade};')();
let bad=0; const ok=(c,m)=>{ console.log((c?'  OK  ':'  NG  ')+m); if(!c) bad++; };
const full=k=>L.readKey(k).bigs, ans=b=>b.flatMap(x=>x.units.flatMap(u=>u.ans)), total=(b,g)=>L.grade(b,g).total;

console.log('正解の表');
L.KEYS.forEach(k=>{ const e=L.checkKey(k.text);
  if(!k.ready){ ok(true,k.name+'：準備中（ready:false）。表'+(k.text.trim()?'は '+(e.length?'直す所あり\n        '+e.join('\n        '):'点の合計まで合っている'):'は空')); return; }
  ok(!e.length,k.name+(e.length?'\n        '+e.join('\n        '):'：解答記号の順番と、配点の合計100点')); if(e.length) return;
  const b=full(k.text); ok(total(b,ans(b))===100,k.name+'：全部正解で100点'); ok(total(b,[])===0,k.name+'：全部空きで0点');
  const no=b.flatMap(x=>x.units).filter(u=>!u.t).length; console.log('      内容が付いていない行 '+no+(no?'（分野と教材は出ない）':'')); ok(/^https:\/\/www\.dnc\.ac\.jp\//.test(k.src),k.name+'：出典のリンク'); });

console.log('採点の決まり');
const U=l=>full('第1問 1\n'+l)[0].units[0], t=(l,g,w)=>{ const r=L.gradeUnit(U(l),[...g].map(x=>x==='-'?'':x)).got; ok(r===w,`${l} に「${g}」→ ${r}点`); };
t('ア,イ | 0,3 | 2','03',2); t('ア,イ | 0,3 | 2','04',0); t('ア,イ | 0,3 | 2','30',0);
t('ア,イ | 2,4 順不同 | 3','42',3); t('ア,イ | 2,4 順不同 | 3','23',0); t('ア,イ | 2,4 順不同 | 3','22',0);
t('カ,キ | 1,2 順不同 | 4 各2','21',4); t('カ,キ | 1,2 順不同 | 4 各2','25',2); t('カ,キ | 1,2 順不同 | 4 各2','11',2); t('カ,キ | 1,2 順不同 | 4 各2','--',0);
t('ア、イ｜ｅ，４｜２','e4',2);

console.log('写し間違いを見付ける');
const r8=L.KEYS.find(k=>k.id==='r8').text, ng=(m,s)=>ok(s!==r8&&L.checkKey(s).length>0,m+' → '+(L.checkKey(s)[0]||'見付からない'));
ng('1行抜けた',r8.replace('シ | 5 | 1 | mail\n','')); ng('配点の打ち間違い',r8.replace('ス | 2 | 3 | tone','ス | 2 | 2 | tone'));
ng('正解の数が足りない',r8.replace('9,6,6,9','9,6,9')); ng('使えない文字',r8.replace('e,4','g,4')); ng('空の表','');

console.log('別の年度の表でも動くか（令和7年度 本試験の正解。大学入試センター発表）');
const r7=`第1問 20
ア | 2 | 2
イ | 2 | 2
ウ,エ,オ | 1,2,8 | 3
カ | 5 | 3
キ | 7 | 2
ク | 3 | 3
ケ | 2 | 2
コ,サ | 0,1 | 3
第2問 30
ア | 5 | 2
イ,ウ | 3,4 順不同 | 2
エ | 0 | 2
オ,カ | 3,5 | 3
キ | 0 | 2
ク | 6 | 2
ケ | 3 | 2
コ | 5 | 3
サ,シ | 1,2 | 3
ス,セ | 1,8 | 3
ソ | 1 | 3
タ | 2 | 3
第3問 25
ア | 2 | 1
イ | 2 | 1
ウ | 2 | 2
エ | 3 | 2
オ | 5 | 2
カ | 4 | 2
キ | 1 | 3
ク | 1 | 2
ケ | 1 | 2
コ | 4 | 2
サ | 2 | 3
シ | 0 | 3
第4問 25
ア,イ | 3,0 | 3
ウ,エ | 0,2 順不同 | 4 各2
オ,カ | 1,3 順不同 | 4 各2
キ | 0 | 2
ク | 3 | 3
ケ | 2 | 2
コ | 3 | 3
サ | 2 | 2
シ | 4 | 2`;
ok(!L.checkKey(r7).length,'表の形 '+L.checkKey(r7).join(' / ')); ok(total(full(r7),ans(full(r7)))===100,'全部正解で100点');

console.log('教材へのリンク');
Object.entries(L.TOPICS).forEach(([k,x])=>{ const p=path.join(R,x.m[0],'index.html'); const s=fs.existsSync(p)?fs.readFileSync(p,'utf8'):'';
  const hit=x.m[0]==='dncl-quiz'?s.includes(x.m[2].replace(/^問\d+ /,'')):s.includes('>'+x.m[2]+'<'); if(!hit) ok(false,k+' → /'+x.m[0]+'/ に「'+x.m[2]+'」がない'); }); ok(true,Object.keys(L.TOPICS).length+'件を確認');

console.log('\n公式のPDFと見比べる表');
L.KEYS.filter(k=>k.text.trim()).forEach(k=>{ console.log('■ '+k.name); full(k.text).forEach(b=>console.log('  第'+b.no+'問('+b.pt+')  '+b.units.map(u=>u.k.join('')+'='+u.ans.join(',')+(u.any?'(順不同)':'')+' '+u.pt+'点'+(u.each?'(各'+u.each+')':'')).join(' / '))); });
console.log(bad?`\n問題あり: ${bad}`:'\nOK'); process.exit(bad?1:0);
