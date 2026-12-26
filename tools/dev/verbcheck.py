"""Audit « verbes » : pour chaque carte full, les verbes d'effet simples de l'oracle doivent avoir une action
correspondante quelque part dans la fiche. Heuristique : des suspects, pas des certitudes.
Usage : python3 tools/dev/verbcheck.py [--verbe untap] [--liste] [--resume]"""
import json,glob,re,os,sys,collections
R=os.path.dirname(os.path.abspath(__file__))+'/../..'
N=r'(?:a|an|one|two|three|four|five|six|seven|x|\d+|that many)'
# verbe : (motif dans l'oracle, motif accepté parmi les actions / clés / types de la fiche)
V={
 'untap':(r"\buntaps? (?!step|symbol|during)",r'untap(?!ped)|^untapAll'),
 'tap':(r"\btaps? (?:target|up to|all|each|another|that|those|it\b|them\b|enchanted)",r'^tap(?!X|ped|Power)|tapother|tapsel|tapx|^tapped$|tapOrUntap|enterTapped'),
 'draw':(rf"\bdraws? (?:{N}|an additional|cards equal)(?: additional)? ?cards?",r'draw|wheel'),
 'gainLife':(r"\bgains? (?:\d+ |x |that much |one |two |three )?life\b",r'gainlife|lifelink|setlife|exchangelife|drain|oppgain|^gain$|gaintoughness'),
 'loseLife':(r"\bloses? (?:\d+ |x |that much |half [^.]{0,20})life\b",r'loselife|drain|setlife|paylife|exchangelife'),
 'token':(rf"\bcreates? {N} [^.]*?\btokens?\b",r'token|incubate|amass|investigate|populate|fabricate|endure'),
 'destroy':(r"\bdestroys? (?:target|all|each|that|up to|another|it\b|them\b|those|enchanted)",r'destroy'),
 'exile':(r"\bexiles? (?:up to \w+ )?(?:other |another )?target",r'exile|airbend|champion'),
 'bounce':(r"\breturns? (?![^.]*\bcard)[^.]*?\bto (?:its|their) owner'?s'? hands?",r'bounce|return|hand'),
 'scry':(r"\bscry (?:\d|x\b)",r'scry'),
 'surveil':(r"\bsurveil (?:\d|x\b)",r'surveil'),
 'mill':(rf"\bmills? (?:{N}|cards|half)",r'mill'),
 'counter':(r"\bcounters? target [^.]*?(?:spell|ability)",r'^counter(?!s$)|countertarget'),
 'sacrifice':(r"\bsacrifices? ",r'sac|balance|eachkeep|keepup'),
}
# Verbes ajoutés (J2) : le motif accepté est cherché dans les tags ET dans toutes les valeurs de la fiche hors textes affichés.
KWG=r'(?:flying|first strike|double strike|deathtouch|trample|lifelink|haste|vigilance|reach|menace|hexproof|indestructible)'
C=r'(?:a|an|one|two|three|four|five|six|seven|eight|nine|ten|x|\d+|that many)'
W={
 'damage':(r"\bdeals? (?:\d+|x|that much) damage",r'damage|dmg|fight|fiery|preventforeign'),
 'counters':(rf"\bputs? {C} (?:additional )?\+1/\+1 counters?",r'counter(?!_|target|unless|play|all)|ctr|p1p1|monstrosity|adapt|bolster|renown|fabricate|evolve|amass|explore|endure|training|backup|dethrone|devour|modular|support|outlast|earthbend|awaken|monstrous|saddle|amplify|bloodthirst|graft|riot|unleash|mentor|connive|populate_no'),
 'discard':(rf"\bdiscards? (?:{C} [^.]{{0,20}}?cards?|your hand|their hand|his or her hand|that card|those cards)",r'discard|wheel|connive|loot|cycling|madness'),
 'search':(r"\bsearch(?:es)? (?:your|their|its (?:owner|controller)'s|that player's|target (?:player|opponent)'s) (?:graveyard, hand,? and |graveyard and |hand and/or )?library",r'search|tutor|library|cycling|transmute|fetch|cultivate'),
 'shuffle':(r"\bshuffles?\b(?! only)",r'shuffle|library|search|tutor|cycling|wheel|polydestroyed'),
 'mana':(r"\badds? (?:\{[wubrgcs0-9x/]+\}|(?:one|two|three|x|that much) mana|an amount of)",r'mana|ritual|^produces|pooladd|treasure'),
 'pump':(r"\bgets? [+-](?:\d+|x)/[+-](?:\d+|x) [^.]*?until end of turn|until end of turn,[^.]*?\bgets? [+-](?:\d+|x)/[+-](?:\d+|x)",r'modpt|pump|setpt|doublept|[+-]\d+/[+-]|^numatt|^numdef|exalted|flanking|bushido|prowess|battlecry|melee|rampage'),
 'gainKw':(rf"\bgains? {KWG}\b[^.]*?until end of turn|until end of turn,[^.]*?\bgains? {KWG}\b",r'addability|addkw|kws?$|keyword|grant|effect|addtype|^kw|gainkw|pumpkw|riot|spenthaste'),
 'cantBlock':(r"\bcan't block\b(?! alone)",r"can'?t ?block|cantblock|noblock|cantbeblock|unblockable|decayed|restrict|detain|suspect|blocktax|maxblockers"),
 'fight':(r"\bfights?\b(?! for)",r'fight'),
 'proliferate':(r"\bproliferates?\b",r'proliferat'),
 'investigate':(r"\binvestigates?\b",r'investigat|c_a_clue'),
 'explore':(r"\bexplores?\b",r'explore'),
 'goad':(r"\bgoads?\b",r'goad'),
 'treasure':(rf"\bcreates? {C} [^.]*?\btreasure tokens?",r'treasure'),
 'clue':(rf"\bcreates? {C} [^.]*?\bclue tokens?",r'clue|investigat'),
 'food':(rf"\bcreates? {C} [^.]*?\bfood tokens?",r'food|forage_no'),
}
TEXTES={'oracle','text','label','prompt','desc','msg','title','flavor'}
def strip(t,neg=True):
    """Retire rappels, capacités entre guillemets, conditions de déclenchement, coûts et tournures qui ne sont pas des effets."""
    t=re.sub(r'\([^()]*\)',' ',t);t=re.sub(r'"[^"]*"|“[^”]*”',' ',t);out=[]
    for l in t.lower().split('\n'):
        l=re.sub(r'^[^:.]*:',' ',l)                                  # coût d'une capacité activée
        l=re.sub(r'\b(?:when|whenever)\b[^,.]*,',' ',l)              # événement déclencheur
        l=re.sub(r'\bif [^,.]*\bwould\b[^,.]*,',' ',l)               # remplacement
        if neg: l=re.sub(r"\b(?:can't|cannot|don't|doesn't|not to|didn't|may not)(?: be)? \w+",' ',l)
        l=re.sub(r'as an additional cost[^.]*\.|(?:ward|kicker|flashback|escape|buyback|entwine)\s?—[^\n]*',' ',l)
        out.append(l)
    return '\n'.join(out)
def walk(o,tags,oracles,vals=None):
    if isinstance(o,dict):
        for k,v in o.items():
            tags.add(k)
            if vals is not None and k not in TEXTES:
                vals.add(k)
                if isinstance(v,str): vals.add(v)
                if isinstance(v,list): vals.update(x for x in v if isinstance(x,str))
            if isinstance(v,str) and 'Draw<' in v: tags.add('drawcost')
            if isinstance(v,str) and 'GainLife<' in v: tags.add('gainlifecost')
            if isinstance(v,str) and 'Return<' in v: tags.add('returncost')
            if isinstance(v,str) and 'Sac<' in v: tags.add('saccost')
            if isinstance(v,str) and 'Mill<' in v: tags.add('millcost')
            if k in('dest','to','fate','zone','toZone','then','atEot') and isinstance(v,str): tags.add('dest:'+v)
            if k=='oracle' and isinstance(v,str): oracles.append(v)
            elif k in('do','type','op','kind','event','name','mode') and isinstance(v,str) and (k!='name' or len(v)<30 and ' ' not in v): tags.add(v)
            walk(v,tags,oracles,vals)
    elif isinstance(o,list):
        for v in o: walk(v,tags,oracles,vals)
EXCEPT={'untap':{'Fiery Gambit'},  # porté par la boucle « fiery » du moteur
        'sacrifice':{'Runesword',"The Toymaker's Trap"},  # actions dédiées runesword et numberGuess
        'draw':{"The Toymaker's Trap"}}
DECL={'on','event','events','cond','conditions','condition','when','filter','target','targets','activation','types','sub','colors','cov','mana_cost'}
def effets(o,out):
    """Valeurs de la fiche hors textes affichés et hors déclencheurs, conditions, filtres et cibles (pour les verbes de W)."""
    if isinstance(o,dict):
        for k,v in o.items():
            if k in DECL or k in TEXTES or (k=='name' and 'cov' in o): continue
            out.add(k); effets(v,out)
    elif isinstance(o,list):
        for v in o: effets(v,out)
    elif isinstance(o,str): out.add(o)
# Faux positifs vérifiés à la main
FAUX={'shuffle':{'Backup Plan','Caller of the Untamed','Volatile Chimera'},  # avant la partie (complot, draft)
 'discard':set(),
}
def scan():
    res={v:[] for v in list(V)+list(W)}
    for f in sorted(glob.glob(R+'/www/db/cards_?.json')):
        for name,c in json.load(open(f,encoding='utf-8')).items():
            if c.get('cov')!='full': continue
            tags=set();ors=[];vals=set();walk(c,tags,ors);effets(c,vals);tags-={'oracle',name};vals-={name}
            brut='\n'.join(ors);txt=strip(brut)
            if tags&{'loop','autoLoop'}: continue
            sansModes=re.sub(r'•[^\n—]*—','• ',brut)                  # titres de mode (« Fight the Current — »)
            for v,(pat,acc) in list(V.items())+list(W.items()):
                t2=txt
                if v in W:
                    t2=strip(sansModes,neg=(v!='cantBlock'))
                    t2=t2.replace(name.lower(),'~')                      # le nom de la carte n'est pas un verbe
                m=re.search(pat,t2)
                if not m or name in EXCEPT.get(v,()) or name in FAUX.get(v,()): continue
                pool=vals if v in W else tags
                if not any(re.search(acc,t,re.I) for t in pool): res[v].append((name,t2[max(0,m.start()-30):m.end()+50].replace('\n',' / ')))
    return res
if __name__=='__main__':
    res=scan();a=sys.argv[1:]
    if '--resume' in a: print('audit verbes (suspects) :',' '.join(f'{v}={len(l)}' for v,l in res.items()))
    else:
        only=a[a.index('--verbe')+1] if '--verbe' in a else None
        for v,l in res.items():
            if only and v!=only: continue
            print(f'{v} : {len(l)} suspects')
            for n,x in (l if '--liste' in a else l[:3]): print('  ',n,'|',x[:110])
