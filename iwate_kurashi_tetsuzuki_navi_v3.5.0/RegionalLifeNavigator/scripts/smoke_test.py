from pathlib import Path
from html.parser import HTMLParser
import json,re,subprocess,sys
root=Path(__file__).resolve().parents[1]
errors=[]
for js in root.glob('*.js'):
    result=subprocess.run(['node','--check',str(js)],capture_output=True,text=True)
    if result.returncode: errors.append(f'JavaScript構文: {js.name}: {result.stderr.strip()}')
class Parser(HTMLParser):
    def __init__(self): super().__init__(); self.ids=[]; self.refs=[]
    def handle_starttag(self,tag,attrs):
        a=dict(attrs)
        if a.get('id'): self.ids.append(a['id'])
        ref=a.get('src') or (a.get('href') if tag=='link' else None)
        if ref and not re.match(r'^(https?:|data:|#)',ref): self.refs.append(ref.split('?')[0])
p=Parser(); p.feed((root/'index.html').read_text(encoding='utf-8'))
for value in set(p.ids):
    if p.ids.count(value)>1: errors.append(f'HTML重複ID: {value}')
for ref in set(p.refs):
    if not (root/ref).exists(): errors.append(f'参照ファイル欠落: {ref}')
try:
    manifest=json.loads((root/'manifest.webmanifest').read_text(encoding='utf-8'))
    if manifest.get('version')!='4.0.0': errors.append('manifestバージョン不一致')
except Exception as exc: errors.append(f'manifest JSON: {exc}')
try:
    geo=json.loads((root/'assets/iwate-municipalities.geojson').read_text(encoding='utf-8'))
    if len(geo.get('features',[]))!=33: errors.append('市町村数が33件ではありません')
except Exception as exc: errors.append(f'GeoJSON: {exc}')
try:
    matrix=json.loads((root/'data/iwate-v1-matrix.json').read_text(encoding='utf-8'))
    flags=''.join(matrix.get('municipalities',{}).values())
    if len(matrix.get('municipalities',{}))!=33: errors.append('Evidence matrixの市町村数が33件ではありません')
    if len(flags)!=396 or flags.count('V')!=289 or flags.count('B')!=107: errors.append('Evidence matrixの289/107集計が一致しません')
except Exception as exc: errors.append(f'Evidence matrix JSON: {exc}')
if errors:
    print('\n'.join(errors)); sys.exit(1)
print('v4.0.0 smoke test: OK')
