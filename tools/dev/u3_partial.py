"""u3 : repasse en « partial » les cartes dont un mot-clé n'est pas réellement automatisé (couverture honnête), via tools/cards/*.json.
 - Flashback avec un coût Forge non fait de mana (« Flashback 1 U PayLife<3> », « Flashback Sac<1/Mountain> », ...) : le moteur ne lit que les {symboles} du mot-clé (702.34a) ;
 - Absorb N accordé (Lymph Sliver) : aucune prévention d'absorption dans le moteur (702.64a).
Usage : python3 tools/dev/u3_partial.py   (idempotent ; puis dk.sh apply)"""
import json,glob,re,os
R=os.path.dirname(os.path.abspath(__file__))+'/../..'
GAP_FB="coût de flashback non mana (sacrifice, défausse, vie, exil, engagement...) non appliqué : la carte se lance du cimetière pour son coût de mana normal (702.34a)"
GAP_AB="absorption (Absorb N) accordée non automatisée : la prévention de N blessures par source n'est pas appliquée (702.64a)"
todo={}
for f in glob.glob(R+'/www/db/cards_?.json'):
    for n,c in json.load(open(f,encoding='utf-8')).items():
        if c.get('cov')!='full':continue
        ks=[a.get('name','') for a in c.get('abilities',[]) if a.get('kind')=='keyword']
        g=[]
        if any(k.startswith('Flashback') and '<' in k and '{' not in k for k in ks): g.append(GAP_FB)
        if n=='Lymph Sliver' : g.append(GAP_AB)
        if g: todo[n]=(c,g)
for n,(c,g) in todo.items():
    pf=f'{R}/tools/cards/{n}.json'
    if os.path.exists(pf): c=json.load(open(pf,encoding='utf-8'))
    c['cov']='partial';c['gaps']=[x for x in c.get('gaps',[]) if x not in g]+g
    json.dump(c,open(pf,'w',encoding='utf-8'),ensure_ascii=False)
    print('partial',n)
