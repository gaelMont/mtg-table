"""Lot u4 : corrige ou repasse en partial les cartes dont un mot-clé n'était cité nulle part dans le moteur (audit).
Usage : python3 tools/dev/u4.py   (idempotent ; puis dk.sh apply). Écrit des overrides tools/cards/<Nom>.json."""
import json,glob,re,os
R=os.path.dirname(os.path.abspath(__file__))+'/../..'
def load(n):
    pf=f'{R}/tools/cards/{n}.json'
    if os.path.exists(pf): return json.load(open(pf,encoding='utf-8'))
    k=n[0].lower();k=k if 'a'<=k<='z' else '0'
    return json.load(open(f'{R}/www/db/cards_{k}.json',encoding='utf-8'))[n]
def save(c): json.dump(c,open(f'{R}/tools/cards/{c["name"]}.json','w',encoding='utf-8'),ensure_ascii=False,indent=1)
def kwren(n,ren):
    c=load(n)
    for a in c['abilities']:
        if a.get('kind')=='keyword' and a['name'] in ren: a['name']=ren[a['name']]
    save(c)
# 1. Maîtrise du feu X (702.189a) : ajoute le déclencheur manquant (X = valeur calculée à l'attaque)
FB={"Sun Warriors":({"count":{"controller":"you","types":["Creature"]}},"le nombre de créatures que tu contrôles"),
    "Zuko, Firebending Master":({"pCounter":"experience"},"le nombre de marqueurs d'expérience que tu as"),
    "Fire Lord Zuko":({"powerOf":"self"},"la force de cette créature"),
    "Firebending Student":({"powerOf":"self"},"la force de cette créature")}
for n,(x,lab) in FB.items():
    c=load(n)
    if any(a.get('kind')=='triggered' and 'Maîtrise du feu' in a.get('text','') for a in c['abilities']): continue
    c['abilities'].append({"kind":"triggered","text":f"Maîtrise du feu X (X = {lab}) : chaque fois que cette créature attaque, ajoute X {{R}} ; jusqu'à la fin du combat, tu ne perds pas ce mana (702.189a).","on":{"event":"attacks","who":"self"},"do":[{"do":"addMana","fixed":"R","n":x,"untilEoc":1}]})
    save(c)
# 2. Hexproof from X et marche sur les terres/forêts de neige : noms de mots-clés que le moteur comprend (702.11d, 702.14)
kwren("Nevinyrral, Urborg Tyrant",{"Hexproof Artifact":"Hexproof from artifacts","Hexproof Creature":"Hexproof from creatures","Hexproof Enchantment":"Hexproof from enchantments"})
kwren("Breaker of Creation",{"Hexproof Card.nonColorless":"Hexproof from colorless"})
kwren("Zombie Musher",{"Landwalk Land.Snow":"Snow landwalk"})
kwren("Rime Dryad",{"Landwalk Forest.Snow":"Snow forestwalk"})
# 3. Vrais oublis lourds : repasse en partial avec un gaps explicite
P={"Group Project":"Rétrospective (702.34) avec coût « engager trois créatures non engagées » non automatisée : la carte ne peut pas être relancée depuis le cimetière",
"Firecat Blitz":"Rétrospective (702.34) avec coût « sacrifier X Montagnes » non automatisée : la carte ne peut pas être relancée depuis le cimetière",
"Skizzik Surger":"Écho (702.30) dont le coût est « sacrifier deux terres » non automatisé : aucun déclencheur d'écho à l'entretien",
"Thrasta, Tempest's Roar":"Piétinement sur les planeswalkers (702.19e) non automatisé : l'excédent de blessures n'est pas assigné au planeswalker attaqué",
"Kevin, Questing Dragon":"Piétinement sur les planeswalkers (702.19e) non automatisé : l'excédent de blessures n'est pas assigné au planeswalker attaqué",
"Tan Jolom, the Worldwalker":"Double équipe (double team) non automatisée : pas de copie conjurée à l'attaque"}
for n,g in P.items():
    c=load(n);c['cov']='partial';gl=[x for x in (c.get('gaps') or []) if x!=g];c['gaps']=gl+[g];save(c)
print('u4 : ok')
