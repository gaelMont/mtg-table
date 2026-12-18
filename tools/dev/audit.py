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
    for pre in ('Protection from','Hexproof from'):
        if n.startswith(pre): return pre
    n=re.split(r'\s*[{:]|\s+(?=\d)',n)[0].strip()
    w=n.split(' ')[0]
    return w if w in PARAMW else n
# Liste blanche des mots-clés « inconnus » du moteur mais réalisés autrement (vérifié sur les fiches, voir tools/dev/u3_partial.py pour les cas lourds).
KW_OK=re.compile(r"""^(?:
 Partner\b.*|Choose[ ]a[ ]Background|Companion[ ]Special                          # ne jouent qu'à la construction du deck (702.124, 702.139, 702.140) : rien à automatiser en partie
 |Escape\b.*|Living[ ]Weapon|Extort|Scavenge\b.*|Graft\b.*|Ravenous|Recover\b.*       # traduits dans la fiche : ways escape, action livingWeapon/extortDrain, zoneActs, déclencheur moveOneCounter, etbCounters xPaid, déclencheur payToDo
 |(?:Buyback|Echo|Evoke|Flashback|Morph|Replicate|Escalate|Entwine|Squad|Warp)\b.*<.*   # variantes à coût non mana : coûts traduits en optCosts/repCosts/ways (turnUp, extra) ou lus par payCostNow (Discard<>, Sac<>)
 |Soulshift[ ]N|Poisonous\b.*                                                    # kwTrigs du moteur (702.46a, 702.70a)
 |Landwalk[: ].+|Hexproof[ ][A-Za-z.]+                                            # canBlock (702.14c) et hexForge (702.11d)
 |Cumulative[ ]upkeep[ ](?:Sac|Discard|ExileFromGrave|Return)<.*                  # kwTrigs, coût multiplié par les marqueurs d'âge (702.24a)
)$""",re.X)
def kw_known(b):
    if KW_OK.match(b): return True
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
