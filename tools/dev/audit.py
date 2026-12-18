"""Audit statique : toutes les actions ("do") des cartes de la base existent dans le moteur.
Une action inconnue dans une carte « full » est une erreur (la carte ne ferait rien)."""
import json,glob,re,os,collections
R=os.path.dirname(os.path.abspath(__file__))+'/../..'
eng=open(R+'/tools/lab/index.html',encoding='utf-8').read()
known=set(re.findall(r"case\s*'([A-Za-z0-9_]+)'\s*:",eng))
bad=collections.defaultdict(list);n=0
def walk(o,acc):
    if isinstance(o,dict):
        if isinstance(o.get('do'),str): acc.add(o['do'])
        for v in o.values(): walk(v,acc)
    elif isinstance(o,list):
        for v in o: walk(v,acc)
for f in glob.glob(R+'/www/db/cards_?.json'):
    for name,c in json.load(open(f,encoding='utf-8')).items():
        if c.get('cov')!='full': continue
        n+=1;acc=set();walk(c,acc)
        for d in acc-known: bad[d].append(name)
print(f"audit statique : {n} cartes full ; actions inconnues : {len(bad)}")
for d,v in sorted(bad.items(),key=lambda kv:-len(kv[1]))[:15]: print(' ',d,len(v),'; '.join(v[:3]))
