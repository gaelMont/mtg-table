// Detention Sphere : cible non nommée Detention Sphere, exil de tous les permanents de même nom, retour quand elle part ; partie avant résolution, l'exil reste.
module.exports=async(W,h)=>{
  const step=()=>{for(let i=0;i<10&&h.js(`!!pick`);i++){const q=h.js(`pick.qs[pick.i]`);const v=q.opts?q.opts[0][0]:q.a[0][0];h.js(`answer(${JSON.stringify(q.pickN?[v]:v)})`);}};
  const names=()=>h.js(`S.perms.map(p=>p.controller+':'+p.card.name).sort().join()`);
  const exil=()=>h.js(`S.players.flatMap(p=>Z(p.id,'exile').map(e=>e.card.name)).sort().join()`);
  for(const early of [0,1]){
    h.js(`S.perms=[];S.stack=[];S.pending=[];pick=null;S.active='p1';S.phase='main1';for(const p of S.players)Z(p.id,'exile').length=0;0`);
    for(const [n,p] of [['Grizzly Bears','p2'],['Grizzly Bears','p2'],['Grizzly Bears','p1'],['Hill Giant','p2'],['Detention Sphere','p2']])await h.add(n,'battlefield',p);
    const c=await h.add('Detention Sphere','hand','p1');
    h.js(`const c=takeCard('${c}');cardToBattlefield(c.e,'p1');render();pushPending();0`);
    const ds=h.js(`S.perms.find(p=>p.controller==='p1'&&p.card.name==='Detention Sphere').uid`);
    h.log('cibles légales',h.js(`(()=>{const so=S.stack[S.stack.length-1]||S.pending[0];const X=compute(S).X;return S.perms.filter(p=>legalAny(p.uid,so.units?.[0]?.tfilter||so.units?.[0]?.filter,so.src,X).ok).map(p=>p.controller+':'+p.card.name).sort().join();})()`));
    h.js(`const b=S.perms.find(p=>p.controller==='p2'&&p.card.name==='Grizzly Bears').uid;const so=S.stack[S.stack.length-1];so.units[0].targets=[b];0`);
    if(early){h.js(`removePerm('${ds}','gy',compute(S).X);pushPending();0`);step();h.js(`resolveTop();render();0`);step();h.js(`resolveTop();render();0`);step();h.log('B partie avant :',names(),'| exil',exil());}
    else{h.js(`resolveTop();render();0`);step();h.log('A exil :',names(),'| exil',exil());h.js(`removePerm('${ds}','gy',compute(S).X);pushPending();resolveTop();render();0`);step();h.log('A retour :',names(),'| exil',exil());}
  }
};
