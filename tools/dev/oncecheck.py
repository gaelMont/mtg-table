"""Contrôle des limites d'usage dans les cartes « full » : « This ability triggers only once each turn » (turnLimit),
« Activate only once each turn / no more than twice each turn » (limit), « Activate only during your turn » (yourTurn),
« Activate only as a sorcery » (sorcery). Une capacité activée est reliée à sa ligne de « activations » par l'ordre
(même nombre) et le début du texte ; sinon : ambigu.
Usage : python3 tools/dev/oncecheck.py [--fix] [--list] [--summary]
  --fix : écrit les corrections sûres dans tools/cards/<Nom>.json (puis lancer dk.sh apply) et passe les cas ambigus en partial.
  Sans option : liste. --summary : une ligne (pour dk.sh audit)."""
import json,glob,re,sys,os
R=os.path.dirname(os.path.abspath(__file__))+'/../..'
NUM={'once':1,'twice':2,'two':2,'three':3,'four':4}
def num(s):
    s=s.lower().split()[0];return NUM.get(s)
LIM=re.compile(r"(?:only|no more than)\s+(once|twice|\w+ times?)\s+(?:each|per)\s+turn",re.I)
def sentences(t): return re.split(r"(?<=[.!?\"])\s+",t)
def need(a):
    """exigences lues dans le texte d'une capacité : dict(turnLimit|limit, yourTurn, sorcery, dothis)"""
    t=a.get('text','');k=a['kind'];r={}
    for s in sentences(t):
        m=LIM.search(s)
        if k=='triggered' or k=='static' or k=='other':
            if m and re.search(r"triggers",s,re.I): r['turnLimit']=num(m.group(1))
            elif m and re.search(r"do this",s,re.I): r['dothis']=num(m.group(1))
        if k in('activated','mana') and re.search(r"\bactivate",s,re.I):
            if m: r['limit']=num(m.group(1))
            if re.search(r"only during your turn|only on your turn|during your turn and",s,re.I) and not re.search(r"during your turn.{0,12}(upkeep|combat)",s,re.I): r['yourTurn']=1
            if re.search(r"only as a sorcery|any time you could cast a sorcery",s,re.I): r['sorcery']=1
    return r
def walk(o,path):
    """capacités (dict avec kind+text) du JSON d'une carte, imbriquées comprises (addAbility), avec leur chemin"""
    if isinstance(o,dict):
        if o.get('kind') in('triggered','activated','mana','static','other') and 'text' in o: yield path,o
        for k,v in o.items():
            if k in('abilities','activations','zoneActs') or isinstance(v,(dict,list)): yield from walk(v,path+[k])
    elif isinstance(o,list):
        for i,v in enumerate(o): yield from walk(v,path+[i])
def setp(c,path,k,v):
    for q in path: c=c[q]
    c[k]=v
def tail(x):
    x=re.sub(r"^[^:]*:\s*","",x or '');return re.sub(r"[^a-z]","",x.lower())[:14]
PERM=re.compile(r"(?:once (?:during each of your turns|each turn)|during each of your turns), you may (?:cast (?:a|an|one)\b|play (?:a|an|one)\b)",re.I)
def mayplay_sans_limite():
    """cartes « full » dont une phrase limite une permission de jouer (une fois par tour) sans oncePerTurn sur toutes leurs règles mayPlay limitées"""
    res=[]
    for f in sorted(glob.glob(R+'/www/db/cards_?.json')):
        for name,c in json.load(open(f,encoding='utf-8')).items():
            if c.get('cov')!='full':continue
            for a in c.get('abilities',[]):
                r=a.get('rule') or {}
                if r.get('type')=='mayPlay' and PERM.search(a.get('text','')) and not r.get('oncePerTurn'): res.append(name);break
    return res
def run(fix=False,out=print):
    stats=dict(det=0,auto=0,partial=0,ok=0);doubt=[];todo=[]
    for f in sorted(glob.glob(R+'/www/db/cards_?.json')):
        for name,c in json.load(open(f,encoding='utf-8')).items():
            if c.get('cov')!='full':continue
            ab=c['abilities'];acts=c.get('activations',[]);A=[i for i,a in enumerate(ab) if a['kind']=='activated']
            edits=[];amb=[];detected=False
            for pth,a in walk({'abilities':ab},[]):
                pth=pth[:]
                i=pth[1] if len(pth)==2 else None
                if len(pth)>2 and a['kind'] in('static','other'):continue
                if a['kind']=='other':continue
                if a['kind']=='static' and '"kind": "triggered"' in json.dumps(a):continue
                n=need(a)
                if not n:continue
                detected=True
                if a['kind']in('triggered','static','other'):
                    if 'dothis' in n:
                        if 'may' in a['text'].lower():
                            if not a.get('turnLimitAccept'): amb.append(f"{i}: « Do this only once » avec « may » (utiliser turnLimitAccept)")
                        elif a['kind']=='triggered' and not a.get('turnLimit'): edits.append((pth,'turnLimit',n['dothis']))
                    elif 'turnLimit' in n:
                        if a['kind']!='triggered': amb.append(f"{i}: limite sur capacité {a['kind']}")
                        elif a.get('turnLimit')!=n['turnLimit']: edits.append((pth,'turnLimit',n['turnLimit']))
                elif a['kind']=='mana':
                    for k in('limit',):
                        if k in n and a.get(k)!=n[k]: edits.append((pth,k,n[k]))
                    for k in('yourTurn','sorcery'):
                        if k in n and not a.get(k): amb.append(f"{i}: mana {k}")
                elif i is None and a.get("act") and all(a["act"].get(k)==v for k,v in n.items()): pass
                elif i is None: amb.append(f"{pth}: capacité activée accordée avec limite")
                else:
                    pool=[('activations',q,x) for q,x in enumerate(acts)]+[('zoneActs',q,x) for q,x in enumerate(c.get('zoneActs',[]))]
                    j=None;tt=tail(a['text'])[:8]
                    cand=[z for z in pool if tail(z[2].get('label'))[:8]==tt]
                    if len(cand)==1: j=cand[0]
                    elif len(A)==len(pool) and i in A: j=pool[A.index(i)]
                    if j is None: amb.append(f"{i}: activation introuvable");continue
                    for k,v in n.items():
                        if j[2].get(k)!=v: edits.append((['activations'if False else j[0],j[1]],k,v))
            if not detected:continue
            if not edits and not amb: stats['ok']+=1;continue
            stats['det']+=1
            if amb:
                stats['partial']+=1;doubt.append((name,amb,edits));todo.append((name,c,[],amb))
            else:
                stats['auto']+=1;todo.append((name,c,edits,[]))
    if fix:
        for name,c,edits,amb in todo:
            p=R+'/tools/cards/'+re.sub(r'[/:"?*<>|\\]','_',name)+'.json'
            if os.path.exists(p): c=json.load(open(p,encoding='utf-8'))
            if amb:
                c['cov']='partial';g=c.setdefault('gaps',[]);g.append("limite d'usage non reproductible avec certitude : "+'; '.join(amb))
            else:
                for pth,k,v in edits: setp(c,pth,k,v)
            json.dump(c,open(p,'w',encoding='utf-8'),ensure_ascii=False,indent=1)
    return stats,doubt,todo
if __name__=='__main__':
    a=sys.argv[1:];st,doubt,todo=run('--fix' in a)
    mp=mayplay_sans_limite()
    for n in mp: print(' ! permission « une fois par tour » sans oncePerTurn :',n)
    if '--summary' in a: print(f"oncecheck : {st['auto']} limites à corriger, {st['partial']} ambiguës, {st['ok']} conformes")
    else:
        print(st)
        for n,amb,e in doubt: print(' ?',n,amb)
        if '--list' in a:
            for n,c,e,am in todo:
                if e: print(' +',n,[(k,v) for _,k,v in e])
