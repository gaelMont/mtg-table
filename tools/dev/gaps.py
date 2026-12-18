import json,sys,re,collections
cov=json.load(open(sys.argv[1]))['cartes'];N=int(sys.argv[2]) if len(sys.argv)>2 else 30;flt=sys.argv[3] if len(sys.argv)>3 else ''
seen={}
for x in cov:
    if x.get('categorie')=='papier' and x['statut']!='automatisee': seen.setdefault(x['nom'],x)
by=collections.defaultdict(list)
for n,x in seen.items():
    gs=set(re.sub(r'^(manuel : |effet manuel : |face arrière : )+','',g)[:60] for g in x.get('manques') or [])
    k=list(gs)[0] if len(gs)==1 else '(plusieurs manques)'
    if not flt or flt in k: by[k].append(n)
for k,v in sorted(by.items(),key=lambda kv:-len(kv[1]))[:N]: print(len(v),'|',k,'|','; '.join(v[:4]))
