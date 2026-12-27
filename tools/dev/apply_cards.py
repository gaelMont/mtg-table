"""Applique les cartes corrigées à la main (tools/cards/*.json, une carte par fichier) dans www/db.
Chaque fichier contient le JSON complet de la carte (même format que www/db/cards_X.json).
« cov » doit valoir full, partial ou manual ; une carte full n'a plus de « gaps ».
Usage : python3 tools/dev/apply_cards.py   (idempotent)"""
import json,glob,os,collections,re
R=os.path.dirname(os.path.abspath(__file__))+'/../..';DB=R+'/www/db'
CODE={'full':2,'manual':1,'partial':0}
over={}
for f in sorted(glob.glob(R+'/tools/cards/*.json')):
    c=json.load(open(f,encoding='utf-8'));assert c.get('name') and c.get('cov') in CODE,f
    if c['cov']=='full': c.pop('gaps',None)
    assert c['name'] not in over,'doublon dans tools/cards : '+c['name']
    over[c['name']]=c
by=collections.defaultdict(dict)
for n,c in over.items():
    k=n[0].lower();by[k if 'a'<=k<='z' else '0'][n]=c
for k,cs in by.items():
    p=f'{DB}/cards_{k}.json';d=json.load(open(p,encoding='utf-8'));d.update(cs)
    json.dump(d,open(p,'w',encoding='utf-8'),ensure_ascii=False,separators=(',',':'))
allc={}
for f in glob.glob(DB+'/cards_?.json'): allc.update(json.load(open(f,encoding='utf-8')))
for p,i in ((DB+'/cards_index.json',None),(DB+'/search.json','rows')):
    d=json.load(open(p,encoding='utf-8'));rows=d[i] if i else d
    for r in rows:
        if r[0] in over: r[3]=CODE[over[r[0]]['cov']]
        if not r[1] and allc.get(r[0],{}).get('cost'):  # ligne sans coût (traduction plantée, ou ligne jamais remplie) : coût, type, couleurs et valeur de mana repris de la carte
            c=allc[r[0]];r[1]=c['cost'];r[2]=' '.join(c.get('super',[])+c.get('types',[]))+(' - '+' '.join(c['sub']) if c.get('sub') else '')
            if i: r[4]=''.join(c.get('colors',[]));r[5]=c.get('mv',0)
    json.dump(d,open(p,'w',encoding='utf-8'),ensure_ascii=False,separators=(',',':'))
# « investigate » (701.16a) : la base ne garde que « crée un jeton Indice » ; on marque l'action qui investigue
# (liste tirée des scripts Forge : DB$/SP$/AB$ Investigate ; une carte corrigée peut aussi écrire "investigate":true).
INV=set(json.load(open(os.path.dirname(os.path.abspath(__file__))+'/investigate.json',encoding='utf-8')))
def mark(o):
    ch=False
    if isinstance(o,dict):
        if o.get('do')=='token' and o.get('name')=='tk:c_a_clue_draw' and not o.get('investigate'): o['investigate']=True;ch=True
        for v in o.values(): ch=mark(v) or ch
    elif isinstance(o,list):
        for v in o: ch=mark(v) or ch
    return ch
for f in sorted(glob.glob(DB+'/cards_?.json')):
    d=json.load(open(f,encoding='utf-8'));ch=False
    for n,c in d.items():
        if n in INV: ch=mark(c) or ch
    if ch: json.dump(d,open(f,'w',encoding='utf-8'),ensure_ascii=False,separators=(',',':'))
# « mana of any type » (609.4b) : la permission paie aussi {C}, contrairement à « any color » ; marquée d'après le texte Oracle.
def anyType(o):
    ch=False
    if isinstance(o,dict):
        if o.get('anyMana') and o['anyMana']!='type': o['anyMana']='type';ch=True
        for v in o.values(): ch=anyType(v) or ch
    elif isinstance(o,list):
        for v in o: ch=anyType(v) or ch
    return ch
for f in sorted(glob.glob(DB+'/cards_?.json')):
    d=json.load(open(f,encoding='utf-8'));ch=False
    for n,c in d.items():
        t=c.get('oracle','')+' '+(c.get('back') or {}).get('oracle','')
        if re.search(r'(?i)mana of any type can be spent|as though it were mana of any type',t): ch=anyType(c) or ch
    if ch: json.dump(d,open(f,'w',encoding='utf-8'),ensure_ascii=False,separators=(',',':'))
# noms des autres faces (201.4b à 201.4f) : nom de la face -> nom de la carte, pour valider un nom choisi sans charger la base
faces={c['back']['name']:n for f in sorted(glob.glob(DB+'/cards_?.json')) for n,c in json.load(open(f,encoding='utf-8')).items() if (c.get('back') or {}).get('name')}
json.dump(faces,open(DB+'/faces.json','w',encoding='utf-8'),ensure_ascii=False,separators=(',',':'),sort_keys=True)
print(len(over),'carte(s) appliquée(s)')
