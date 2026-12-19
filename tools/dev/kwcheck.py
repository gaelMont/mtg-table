"""Contrôle des mots-clés : cartes « full » dont l'oracle porte un mot-clé (ligne de mots-clés seuls, en tête de ligne)
absent de `abilities` (kind keyword), ou l'inverse (mot-clé évergreen de la fiche absent de tout l'oracle).
Ignore les faces multiples (back / altMode) et les mots-clés cités dans du texte d'effet.
Usage : python3 tools/dev/kwcheck.py [--fix] [--ex N]
--fix : écrit dans tools/cards/ (puis `dk.sh apply`) les mots-clés manquants SÛRS ; le reste va dans tools/dev/kwcheck_report.txt."""
import json,glob,re,os,sys,collections
R=os.path.dirname(os.path.abspath(__file__))+'/../..'
FIX='--fix' in sys.argv
DB=os.environ.get('KW_DB',R+'/www/db');OUT=os.environ.get('KW_OUT',R+'/tools/cards')
EX=int(sys.argv[sys.argv.index('--ex')+1]) if '--ex' in sys.argv else 3
SIMPLE=['flying','first strike','double strike','deathtouch','haste','hexproof','indestructible','lifelink','menace','reach','trample',
 'vigilance','defender','flash','prowess','shroud','fear','intimidate','infect','skulk','shadow','horsemanship','flanking','banding']
COLORS='white|blue|black|red|green'
def key_of(tok):
    t=tok.strip().lower()
    if t in SIMPLE: return t,t.capitalize(),True
    m=re.fullmatch(r'ward (\{[^}]+\}(?:\{[^}]+\})*|\d+)',t)
    if m: return 'ward',tok.strip(),re.fullmatch(r'ward \{\d+\}',t) is not None
    if t.startswith('ward'): return ('ward',tok.strip(),False) if re.fullmatch(r'ward\s*[—-].*',t) else None
    m=re.fullmatch(r'protection from (.+)',t)
    if m: return 'protection',tok.strip(),re.fullmatch(r'protection from (%s)'%COLORS,t) is not None
    if t.startswith('hexproof from'): return 'hexproof from',tok.strip(),False
    if re.fullmatch(r'(?:[a-z]+ )?(?:[a-z]+walk|landwalk)',t) and ('walk' in t): return 'landwalk',tok.strip(),False
    return None
def oracle_kws(oracle):
    out=[];tier=False
    for line in oracle.split('\n'):
        if re.match(r'(LEVEL \d|STATION|\d+\+)',line.strip()): tier=True  # paliers (Level up, Station) : mots-clés conditionnels, gérés par des statiques
        if tier: continue
        l=re.sub(r'\s*\([^)]*\)','',line).strip()
        if not l: continue
        toks=[x for x in re.split(r'\s*[,;]\s*',l) if x]
        ks=[key_of(x) for x in toks]
        if ks and all(ks): out+=ks
    return out
FORGE=os.environ.get('FORGE','/home/claude/forge/repo/forge-gui/res')+'/cardsfolder'
IDX={}
for _d,_,_fs in os.walk(FORGE):
    for _f in _fs:
        if _f.endswith('.txt'):
            with open(_d+'/'+_f,encoding='utf-8') as _h: _l=_h.readline().strip()
            if _l.startswith('Name:'): IDX.setdefault(_l[5:],_d+'/'+_f)
def forge_kws(name):
    """Mots-clés « K: » du script Forge (source de référence), ou None si le script est introuvable."""
    p=IDX.get(name)
    if not p: return None
    lines=open(p,encoding='utf-8').read().split('\n')
    if any(l.startswith('AlternateMode:') or l.startswith('ALTERNATE') for l in lines): return None
    out=[]
    for l in lines:
        if not l.startswith('K:'): continue
        w=l[2:];b=w.split(':')[0].lower()
        if w.lower() in SIMPLE: out.append((w.lower(),w.capitalize(),True))
        elif b=='protection': out.append(('protection',None,False))
        elif b=='ward': out.append(('ward',None,False))
        elif b=='landwalk': out.append(('landwalk',None,False))
        elif b=='hexproof': out.append(('hexproof from',None,False))
    return out
def sheet_keys(c):
    s=collections.Counter()
    for a in c.get('abilities',[]):
        if a.get('kind')!='keyword': continue
        n=a['name'];t=n.lower()
        if t.startswith('hexproof') and t!='hexproof': s['hexproof from']+=1
        elif t.startswith('hexproof'): s['hexproof']+=1
        elif t.startswith('protection'): s['protection']+=1
        elif t.startswith('ward'): s['ward']+=1
        elif any(w.endswith('walk') for w in t.split(' ')[:2]): s['landwalk']+=1
        else: s[t]+=1
    return s
nof=0;miss=collections.defaultdict(list);extra=collections.defaultdict(list);n=0;fixes={}
for f in sorted(glob.glob(DB+'/cards_?.json')):
    for name,c in json.load(open(f,encoding='utf-8')).items():
        if c.get('cov')!='full' or 'back' in c or 'altMode' in c or '//' in name: continue
        n+=1;ok=oracle_kws(c.get('oracle',''));have=sheet_keys(c)
        # un mot-clé de la fiche peut être listé en doublon : compter par clé
        need=collections.Counter(k for k,_,_ in ok)
        other=' '.join(a.get('text','') for a in c.get('abilities',[]) if a.get('kind')!='keyword').lower()
        for k,full,safe in ok:
            if have[k]>0: have[k]-=1; continue
            if k=='hexproof' and sheet_keys(c)['hexproof from']: safe=False
            if other and k.split(' ')[0] in other: safe=False
            miss[k].append((name,full,safe))
        fk=forge_kws(name);low=c.get('oracle','').lower()
        if fk is not None:
            have=sheet_keys(c)
            for k,full,safe in fk:
                if have[k]>0: have[k]-=1; continue
                if any(m[0]==name and m[0] and k==kk for kk,v2 in miss.items() for m in v2): continue
                if k=='hexproof' and sheet_keys(c)['hexproof from']: safe=False
                if other and k.split(' ')[0] in other: safe=False
                miss[k].append((name,full or k,safe and full is not None))
            fcount=collections.Counter(k for k,_,_ in fk)
            for k,v in sheet_keys(c).items():
                if k in SIMPLE and v>fcount[k]: extra[k].append(name)
        else:
            nof+=1
            for k,v in sheet_keys(c).items():
                if k in SIMPLE and v>0 and not re.search(r'(?<![a-z])'+re.escape(k)+r'(?![a-z])',low): extra[k].append(name)
print(f"kwcheck : {n} cartes full (faces simples, {nof} sans script Forge) ; manquants {sum(len(v) for v in miss.values())} ; en trop {sum(len(v) for v in extra.values())}")
for k,v in sorted(miss.items(),key=lambda kv:-len(kv[1])): print(f"  manque {k}: {len(v)} ({sum(1 for x in v if x[2])} sûrs) ex: "+'; '.join(x[0] for x in v[:EX]))
for k,v in sorted(extra.items(),key=lambda kv:-len(kv[1])): print(f"  en trop {k}: {len(v)} ex: "+'; '.join(v[:EX]))
if FIX:
    sure=[(nm,full) for k,v in miss.items() for nm,full,s in v if s]
    doubt=[(k,nm,full) for k,v in miss.items() for nm,full,s in v if not s]
    byname=collections.defaultdict(list)
    for nm,full in sure: byname[nm].append(full)
    for nm,adds in byname.items():
        p=OUT+'/'+nm.replace('/','_')+'.json'
        k=nm[0].lower();k=k if 'a'<=k<='z' else '0'
        c=json.load(open(p,encoding='utf-8')) if os.path.exists(p) else json.load(open(f"{DB}/cards_{k}.json",encoding='utf-8'))[nm]
        have={a['name'].lower() for a in c['abilities'] if a.get('kind')=='keyword'}
        for a in adds:
            if a.lower() not in have: c['abilities'].insert(0,{'kind':'keyword','name':a})
        json.dump(c,open(p,'w',encoding='utf-8'),ensure_ascii=False)
    with open(os.environ.get('KW_REPORT',R+'/tools/dev/kwcheck_report.txt'),'w',encoding='utf-8') as o:
        o.write(f"Douteux (non corrigés) : {len(doubt)} manquants, {sum(len(v) for v in extra.values())} en trop\n\n== Manquants douteux ==\n")
        for k,nm,full in sorted(doubt): o.write(f"{nm} | oracle: {full} | clé: {k}\n")
        o.write("\n== Mot-clé de la fiche absent de l'oracle ==\n")
        for k,v in sorted(extra.items()):
            for nm in v: o.write(f"{nm} | fiche: {k}\n")
    print(f"corrigés : {len(sure)} mots-clés sur {len(byname)} cartes ; douteux : {len(doubt)+sum(len(v) for v in extra.values())} -> tools/dev/kwcheck_report.txt")
