#!/usr/bin/env python3
"""Met à jour data.json de l'artefact « Suivi des cartes » à partir de tmp/cov.json.

Usage : python3 -I tools/dev/mkexplo.py <data.json actuel> <cov.json> <sortie>
Garde la structure existante (éditions, artistes, impressions, variantes) et ne
réécrit que le statut et les manques de chaque carte, plus la date.
"""
import json, sys

old, cov, out = sys.argv[1:4]
d = json.load(open(old))
cv = json.load(open(cov))
statuts = d['statuts']
par_nom = {}
for x in cv['cartes']:
    par_nom.setdefault(x['nom'], (x['statut'], x.get('manques') or []))
manques, idx = [], {}
def mi(m):
    if m not in idx:
        idx[m] = len(manques); manques.append(m)
    return idx[m]
vus = 0
for c in d['cartes']:
    s = par_nom.get(c[0])
    if not s:
        c[4] = [mi(d['manques'][i]) for i in c[4]]
        continue
    vus += 1
    c[3] = statuts.index(s[0]) if s[0] in statuts else c[3]
    c[4] = [mi(m) for m in s[1]]
d['manques'] = manques
d['genere_le'] = cv.get('genere_le', d['genere_le'])
json.dump(d, open(out, 'w'), ensure_ascii=False, separators=(',', ':'))
print(f'{vus}/{len(d["cartes"])} cartes mises à jour, {len(manques)} manques distincts')
