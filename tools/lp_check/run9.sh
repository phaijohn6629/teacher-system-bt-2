#!/bin/zsh
CH="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
P=$(mktemp -d /tmp/chp9XXXX)
"$CH" --headless=new --allow-file-access-from-files --user-data-dir="$P" --virtual-time-budget=${2:-600000} --dump-dom "file://$PWD/harness.html#$1" 2>/dev/null > dom.html
rm -rf "$P"
/usr/bin/python3 - <<'PY'
import re,html,json
s=open('dom.html',encoding='utf8').read();m=re.search(r'<pre id="out">(.*?)</pre>',s,re.S)
t=re.search(r'<title>(.*?)</title>',s);print(t.group(1) if t else 'no title')
if m:
    d=json.loads(html.unescape(m.group(1)));open('out9.json','w').write(json.dumps(d))
    print('errs',d['errs'][:5]);bad=0
    for r in d['out']:
        flag=r.get('err') or r.get('cut') or r.get('kerr') or r.get('misal') or r.get('empty') or r.get('pcut') or r.get('split') or r.get('pk') or r.get('sq') or r.get('pages')!=r.get('sheets')
        if flag: bad+=1
        print(('!! ' if flag else 'ok '),json.dumps(r,ensure_ascii=False)[:230])
    print('cases',len(d['out']),'flagged',bad)
PY
