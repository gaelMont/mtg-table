// Light Up the Night : X blessures, X+1 si la cible est une créature ou un planeswalker (608.2b, ciblage évalué à la résolution).
module.exports=async(W,h)=>{
  const cast=(tg,x)=>h.js(`const e=Z('p1','hand').find(x=>x.card.name==='Light Up the Night');const uid='s'+(S.nextId++);S.stack.push({uid,kind:'spell',name:e.card.name,text:e.card.oracle,card:e.card,controller:'p1',src:{...e,controller:'p1'},srcUid:null,perm:null,units:[{...unitOf(e.card.spell,''),targets:${JSON.stringify(tg)}}],params:{X:${x}},forced:false,thisAb:null});pushPending();resolveTop();0`);
  h.js(`S.perms=[];S.stack=[];S.active='p1';S.phase='main1';P_('p2').life=20;0`);
  const b=await h.add('Hill Giant','battlefield','p2');
  await h.add('Light Up the Night','hand','p1');await h.add('Light Up the Night','hand','p1');
  cast(['P:p2'],3);h.log('joueur, X=3 : PV',h.js(`P_('p2').life`));
  cast([b],3);h.log('créature, X=3 : dégâts',h.js(`S.perms.find(x=>x.uid==='${b}')?.damage||0`));
};
