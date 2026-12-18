import sys,os,re
out,base=sys.argv[1],sys.argv[2];S=lambda t:re.sub(r'(?m)^ +at .*\n','',t)
NZ=os.path.join(os.path.dirname(__file__),'noise.txt');NOISE=set(open(NZ).read().split()) if os.path.exists(NZ) else set()
diff=[];err=[];new=[]
for f in sorted(os.listdir(out)):
    t=S(open(os.path.join(out,f),errors='replace').read());n=f[:-4]
    if re.search(r'PAGE ERROR|TEST ERROR',t): err.append(n)
    b=os.path.join(base,f)
    if not os.path.exists(b): new.append(n)
    elif S(open(b,errors='replace').read())!=t and n not in NOISE: diff.append(n)
print(f"régression : {len(os.listdir(out))} tests ; différents : {' '.join(diff) or 'aucun'} ; nouveaux : {' '.join(new) or 'aucun'} ; erreurs : {' '.join(err) or 'aucune'}")
