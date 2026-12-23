# 図鑑を教材のページに入れる（何度でも入れ直せる）。python3 _tools/zukan/put.py <ページ> ...
import re,sys,os
B=os.path.dirname(os.path.abspath(__file__))+'/';R=B+'../../';rd=lambda p:open(p,encoding='utf-8').read()
CSS='  /* zk:css 触れる3Dの図鑑（全ページ共通） */\n'+rd(B+'zukan.css').split('  .d3 .zkv{height:470px')[0]+'  /* zk:css:end */\n'
for p in sys.argv[1:]:
    f=R+p+'/index.html'; s=rd(f)
    s=re.sub(r'  /\* zk:css .*?/\* zk:css:end \*/\n','',s,flags=re.S); s=re.sub(r'\n  <!-- zk:start -->.*?<!-- zk:end -->\n','',s,flags=re.S); s=re.sub(r'<script>/\* zk:js \*/.*?/\* zk:js:end \*/</script>\n','',s,flags=re.S)
    i=s.index('</style>'); s=s[:i]+CSS+s[i:]
    i=s.index('  </header>\n')+len('  </header>\n'); s=s[:i]+'\n  <!-- zk:start -->\n  <section class="zk" id="zk" aria-label="3D図鑑"></section>\n  <!-- zk:end -->\n'+s[i:]
    js='<script>/* zk:js */\n{\n'+rd(B+'j3d.js')+rd(B+'toy.js')+rd(B+'zukan.js')+'/* ===== このページの3D図鑑 ===== */\n'+rd(B+'pages/'+p+'.js')+'}\n/* zk:js:end */</script>\n'
    i=s.rindex('</body>'); s=s[:i]+js+s[i:]; open(f,'w',encoding='utf-8').write(s)
