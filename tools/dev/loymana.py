"""Convertit les capacités de loyauté qui produisent du mana (stockées à tort comme capacités de mana, kind "mana",
texte « AddCounter N LOYALTY: Add ... ») en vraies activations de loyauté (606, 605.1a), via tools/cards/*.json.
Usage : python3 tools/dev/loymana.py   (idempotent ; puis dk.sh apply)"""
import json,glob,re,os
R=os.path.dirname(os.path.abspath(__file__))+'/../..'
def fx(n):return {"fixed":n}
CNT=lambda **f:{"count":dict(controller="you",**f)}
# nom : (position dans activations, loyauté, libellé, actions, extras d'activation, gaps restants ou None = inchangé, retire d'anciens gaps)
D={
"Chandra, Torch of Defiance":(1,1,"Add {R}{R}.",[{"do":"addMana","fixed":"R","n":2}],{}),
"Koth of the Hammer":(1,-2,"Add {R} for each Mountain you control.",[{"do":"addMana","fixed":"R","n":CNT(subtypes=["Mountain"])}],{}),
"Chandra, Chill of Compliance":(1,1,"Add {U}. Spend this mana only to cast a noncreature spell.",[{"do":"addMana","fixed":"U","n":1,"restrict":"noncreature"}],{}),
"Chandra, Novice Pyromancer":(1,-1,"Add {R}{R}.",[{"do":"addMana","fixed":"R","n":2}],{}),
"Sarkhan, Fireblood":(1,1,"Add two mana in any combination of colors. Spend this mana only to cast Dragon spells.",[{"do":"addMana","combo":"WUBRG","n":2,"restrict":"sub:Dragon"}],{}),
"Xenagos, the Reveler":(0,1,"Add X mana in any combination of {R} and/or {G}, where X is the number of creatures you control.",[{"do":"addMana","combo":"RG","n":CNT(types=["Creature"])}],{}),
"Ugin, Eye of the Storms":(1,0,"Add {C}{C}{C}.",[{"do":"addMana","fixed":"C","n":3}],{}),
"Lukka, Bound to Ruin":(0,1,"Add {R}{G}. Spend this mana only to cast creature spells or activate abilities of creatures.",[{"do":"addMana","fixed":"RG","n":1,"restrict":"creatureab"}],{}),
"Domri, Chaos Bringer":(0,1,"Add {R} or {G}. If that mana is spent on a creature spell, it gains riot.",[{"do":"addMana","choice":"RG","n":1},{"do":"manual","text":"Si ce mana est dépensé pour un sort de créature, ce sort gagne la célérité ou un marqueur (riot) : non automatisé"}],{},["riot du mana dépensé non automatisé"]),
"Chandra, Bold Pyromancer":(0,1,"Add {R}{R}. Chandra, Bold Pyromancer deals 2 damage to target player.",[{"do":"addMana","fixed":"R","n":2},{"do":"damage","n":2,"to":"target"}],{"target":{"playersOnly":1}},["effet manuel : joueurs Targeted"]),
"Chandra, Flameshaper":(0,2,"Add {R}{R}{R}. Exile the top three cards of your library. Choose one. You may play that card this turn.",[{"do":"addMana","fixed":"R","n":3},{"do":"manual","text":"Exile les trois cartes du dessus de ta bibliothèque, choisis-en une : tu peux la jouer ce tour-ci (non automatisé)"}],{},["effet manuel : exil des trois cartes, choix et jeu"]),
"Chandra, Hope's Beacon":(0,2,"Add two mana in any combination of colors.",[{"do":"addMana","combo":"WUBRG","n":2}],{}),
"Chandra, Legacy of Fire":(0,1,"Add {R} for each planeswalker you control.",[{"do":"addMana","fixed":"R","n":CNT(types=["Planeswalker"])}],{}),
"The Aetherspark":(2,-10,"Add ten mana of any one color.",[{"do":"addMana","choice":"WUBRG","n":10}],{}),
"Thomil, the Destroyer":(1,0,"You may sacrifice a creature. If you do, add {B}{B}{B}.",[{"do":"payToDo","cost":"sacrifier 1 créature(s)","pc":{"mana":"","extra":[{"kind":"sac","n":1,"filter":{"types":["Creature"]}}]},"then":[{"do":"addMana","fixed":"B","n":3}]}],{},["-5 : copyToken to self crée une copie de Thomil au lieu du jeton Lord of the Pit"]),
"Tibalt, Wicked Tormentor":(0,1,"Add {R}{R}. Draft a card from Tibalt, Wicked Tormentor's spellbook, then exile it. Until end of turn, you may cast that card.",[{"do":"addMana","fixed":"R","n":2},{"do":"manual","text":"Drafte une carte du spellbook de Tibalt, exile-la ; tu peux la lancer jusqu'à la fin du tour (non automatisé)"}],{},["effet manuel : draft du spellbook"]),
}
def load(n):
    k=n[0].lower();k=k if 'a'<=k<='z' else '0'
    return json.load(open(f'{R}/www/db/cards_{k}.json',encoding='utf-8'))[n]
for n,(pos,loy,lab,acts,extra,*g) in D.items():
    c=load(n)
    pf=f'{R}/tools/cards/{n}.json'
    if os.path.exists(pf): c=json.load(open(pf,encoding='utf-8'))
    if any(a.get('loyalty')==loy and a['label'].startswith(('+' if loy>0 else '-' if loy<0 else '0')+str(abs(loy))) and a['actions'] and a['actions'][0].get('do')=='addMana' for a in c['activations']) and not any(a['kind']=='mana' and 'LOYALTY' in a['text'] for a in c['abilities']):
        continue
    sg='+' if loy>0 else '−' if loy<0 else ''
    act={"label":(('+' if loy>0 else '-' if loy<0 else '')+str(abs(loy)))+" : "+lab,"duration":"eot","parts":[],"actions":acts,**extra,"loyalty":loy}
    c['activations'].insert(pos,act)
    c['abilities']=[({"kind":"activated","text":a['text']} if a['kind']=='mana' and re.match(r'(Add|Sub)Counter \d+ LOYALTY',a['text']) else a) for a in c['abilities']]
    if g and g[0] is not None and 'gaps' in c:
        c['gaps']=[x for x in c['gaps'] if not x.startswith('capacité de mana') and x not in ('effet manuel : joueurs Targeted',)]+g[0]
    json.dump(c,open(pf,'w',encoding='utf-8'),ensure_ascii=False)
    print('ok',n,c.get('cov'),c.get('gaps'))
