"""Repasse en « partial » (avec « gaps » explicite) des cartes marquées full dont un mot-clé n'est pas réalisé par le moteur
(audit mots-clés, lot u1). Génère des overrides tools/cards/<Nom>.json. Usage : python3 tools/dev/u1_partial.py (idempotent ; puis dk.sh apply)"""
import json,os
R=os.path.dirname(os.path.abspath(__file__))+'/../..'
BANDS="« bands with other legendary creatures » (702.22j) non géré : seul le mot-clé Banding complet est géré, la créature légendaire ne forme pas de bande avec les seules autres légendaires"
FB="coût de flashback sans mana (%s) non géré : la carte ne peut pas être lancée depuis le cimetière par son flashback (702.34a)"
D={
"Cathedral of Serra":BANDS,"Seafarer's Quay":BANDS,"Adventurers' Guildhouse":BANDS,"Unholy Citadel":BANDS,"Mountain Stronghold":BANDS,
"Aboroth":"entretien cumulatif avec un coût qui n'est pas du mana (poser un marqueur -1/-1 par marqueur d'âge) non géré (702.24a)",
"Jötun Grunt":"entretien cumulatif avec un coût qui n'est pas du mana (mettre deux cartes d'un même cimetière sous la bibliothèque, par marqueur d'âge) non géré (702.24a)",
"Keruga, the Macrosage":"compagnon (702.139a) : mise en main depuis l'extérieur de la partie pour {3} non gérée",
"Escaped Shapeshifter":"les quatre capacités (vol, première frappe, piétinement, protection contre toute couleur) sont accordées sans condition : la condition « si un adversaire contrôle une créature avec cette capacité, autre qu'elle-même » n'est pas modélisée",
"Slivdrazi Monstrosity":"Devoid accordé aux Slivers par effet : la perte de couleurs (702.114a, couche 5) n'est pas appliquée aux créatures qui le reçoivent",
"Dread Return":FB%"sacrifier trois créatures",
"Battle Screech":FB%"engager trois créatures blanches dégagées",
"Conflagrate":FB%"{R}{R}, défausser X cartes",
}
def path(n):
    k=n[0].lower();k=k if 'a'<=k<='z' else '0';return f'{R}/www/db/cards_{k}.json'
for n,g in D.items():
    pf=f'{R}/tools/cards/{n}.json'
    c=json.load(open(pf,encoding='utf-8')) if os.path.exists(pf) else json.load(open(path(n),encoding='utf-8'))[n]
    c['cov']='partial';gp=c.get('gaps') or []
    if g not in gp: gp.append(g)
    c['gaps']=gp
    json.dump(c,open(pf,'w',encoding='utf-8'),ensure_ascii=False)
    print('partial',n)
