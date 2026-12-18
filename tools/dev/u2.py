"""Corrections de données de la mission « mots-clés non cités » (kw_u2) : Reinforce {X} (Swell of Courage, Wren's Run Hydra)
et Modular Sunburst (Arcbound Wanderer), générées en tools/cards/*.json.
Usage : python3 tools/dev/u2.py   (idempotent ; puis dk.sh apply)"""
import json,os,copy
R=os.path.dirname(os.path.abspath(__file__))+'/../..'
def load(n):
    k=n[0].lower();k=k if 'a'<=k<='z' else '0'
    return json.load(open(f'{R}/www/db/cards_{k}.json',encoding='utf-8'))[n]
def save(c):
    json.dump(c,open(f"{R}/tools/cards/{c['name']}.json",'w',encoding='utf-8'),ensure_ascii=False,indent=1)
def reinforce_x(n,mana):
    c=copy.deepcopy(load(n))
    c['zoneActs']=[z for z in c.get('zoneActs',[]) if 'discardSelf' not in json.dumps(z)]+[{"zone":"hand","label":"Renfort X "+mana+", défausser cette carte : met X marqueurs +1/+1 sur une créature ciblée (702.77a)","mana":mana,"extra":[{"kind":"discardSelf"}],"duration":"eot","parts":[],"actions":[{"do":"counters","kind":"+1/+1","n":{"xPaid":1},"to":"target"}],"target":{"types":["Creature"]}}]
    save(c)
reinforce_x("Wren's Run Hydra","{X}{G}{G}")
reinforce_x("Swell of Courage","{X}{W}{W}")
# Modular Sunburst : arrive avec un marqueur +1/+1 par couleur de mana dépensée (702.44a) et meurt : marqueurs sur un artefact-créature (702.43a)
w=copy.deepcopy(load("Arcbound Wanderer"));ref=load("Arcbound Worker")
w['etbCounters']={'+1/+1':{'converge':1}}
tr=[a for a in ref['abilities'] if a.get('kind')=='triggered'][0]
tr=copy.deepcopy(tr);tr['text']=tr['text'].replace('Modulaire 1 :','Modulaire (rayonnement) :')
if not any(a.get('kind')=='triggered' for a in w['abilities']):w['abilities'].append(tr)
save(w)
# Mobilize X (Avenger of the Fallen) : X = créatures dans ton cimetière, déclencheur copié de Dalkovan Packbeasts (702.181a)
av=copy.deepcopy(load("Avenger of the Fallen"));ref=load("Dalkovan Packbeasts")
tr=copy.deepcopy([a for a in ref['abilities'] if a.get('kind')=='triggered'][0])
tr['text']="Mobilisation X : chaque fois que cette créature attaque, crée X jetons 1/1 rouges Guerrier, engagés et attaquants, X étant le nombre de cartes de créature dans ton cimetière ; sacrifie-les au début de la prochaine étape de fin (702.181a)."
tr['do'][0]['n']={"zoneCountF":["you","graveyard",{"types":["Creature"]}]}
if not any(a.get('kind')=='triggered' for a in av['abilities']):av['abilities'].append(tr)
save(av)
# (c) Entretien cumulatif dont le coût n'est pas payable automatiquement (payCostNow le laisse « à payer à la main ») : carte repassée en partial
import glob,re
OK=re.compile(r'^Cumulative upkeep (\{[^}]+\})+$|^Cumulative upkeep (S|PayLife<\d+>|Sac<\d+/[^>]+>|Draw<\d+/You>|Discard<\d+/Card>|GainLife<\d+/Player\.Opponent>|AddMana<\d+/[WUBRGC]>|AddCounter<\d+/(P1P1|M1M1)(/[^>]*)?>|GainControl<\d+/[^>]*>|PutCardToLibFromSameGrave<[^>]*>)$')
for f in glob.glob(R+'/www/db/cards_?.json'):
    for n,c in json.load(open(f,encoding='utf-8')).items():
        if not isinstance(c,dict) or c.get('cov')!='full':continue
        bad=[a['name'] for a in c.get('abilities',[]) if a.get('kind')=='keyword' and a.get('name','').startswith('Cumulative upkeep') and not OK.match(a['name'])]
        if bad:
            c=copy.deepcopy(c);c['cov']='partial'
            c['gaps']=list(c.get('gaps') or [])+[f"entretien cumulatif « {bad[0][len('Cumulative upkeep '):]} » : coût non automatisé, à payer à la main (702.24a)"]
            save(c);print('partial :',n)
