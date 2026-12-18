"""Applique les cartes corrigées à la main (tools/cards/*.json, une carte par fichier) dans www/db.
Chaque fichier contient le JSON complet de la carte (même format que www/db/cards_X.json).
« cov » doit valoir full, partial ou manual ; une carte full n'a plus de « gaps ».
Usage : python3 tools/dev/apply_cards.py   (idempotent)"""
import json,glob,os,collections
R=os.path.dirname(os.path.abspath(__file__))+'/../..';DB=R+'/www/db'
CODE={'full':2,'manual':1,'partial':0}
over={}
for f in sorted(glob.glob(R+'/tools/cards/*.json')):
    c=json.load(open(f,encoding='utf-8'));assert c.get('name') and c.get('cov') in CODE,f
    if c['cov']=='full': c.pop('gaps',None)
    over[c['name']]=c
by=collections.defaultdict(dict)
for n,c in over.items():
    k=n[0].lower();by[k if 'a'<=k<='z' else '0'][n]=c
for k,cs in by.items():
    p=f'{DB}/cards_{k}.json';d=json.load(open(p,encoding='utf-8'));d.update(cs)
    json.dump(d,open(p,'w',encoding='utf-8'),ensure_ascii=False,separators=(',',':'))
for p,i in ((DB+'/cards_index.json',None),(DB+'/search.json','rows')):
    d=json.load(open(p,encoding='utf-8'));rows=d[i] if i else d
    for r in rows:
        if r[0] in over: r[3]=CODE[over[r[0]]['cov']]
    json.dump(d,open(p,'w',encoding='utf-8'),ensure_ascii=False,separators=(',',':'))
print(len(over),'carte(s) appliquée(s)')
