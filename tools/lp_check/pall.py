import json,subprocess,fitz,sys
d=json.load(open('out9.json'));bad=0;n=0;pages=0
for r in d['out']:
    k=r['k'];dur=r['d']
    f=subprocess.run(['./pr9.sh',k,str(dur)],capture_output=True,text=True).stdout.strip()
    try: doc=fitz.open(f)
    except Exception as e: print('!! no pdf',k,dur);bad+=1;continue
    n+=1;pages+=len(doc);iss=[]
    if len(doc)!=r['sheets']: iss.append(f"pages {len(doc)} != sheets {r['sheets']}")
    for i,p in enumerate(doc):
        H=p.rect.height;bl=[b for b in p.get_text('blocks') if b[4].strip()]
        if not bl: iss.append(f'p{i+1} empty');continue
        if max(b[3] for b in bl)>H-8: iss.append(f'p{i+1} text at bottom edge')
    if iss: bad+=1;print('!!',k,dur,iss)
print('pdfs',n,'pages',pages,'with issues',bad)
