// Deux Mystic Reflection : le contrôleur du permanent qui arrive choisit l'ordre (616.1).
module.exports=async(W,h)=>{
  const names=()=>h.js(`render();S.perms.map(p=>R.X.objs[p.uid].name+(p.card.token?'(j)':'')).join(', ')`);
  const q=()=>h.js(`pick?pick.qs[pick.i].a?.map(x=>x[1]).join(' / '):'aucune question'`);
  const spell=async(n,t)=>{const id=await h.add(n,'hand','p1');h.js(`openCheck(Z('p1','hand').find(e=>e.id==='${id}').card,'p1','cast',null,null,'${id}');${t?`pick.sel={'0':['${t}']};`:''}render();doStack();0`);h.js(`resolveTop();0`);};
  for(const [sp,rep] of [['Grizzly Bears',['0']],['Grizzly Bears',['1']],['Raise the Alarm',['0','1']]]){
    h.js(`S.perms=[];S.stack=[];S.pending=[];S.entCopy=[];S.mpool={};S.active='p1';S.phase='main1';pick=null;0`);
    const a=await h.add('Colossal Dreadmaw','battlefield','p2'),b=await h.add('Llanowar Elves','battlefield','p2');
    await spell('Mystic Reflection',a);await spell('Mystic Reflection',b);
    await spell(sp);
    for(const r of rep){h.log(' ?',q());if(h.js(`!!pick`))h.js(`answer('${r}')`);}
    h.log(sp,rep.join('+'),'|',names());
  }
};
