"""Fusion à trois voies d'un fichier JSON en conflit (tokens.json et autres fichiers de www/db qu'apply_cards ne régénère pas).
Fusionne clé par clé ; échoue (code 1) si les deux branches changent différemment la même valeur.
Usage : python3 tools/dev/jsonmerge.py fichier   (pendant un merge en conflit)"""
import json,subprocess,sys
f=sys.argv[1]
def stage(n):
    r=subprocess.run(['git','show',f':{n}:{f}'],capture_output=True,text=True)
    return json.loads(r.stdout) if r.returncode==0 else None
NO=object();bad=[]
def merge(b,o,t,path):
    if o==t: return o
    if o==b: return t
    if t==b: return o
    if isinstance(o,dict) and isinstance(t,dict):
        b=b if isinstance(b,dict) else {}
        out={}
        for k in list(o)+[k for k in t if k not in o]:
            v=merge(b.get(k,NO),o.get(k,NO),t.get(k,NO),path+'/'+k)
            if v is not NO: out[k]=v
        return out
    bad.append(path);return o
B,O,T=stage(1),stage(2),stage(3)
R=merge(B if B is not None else {},O,T,'')
if bad or O is None or T is None: print(f,'conflit :',', '.join(bad[:5]));sys.exit(1)
json.dump(R,open(f,'w',encoding='utf-8'),ensure_ascii=False,separators=(',',':'))
