# Résout les conflits de tools/lab/index.html par fusion à 3 voies au niveau des instructions (; { }).
import re,subprocess,tempfile,sys
p_='tools/lab/index.html';t=open(p_).read()
def split(s): return re.sub(r'([;{}])',r'\1\n',s)
def join(s): return re.sub(r'([;{}])\n',r'\1',s)
bad=0
def f(m):
  global bad
  o,b,th=m.groups();d=tempfile.mkdtemp()
  for n,s in (('o',o),('b',b),('t',th)): open(f'{d}/{n}','w').write(split(s))
  r=subprocess.run(['git','merge-file','-p',f'{d}/o',f'{d}/b',f'{d}/t'],capture_output=True,text=True)
  if r.returncode!=0:
    bad+=1;print(r.stdout[r.stdout.find('<<<<<<<')-300:r.stdout.find('>>>>>>>')+60]);return m.group(0)
  return join(r.stdout)
t=re.sub(r'<<<<<<< .*?\n(.*?)\|\|\|\|\|\|\| .*?\n(.*?)=======\n(.*?)>>>>>>> .*?\n',f,t,flags=re.S)
open(p_,'w').write(t);print('conflits restants',bad)
