"""Cartes non automatisées triées par nombre d'éditions (popularité approchée), hors tools/dev/skip.txt.
Usage : python3 tools/dev/popular.py <cov.json> <mj.json> [N]"""
import json,sys,collections,os
cov=json.load(open(sys.argv[1]))['cartes'];mj=json.load(open(sys.argv[2]));N=int(sys.argv[3]) if len(sys.argv)>3 else 20
cnt=collections.Counter()
for st in mj['sets']:
    for c in {c['name'] for c in st.get('cards') or []}: cnt[c]+=1
skip=set(open(os.path.join(os.path.dirname(__file__),'skip.txt')).read().split('\n'))
seen={}
for x in cov:
    if x.get('categorie')=='papier': seen.setdefault(x['nom'],x)
na=[n for c,n in sorted(((cnt.get(n,0),n) for n,x in seen.items() if x['statut']!='automatisee'),reverse=True) if n not in skip]
print('\n'.join(na[:N]))
