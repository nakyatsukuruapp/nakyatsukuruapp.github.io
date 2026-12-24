# 3Dの図を教材のページに入れる（何度でも入れ直せる）。python3 _tools/lab/put.py [ページ ...]（省くと全部）
import re, sys, os
B = os.path.dirname(os.path.abspath(__file__)) + '/'; R = os.environ.get('SITE', B + '../../')
F = {'color': 'labColor', 'regression': 'labValley', 'image': 'labTerrain', 'dataviz': 'labPie', 'network': 'labNest', 'simulation': 'labDice', 'cluster': 'labShadow', 'sound': 'labWaves', 'algorithm': 'labTrail', 'jpeg': 'labDct', 'sensor': 'labRoom', 'rfid': 'labGate', 'lan': 'labHouse', 'datasize': 'labVolume', 'html': 'labLayers', 'password': 'labSpace', 'computer': 'labOpen'}
rd = lambda p: open(p, encoding='utf-8').read()
def clear(s):  # 前に入れた図（zk・lab）を外す
    s = re.sub(r'  /\* zk:css .*?/\* zk:css:end \*/\n', '', s, flags=re.S); s = re.sub(r'\n  <!-- (zk|lab):start -->.*?<!-- \1:end -->\n', '', s, flags=re.S)
    return re.sub(r'<script>/\* (zk|lab):js \*/.*?/\* \1:js:end \*/</script>\n', '', s, flags=re.S)
if __name__ == '__main__':
    for p in sys.argv[1:] or F:
        f = R + p + '/index.html'; s = clear(rd(f))
        if p in F:
            i = s.index('  </header>\n') + len('  </header>\n'); s = s[:i] + '\n  <!-- lab:start -->\n  <section id="lab3d" aria-label="動かして確かめる3Dの図" style="margin:16px 0 26px"></section>\n  <!-- lab:end -->\n' + s[i:]
            j = rd(B + 'pages/' + p + '.js'); toy = rd(B + 'toy.js') if 'toy.' in j else ''
            js = '<script>/* lab:js */\n{\n' + rd(B + 'j3d.js') + toy + j + "const h = document.getElementById('lab3d'), r = h.attachShadow({mode: 'open'}), c = document.createElement('style'), d = document.createElement('div'); c.textContent = `" + rd(B + 'lab.css').replace('`', '') + "`; r.append(c, d);\n" + F[p] + '(d);\n}\n/* lab:js:end */</script>\n'
            i = s.rindex('</body>'); s = s[:i] + js + s[i:]
        open(f, 'w', encoding='utf-8').write(s)
