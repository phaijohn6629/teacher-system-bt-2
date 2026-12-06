import json,sys
d=json.load(open(sys.argv[1]));print('errs',d['errs'][:5]);bad=0
for r in d['out']:
    flag=r.get('err') or r.get('cut') or r.get('kerr') or r.get('misal') or r.get('empty') or r.get('pcut') or r.get('split') or r.get('pk') or r.get('sq') or r.get('pages')!=r.get('sheets')
    bad+=1 if flag else 0
    if flag or '-v' in sys.argv: print('!!' if flag else 'ok',json.dumps({k:v for k,v in r.items() if k not in('txt','dump','emp')},ensure_ascii=False)[:260])
print('cases',len(d['out']),'flagged',bad,'| total forced-breaks checked',sum(r.get('brs',0) for r in d['out']),'split',sum(r.get('split',0) for r in d['out']),'| sheets',sum(r.get('sheets',0) for r in d['out']))
