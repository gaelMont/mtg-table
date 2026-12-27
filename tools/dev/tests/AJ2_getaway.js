// Getaway Car : la cible doit avoir piloté ce tour (702.122c) ; « jusqu'à une »
module.exports=async(W,h)=>{
  h.js(`pick=null;S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.active='p1';S.phase='main1';render();0`);
  const v=await h.add('Getaway Car','battlefield','p1'),a=await h.add('Grizzly Bears','battlefield','p1'),b=await h.add('Serra Angel','battlefield','p1');
  h.js(`S.pending=[];openCheck(null,null,'ability','${v}',0);(pick.xs??={})[0]=['${a}'];render();doStack();0`);
  for(let i=0;i<8&&h.js(`!!(S.pending.length||S.stack.length)`);i++)h.js(`if(S.pending.length)pushPending();else resolveTop();render();0`);
  h.log('cibles légales :',h.js(`(()=>{const X=compute(S).X;const ab=S.perms.find(p=>p.uid==='${v}').card.abilities.find(x=>x.kind==='triggered');return Object.values(X.objs).filter(o=>match(o,ab.target,X,{src:'${v}',controller:'p1'})).map(o=>o.name).join(', ')})()`));
  h.js(`S.phase='combat';emit({type:'attacks',uid:'${v}'},compute(S).X);render();0`);
  h.js(`S.pending[0].sel=['${a}'];pushPending();render();0`);h.js(`resolveTop();render();0`);
  h.log('sur le champ',h.js(`S.perms.map(p=>p.card.name).join(', ')`),'; main',h.js(`Z('p1','hand').map(e=>e.card.name).filter(n=>/Bears|Angel/.test(n)).join(', ')`));
};
