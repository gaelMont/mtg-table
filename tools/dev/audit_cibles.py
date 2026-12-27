"""Audit : recherches sans late sous un « if » et blessures dont « to » désigne un joueur. Usage : python3 -I tools/dev/audit_cibles.py (depuis la racine)."""
import json,glob,collections
PL=['eventPlayer','you','opps','all','defender','targetPlayer','iterPlayer','enchantedCtl','evAttackerCtl']
hit=collections.defaultdict(set)
def walk(o,anc,name):
    if isinstance(o,dict):
        d=o.get('do')
        if d and isinstance(o.get('to'),str): hit[(d,o['to'])].add(name)
        if d in('chooseFromZone',) and not o.get('late') and 'if' in anc:hit[('IF','lib' if 'library' in (o.get('from') or []) else 'other',o.get('ask'),o.get('random'))].add(name)
        for k,v in o.items():walk(v,anc+([d] if d else []),name)
    elif isinstance(o,list):
        for v in o:walk(v,anc,name)
def cards(d):
    if isinstance(d,dict):
        if 'abilities' in d or 'spell' in d or 'oracle' in d: yield d
        else:
            for v in d.values(): yield from cards(v)
    elif isinstance(d,list):
        for v in d: yield from cards(v)
for f in glob.glob('www/db/*.json'):
    for c in cards(json.load(open(f))): walk(c,[],c.get('name'))
for k,v in sorted(hit.items(),key=str):
    if k[0]=='IF': print('recherche dans un if sans late :',k[1],len(v),sorted(map(str,v)))
    elif k[0] in('damage','eachDamage') and k[1] in PL: print(k[0],'vers joueur',k[1],len(v),sorted(map(str,v)))
