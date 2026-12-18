"""Résout les conflits git ligne à ligne par fusion à trois voies au caractère, quand les éditions ne se chevauchent pas.
Usage : python3 tools/dev/cmerge.py fichier   (pendant un merge en conflit)"""
import re,subprocess,difflib,sys
f=sys.argv[1];s=open(f).read()
base=subprocess.run(['git','show',':1:'+f],capture_output=True,text=True).stdout.split('\n')
def merge3(B,O,T):
    ops=[]
    for X in (O,T):
        for op in difflib.SequenceMatcher(None,B,X,autojunk=False).get_opcodes():
            if op[0]!='equal': ops.append((op[1],op[2],X[op[3]:op[4]]))
    ops=sorted(set(ops))
    for a,b in zip(ops,ops[1:]):
        if b[0]<a[1] or (a[0]==b[0] and a!=b): return None
    R=B
    for a,b,t in sorted(ops,reverse=True): R=R[:a]+t+R[b:]
    return R
def bestbase(o):
    c=[l for l in base if l[:60]==o[:60]] or base
    return max(c,key=lambda l:difflib.SequenceMatcher(None,l[:300],o[:300]).ratio())
out=[];pos=0;ok=True
for m in re.finditer(r'<<<<<<< [^\n]*\n(.*?)=======\n(.*?)>>>>>>> [^\n]*\n',s,re.S):
    O,T=m.group(1).split('\n')[:-1],m.group(2).split('\n')[:-1];res=[]
    if len(O)==len(T):
        for o,t in zip(O,T):
            if o==t or t in base: res.append(o);continue
            if o in base: res.append(t);continue
            r=merge3(bestbase(o),o,t)
            if r is None: ok=False;res.append('<<<<<<< ours\n'+o+'\n=======\n'+t+'\n>>>>>>> theirs')
            else: res.append(r)
    else: ok=False;res=['<<<<<<< ours']+O+['=======']+T+['>>>>>>> theirs']
    out.append(s[pos:m.start()]+'\n'.join(res)+'\n');pos=m.end()
out.append(s[pos:]);open(f,'w').write(''.join(out));print('OK' if ok else 'À VOIR')
