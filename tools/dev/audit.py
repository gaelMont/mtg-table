import os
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

# ---- Audit étendu : valeurs de champs que le moteur ne reconnaît pas (cartes full) ----
# Méthode : pour chaque catégorie, ensemble des valeurs utilisées par les cartes full, puis présence dans le moteur
# (chaîne littérale, jeton d'une chaîne littérale, ou identifiant pour les clés). Un faux négatif possible : une valeur
# présente dans le moteur seulement dans un commentaire ou un texte français ; un faux positif possible : une valeur
# traitée par un mécanisme générique (préfixe, regex construite). Le script ne juge pas, il signale.

LIT=set();TOK=set()
for m in re.finditer(r"'((?:[^'\\\n]|\\.)*)'|\"((?:[^\"\\\n]|\\.)*)\"|`((?:[^`\\]|\\.)*)`",eng):
    t=m.group(1) if m.group(1) is not None else (m.group(2) if m.group(2) is not None else m.group(3))
    LIT.add(t)
    for x in re.split(r"[^A-Za-z0-9_+\-/.]+",t):
        if x: TOK.add(x)
IDS=set(re.findall(r"(?:\.|\?\.|[{,]\s*|['\"`])([A-Za-z_$][A-Za-z0-9_$]*)\s*(?=[\s,:}=)\.;'\"`\]!<>?|&+*-])",eng))|set(re.findall(r"[{,]\s*([A-Za-z_$][A-Za-z0-9_$]*)\s*(?=[,}])",eng))
ENGL=eng.lower()
def val_known(v):
    if v.startswith('ctr:') and "startsWith('ctr:')" in eng: return True  # durée « tant qu'il reste un marqueur » par préfixe
    return v in LIT or v in TOK or re.search(r"(?<![A-Za-z0-9_])"+re.escape(v)+r"(?![A-Za-z0-9_])",eng) is not None and (v in IDS)
PARAMW={'Affinity','TypeCycling','Enchant','Equip','Offering','Splice','Champion','Landcycling','Typecycling','Cycling','Ward','Crew','Toxic','Emerge','Bestow','Kicker','Multikicker'}
def kwbase(n):
    n=str(n).strip()
    if n.startswith('HIDDEN'): return n
    n=re.sub(r'^IfNew\s+','',n)
    if n.startswith('Partner with '): return 'Partner with'  # normalisé en déclencheur à l'enregistrement (HIDDEN_MAP / normHidden, 702.124j)
    if n.startswith('Landwalk '): return 'Landwalk'  # landwalk qualifié géré dans canBlock (702.14c)
    if re.fullmatch(r'Hexproof (?:Instant|Sorcery|Artifact|Creature|Enchantment|Planeswalker|Land|Battle|White|Blue|Black|Red|Green)',n): return 'Hexproof'  # forme abrégée Forge
    for pre in ('Protection from','Hexproof from'):
        if n.startswith(pre): return pre
    n=re.split(r'\s*[{:]|\s+(?=\d)',n)[0].strip()
    w=n.split(' ')[0]
    return w if w in PARAMW else n
# Liste blanche : mots-clés Forge que le moteur ne cite pas, mais dont l'effet est réalisé autrement. Chaque ligne :
# (regex du nom complet, sous-chaîne que le moteur doit contenir pour que l'exception reste valable (ou None), raison).
KW_WL=[
 (r'TypeCycling.*',None,"faux positif : le cyclage de type est déjà une activation depuis la main (zoneActs avec cycling:1, 702.29e)"),
 (r'Job select',None,"faux positif : la capacité est traduite en déclencheur tokenAttach (702.182a)"),
 (r'Sunburst',None,"faux positif : etbCounters {converge:1} compte les couleurs de mana dépensées (702.44a)"),
 (r'Modular Sunburst',None,"données : etbCounters converge + déclencheur « modular » (702.43a, 702.44a), voir tools/dev/u2.py"),
 (r'Mobilize.*',None,"faux positif : déclencheur d'attaque avec jetons engagés et attaquants sacrifiés à la fin du tour (702.181a)"),
 (r'Read ahead',None,"faux positif : etbChoose {readAhead} + déclencheurs de chapitres (702.155a)"),
 (r'Reinforce.*',None,"faux positif : zoneActs depuis la main (défausse + marqueurs), X compris via u2.py (702.77a)"),
 (r'Web-slinging.*',None,"faux positif : way webslinging (coût + renvoi d'une créature engagée, 702.188a)"),
 (r'Landwalk of chosen type',None,"faux positif : nameTpl {type}walk à partir du type choisi (702.14a)"),
 (r'Escape .*ExileFromGrave.*',None,"faux positif : way escape depuis le cimetière avec exil de cartes (702.138a)"),
 (r'Evoke ExileFromHand.*',None,"faux positif : way evoke avec coût supplémentaire exileHand (702.74a)"),
 (r'Unearth PayEnergy<\d+>',None,"faux positif : zoneActs d'exhumation avec coût d'énergie (702.84a)"),
 (r'Replicate PayEnergy<\d+>',None,"faux positif : repCosts avec coût d'énergie (702.56a)"),
 (r'Partner( Friends forever)?',None,"faux positif : règle de construction de deck (702.124), sans effet en cours de partie"),
 (r'Companion .*',None,"faux positif : règle de pré-partie hors jeu (702.139), l'effet en jeu est déjà dans la fiche"),
 (r'Partner with .+','Partner with (.+)',"engagé : déclencheur générique d'arrivée dans kwTrigs (702.124j)"),
 (r'Cumulative upkeep (S|PayLife<\d+>|Sac<\d+/[^>]+>|Draw<\d+/You>|Discard<\d+/Card>|GainLife<\d+/Player\.Opponent>|AddMana<\d+/[WUBRGC]>|AddCounter<.+|GainControl<.+|PutCardToLibFromSameGrave<.+)','Cumulative upkeep (.+)',"engagé : kwTrigs + unlessPay perCounter/scaleCost (702.24a), seulement les coûts que payCostNow sait payer"),
 (r'MustBeBlockedBy.*','MustBeBlockedBy',"engagé : contrôle des blocs dans blockIssues (509.1c)"),
 (r'Flashback Sac<.*','flashback Sac<',"engagé : coût de sacrifice du flashback dans xCosts (702.34a)"),
]
# Liste blanche : mots-clés que l'audit ne retrouve pas par leur nom mais dont l'effet est déjà réalisé autrement (vérifié sur 2 cartes
# chacun, lot u4). Chaque entrée : (motif, explication). Ne pas y mettre un mot-clé dont l'effet manque vraiment.
WHITE=[
 (r'^(Firebending|Soulshift( N)?|Level up|Reconfigure)$','traduit en déclencheur / activation dans la fiche (702.189a, 702.46a, 702.87a, 702.151a)'),
 (r'^Spree$|^Tiered$','modes avec coût additionnel (modeCost) dans spell.modes (702.172, 702.183a)'),
 (r'^Transmute$','capacité activée depuis la main : zoneActs de la fiche (702.53a)'),
 (r"^Doctor's companion$|^Partner (Survivors|Father & Son)$|^Partner$",'règle de construction de deck (702.124), sans effet en partie'),
 (r'^Partner with ','déclencheur d\'arrivée généré par partnerWith() au chargement (702.124j)'),
 (r'^Buyback Discard<|^Escape |^Freerunning |^Morph Reveal<|^Escalate |^Evoke','coût alternatif ou additionnel porté par ways / optCosts / escalateExtra dans la fiche'),
 (r'^Cumulative upkeep PayLife<\d+>$','entretien cumulatif en PV : branche dédiée du moteur (702.24a), test u4_cumulpv'),
 (r'^Recover PayLife<','déclencheur « Récupération » traduit dans la fiche (702.59a)'),
]
# Liste blanche (lot u1) : mots-clés sans effet propre dans le moteur, l'effet étant déjà réalisé autrement dans la fiche.
# Vérifiés par tests BI4_ : X minimum du flashback contrôlé à l'annonce ; entretien cumulatif à pile ou face payé par payCostNow.
WHITE+=[(r'^Flashback XMin\d+$','X minimum du flashback contrôlé à l\'annonce (107.1b), test BI4_motscles'),
 (r'^Cumulative upkeep FlipCoin<\d+>$','kwTrigs + payCostNow FlipCoin (702.24a), test BI4_motscles')]
KW_OK={'Devoid':'couleurs déjà vides dans la fiche (702.114a)','Teamwork':'coût optionnel « teamwork » dans optCosts + choix des deux modes (702.194a)',
 'For Mirrodin':"déclencheur d'arrivée avec jeton Rebelle attaché dans la fiche (702.163a)",'Beam me up':'voie de lancement « beamup » dans ways (702.196a)',
 'Ingest':'déclencheur de dégâts de combat exileTopDamaged dans la fiche (702.115a)'}
KW_OK_PRE={'Morph ':'coût de mue traduit dans ways[].turnUp (702.37)','Replicate ':'coût de réplique traduit dans repCosts (702.56a)','Buyback ':'coût de rachat traduit dans optCosts (702.27a)'}
# Liste blanche des mots-clés « inconnus » du moteur mais réalisés autrement (vérifié sur les fiches, voir tools/dev/u3_partial.py pour les cas lourds).
KW_OK_RE=re.compile(r"""^(?:
 Partner\b.*|Choose[ ]a[ ]Background|Companion[ ]Special                          # ne jouent qu'à la construction du deck (702.124, 702.139, 702.140) : rien à automatiser en partie
 |Escape\b.*|Living[ ]Weapon|Extort|Scavenge\b.*|Graft\b.*|Ravenous|Recover\b.*       # traduits dans la fiche : ways escape, action livingWeapon/extortDrain, zoneActs, déclencheur moveOneCounter, etbCounters xPaid, déclencheur payToDo
 |(?:Buyback|Echo|Evoke|Flashback|Morph|Replicate|Escalate|Entwine|Squad|Warp)\b.*<.*   # variantes à coût non mana : coûts traduits en optCosts/repCosts/ways (turnUp, extra) ou lus par payCostNow (Discard<>, Sac<>)
 |Soulshift[ ]N|Poisonous\b.*                                                    # kwTrigs du moteur (702.46a, 702.70a)
 |Landwalk[: ].+|Hexproof[ ][A-Za-z.]+                                            # canBlock (702.14c) et hexForge (702.11d)
 |Cumulative[ ]upkeep[ ](?:Sac|Discard|ExileFromGrave|Return)<.*                  # kwTrigs, coût multiplié par les marqueurs d'âge (702.24a)
)$""",re.X)
def kw_wl(b):
    return any(re.fullmatch(r,b) and (sub is None or sub in eng) for r,sub,_ in KW_WL)
def kw_known(b):
    if KW_OK_RE.match(b) or kw_wl(b) or any(re.search(p,b) for p,_ in WHITE) or b in KW_OK or any(b.startswith(p) for p in KW_OK_PRE): return True
    if b.startswith('HIDDEN') and ('"'+b+'"') in eng: return True  # clé de HIDDEN_MAP (nom exact, avec CARDNAME)
    if b.startswith('HIDDEN'):  # normalisés au chargement (registerCard) si la phrase figure dans le moteur
        ph=b[6:].strip().rstrip('.').replace('CARDNAME','')
        return len(ph)>8 and ph.lower()[:30] in ENGL
    if re.fullmatch(r'(?i)(?:snow )?\w+walk',b) and '/^(?:snow )?(\\w+)walk$/i' in eng: return True  # landwalk générique par regex
    return re.search(r"(?<![A-Za-z0-9_])"+re.escape(b.lower())+r"(?![A-Za-z0-9_])",ENGL) is not None
FILT={'filter','affects','target','srcFilter','attFilter','tgtFilter','zoneFilter','objFilter','pfilter','toFilter','attachF','attachedToF','zoneCountF','remCountF','srcF','f','filters','who'}
COND={'cond','pcond','oppCond','condition'}
COMB={'any','all','allOf','anyOf','not','and','or','none','one','either'}
KWK={'addKws':1,'kws':1,'kw':1}
EXTRA={'extra','castExtra','repCosts','optCosts','addCost'}
ABK={'abilities','ability','ab','abil','triggers','statics','reps'}
CATS=['mots-clés','op des parts','règles statiques (rule.type)','kind des capacités','kind des coûts supplémentaires','clés de cond','clés de filtres','événements de déclencheurs (on.event)','who','duration']
U={c:collections.defaultdict(lambda:[set(),None]) for c in CATS}  # valeur -> [cartes, exemple]
T={c:set() for c in CATS}  # cartes full touchées par au moins une valeur inconnue
def rec(cat,v,name,known):
    if known: return
    e=U[cat][v];e[0].add(name)
    if e[1] is None:e[1]=name
def keys_of(d,acc,depth=0):
    if depth>6:return
    if isinstance(d,dict):
        for k,v in d.items():
            acc.add(k)
            if k in COMB: keys_of(v,acc,depth+1)
    elif isinstance(d,list):
        for v in d: keys_of(v,acc,depth+1)
def walk2(o,par,name,seen):
    if isinstance(o,dict):
        if o.get('kind')=='keyword' and isinstance(o.get('name'),str):
            b=kwbase(o['name']);rec('mots-clés',b,name,kw_known(b))
        for k,v in o.items():
            if k in('addKws','kws') and isinstance(v,list):
                for x in v:
                    if isinstance(x,str): b=kwbase(x);rec('mots-clés',b,name,kw_known(b))
            elif k=='kw' and isinstance(v,str): b=kwbase(v);rec('mots-clés',b,name,kw_known(b))
            elif k=='op' and isinstance(v,str): rec('op des parts',v,name,val_known(v))
            elif k=='rule' and isinstance(v,dict) and isinstance(v.get('type'),str): rec('règles statiques (rule.type)',v['type'],name,val_known(v['type']))
            elif k=='kind' and isinstance(v,str):
                if par in ABK: rec('kind des capacités',v,name,val_known(v))
                elif par in EXTRA: rec('kind des coûts supplémentaires',v,name,val_known(v))
            elif k=='event' and par=='on' and isinstance(v,str): rec('événements de déclencheurs (on.event)',v,name,val_known(v))
            elif k in('who','who2') and isinstance(v,str): rec('who',v,name,val_known(v))
            elif k in('duration','dur','kwDur') and isinstance(v,str): rec('duration',v,name,val_known(v))
            if k in COND and isinstance(v,(dict,list)):
                a=set();keys_of(v,a)
                for x in a:
                    if x not in COMB: rec('clés de cond',x,name,x in IDS)
            if k in FILT and k!='who' and isinstance(v,(dict,list)):
                a=set();keys_of(v,a)
                for x in a:
                    if x not in COMB: rec('clés de filtres',x,name,x in IDS)
            walk2(v,k,name,seen)
    elif isinstance(o,list):
        for v in o: walk2(v,par,name,seen)
for f in glob.glob(R+'/www/db/cards_?.json'):
    for name,c in json.load(open(f,encoding='utf-8')).items():
        if c.get('cov')=='full': walk2(c,'',name,None)
for cat in CATS:
    d=U[cat];cards=set()
    for v,(cs,_) in d.items(): cards|=cs
    print(f"[{cat}] valeurs inconnues : {len(d)} ; cartes full touchées : {len(cards)}")
    for v,(cs,ex) in sorted(d.items(),key=lambda kv:-len(kv[1][0]))[:(999 if os.environ.get('AUDIT_ALL') else 10)]: print('  ',repr(v)[:70],len(cs),'carte(s) ex:',ex)

# ---- Clés de filtres inconnues de match() (y compris imbriquées : count, any, filter d'actions) ----
# « clés de filtres » ci-dessus accepte tout identifiant du moteur (ex. « sub ») : ici, seules les clés lues par match comptent.
_i=eng.index('function match(o,f,X,ctx)');_j=re.compile(r'\n(?:async )?function ').search(eng,_i+10).start()
MK=set(re.findall(r'\bf\??\.([A-Za-z_]\w*)',eng[_i:_j]))|{'attached','greatestPower','leastPower'}  # celles-là sont lues hors de match
FK={'filter','srcFilter','attFilter','tgtFilter','objFilter','zoneFilter','toFilter','attachedToF','srcF','attachF','attF'}
def fkeys(o,inf,name,bad):
    if isinstance(o,dict):
        if inf:
            for k in o:
                if k not in MK: bad[k].add(name)
        for k,v in o.items():
            if k in('zoneCountF','remCountF') and isinstance(v,list):
                for x in v: fkeys(x,isinstance(x,dict),name,bad)
            else: fkeys(v,k in FK or k=='count' and isinstance(v,dict) and 'of' not in v or inf and k in('any','allOf'),name,bad)
    elif isinstance(o,list):
        for v in o: fkeys(v,inf,name,bad)
bad=collections.defaultdict(set)
for f in glob.glob(R+'/www/db/cards_?.json'):
    for name,c in json.load(open(f,encoding='utf-8')).items():
        if c.get('cov')=='full': fkeys(c,False,name,bad)
print(f"[clés lues par match] inconnues : {len(bad)}")
for k,v in sorted(bad.items()): print('  ',repr(k),len(v),'carte(s) :','; '.join(sorted(v)[:4]))

import subprocess,sys
subprocess.run([sys.executable,R+"/tools/dev/oncecheck.py","--summary"])

# ---- Résumé des mots-clés (kwcheck.py : oracle et script Forge contre abilities, cartes full) ----
import subprocess,sys
print(subprocess.run([sys.executable,os.path.dirname(os.path.abspath(__file__))+'/kwcheck.py','--ex','3'],capture_output=True,text=True).stdout.rstrip())
