#!/usr/bin/env python3
"""Cartes « full » dont l'oracle porte une contrainte sans trace dans leur traduction (www/db, override compris).
Heuristique : un suspect est à relire, pas forcément faux.
Usage : python3 -I tools/dev/oracle_audit.py [mj.json]   -> écrit tools/dev/suspects_oracle.txt (les plus réimprimées d'abord)."""
import json, glob, re, sys, os, collections

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
MJ = sys.argv[1] if len(sys.argv) > 1 else '/home/claude/data/mj.json'
TEXTE = {'oracle', 'text', 'label', 'q', 'name', 'prompt', 'title'}  # champs qui recopient l'anglais : ne prouvent rien

# motif : (expression dans l'oracle, preuve attendue dans « clé:valeur » de la traduction)
MOTIFS = {
    'total mana value': (r'total mana value', r'sumMvMax|mvTotal|capTotal|sumMax|sumW|maxTotal|sumOf|paidTotal|totalMv|sumMv|remVal:mv'),
    'different': (r'different (mana values?|names?|powers?|controllers?|colors?|card types?)|with different',
                  r'diff|distinct|sameCtl|unique|notSameName|mostSameName|names|Names'),
    'mana value X or less': (r'mana value (\d+|X) or (less|greater)',
                             r'mvMax|mvMin|mvLE|mvLe|mvLt|xMin|"mv[A-Za-z]*"|mv:|Mv[A-Z][A-Za-z]*:|sumMvMax|evMv|tgtMv'),
    'from a graveyard': (r'from (a|your|an opponent\'s|their|that player\'s|its owner\'s) graveyard', r'graveyard|gy|Gy|yard|reanimate'),
    'you may': (r'\byou may\b', r'may|May|opt|Opt|min:0\b|upTo|upto|unlessPay|payToDo|rule|Rule|alt|free|Free|minT[A-Za-z]*:0\b|maxTargets:|etbPayUntap|etbReveal|openingHand|"exert"|"ways"|repeat|cascade|discover|chooseIf'),
    'up to': (r'\bup to (one|two|three|four|five|six|seven|X|that many|\d+)\b', r'upTo|upto|min|Min|opt|may|max|Max|capTotal|xPaid'),
    'only if': (r'\bonly if\b', r'cond|Cond|\bif|only|Only|restrict|zone:graveyard|"zoneActs"|yourTurn|phases:'),
    'unless': (r'\bunless\b', r'unless|Unless|cond|Cond|\bif|not|Not|tax|Tax|nonMana|etbPayUntap|etbReveal|etbTapped|orType|castWay'),
}

def traces(o, out):
    if isinstance(o, dict):
        for k, v in o.items():
            if k in TEXTE:
                continue
            out.append(f'"{k}"')
            if isinstance(v, (dict, list)):
                out.append(f'{k}:'); traces(v, out)
            else:
                out.append(f'{k}:{v}')
    elif isinstance(o, list):
        for v in o:
            if isinstance(v, (dict, list)):
                traces(v, out)
            else:
                out.append(str(v))

def oracles(o, out):
    if isinstance(o, dict):
        for k, v in o.items():
            if k == 'oracle' and isinstance(v, str):
                out.append(v)
            else:
                oracles(v, out)
    elif isinstance(o, list):
        for v in o:
            oracles(v, out)

def sans_rappel(t):
    while True:
        n = re.sub(r'\([^()]*\)', '', t)
        if n == t:
            return t
        t = n

# tournures que le moteur gère sans marque dans la carte
GERE = [r'[Yy]ou may choose new targets for (the|that|those) cop(y|ies)\.?',
        r'[Ss]earch(es)? [^.\n]*library[^.\n]*up to [^.\n]*\.']  # fouille d'une zone cachée : on peut trouver moins (701.23b)

def main():
    db = {}
    for f in sorted(glob.glob(os.path.join(ROOT, 'www/db/cards_?.json'))):
        db.update(json.load(open(f, encoding='utf-8')))
    cnt = collections.Counter()
    for st in json.load(open(MJ, encoding='utf-8'))['sets']:
        for n in {c['name'] for c in st.get('cards') or []}:
            cnt[n] += 1
    sus = []
    for nom, c in db.items():
        if c.get('cov') != 'full':
            continue
        o = []; oracles(c, o)
        texte = sans_rappel('\n'.join(o))
        for g in GERE:
            texte = re.sub(g, '', texte)
        t = []; traces(c, t); t = '\n'.join(t)
        manque = [m for m, (ro, rj) in MOTIFS.items() if re.search(ro, texte, re.I) and not re.search(rj, t, re.M)]
        if manque:
            pop = max(cnt.get(nom, 0), cnt.get(nom.split(' // ')[0], 0))
            sus.append((-pop, nom, manque))
    sus.sort()
    with open(os.path.join(ROOT, 'tools/dev/suspects_oracle.txt'), 'w', encoding='utf-8') as f:
        f.write('# éditions | carte | motifs sans trace (tools/dev/oracle_audit.py)\n')
        for p, nom, m in sus:
            f.write(f'{-p}\t{nom}\t{", ".join(m)}\n')
    par = collections.Counter(m for _, _, ms in sus for m in ms)
    print(len(sus), 'suspects', dict(par))

main()
