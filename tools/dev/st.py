import json,sys,collections
cov=json.load(open(sys.argv[1]))['cartes'];m={};pap={}
for x in cov:
    m.setdefault(x['nom'],x)
    if x.get('categorie')=='papier': pap[x['nom']]=x['statut']
c=collections.Counter(pap.values());t=len(pap)
print(f"papier (noms) : {c['automatisee']}/{t} automatisées ({100*c['automatisee']/t:.1f} %)")
for n in sys.argv[2:]:
    x=m.get(n);print(' ',n,'::',x and x['statut'],'::',(x and x['manques'] or [])[:4])
