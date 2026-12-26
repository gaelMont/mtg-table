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
def strip(t):
    """Retire rappels, capacités entre guillemets, conditions de déclenchement, coûts et tournures qui ne sont pas des effets."""
    t=re.sub(r'\([^()]*\)',' ',t);t=re.sub(r'"[^"]*"|“[^”]*”',' ',t);out=[]
    for l in t.lower().split('\n'):
        l=re.sub(r'^[^:.]*:',' ',l)                                  # coût d'une capacité activée
        l=re.sub(r'\b(?:when|whenever)\b[^,.]*,',' ',l)              # événement déclencheur
        l=re.sub(r'\bif [^,.]*\bwould\b[^,.]*,',' ',l)               # remplacement
        l=re.sub(r"\b(?:can't|cannot|don't|doesn't|not to|didn't|may not)(?: be)? \w+",' ',l)
        l=re.sub(r'as an additional cost[^.]*\.|(?:ward|kicker|flashback|escape|buyback|entwine)\s?—[^\n]*',' ',l)
        out.append(l)
    return '\n'.join(out)
def walk(o,tags,oracles):
    if isinstance(o,dict):
        for k,v in o.items():
            tags.add(k)
            if isinstance(v,str) and 'Draw<' in v: tags.add('drawcost')
            if isinstance(v,str) and 'GainLife<' in v: tags.add('gainlifecost')
            if isinstance(v,str) and 'Return<' in v: tags.add('returncost')
            if isinstance(v,str) and 'Sac<' in v: tags.add('saccost')
            if isinstance(v,str) and 'Mill<' in v: tags.add('millcost')
            if k in('dest','to','fate','zone','toZone','then','atEot') and isinstance(v,str): tags.add('dest:'+v)
            if k=='oracle' and isinstance(v,str): oracles.append(v)
            elif k in('do','type','op','kind','event','name','mode') and isinstance(v,str) and (k!='name' or len(v)<30 and ' ' not in v): tags.add(v)
            walk(v,tags,oracles)
    elif isinstance(o,list):
        for v in o: walk(v,tags,oracles)
EXCEPT={'untap':{'Fiery Gambit'},  # porté par la boucle « fiery » du moteur
        'sacrifice':{'Runesword',"The Toymaker's Trap"},  # actions dédiées runesword et numberGuess
        'draw':{"The Toymaker's Trap"}}
def scan():
    res={v:[] for v in V}
    for f in sorted(glob.glob(R+'/www/db/cards_?.json')):
        for name,c in json.load(open(f,encoding='utf-8')).items():
            if c.get('cov')!='full': continue
            tags=set();ors=[];walk(c,tags,ors);tags-={'oracle',name}
            txt=strip('\n'.join(ors))
            for v,(pat,acc) in V.items():
                m=re.search(pat,txt)
                if m and not tags&{'loop','autoLoop'} and name not in EXCEPT.get(v,()) and not any(re.search(acc,t,re.I) for t in tags): res[v].append((name,txt[max(0,m.start()-30):m.end()+50].replace('\n',' / ')))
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
