import json,subprocess,fitz,os
d=json.load(open('out9.json'));bad=0;n=0;pages=0;eq=0
os.makedirs('pdfw',exist_ok=True)
for r in d['out']:
    k=r['k'];dur=r['d'];f='pdfw/'+k.replace('#','_').replace('+','_').replace('.','-')+f'_{dur}.pdf'
    if os.path.exists(f): os.remove(f)
    try: subprocess.run(['./wkp',os.getcwd()+f'/pharn.html#{k}@{dur}',os.getcwd()+'/'+f],capture_output=True,text=True,timeout=90)
    except Exception as e: print('!! timeout',k,dur);bad+=1;continue
    try: doc=fitz.open(f)
    except Exception: print('!! no pdf',k,dur);bad+=1;continue
    n+=1;pages+=len(doc);iss=[]
    if len(doc)!=r['sheets']: iss.append(f"pages {len(doc)} != sheets {r['sheets']}")
    else: eq+=1
    for i,p in enumerate(doc):
        bl=[b for b in p.get_text('blocks') if b[4].strip()]
        if not bl: iss.append(f'p{i+1} empty')
    if iss: bad+=1;print('!!',k,dur,iss,flush=True)
print('webkit pdfs',n,'pages',pages,'pages==sheets in',eq,'with issues',bad)
