// Geode Rager : provoque chaque créature du joueur ciblé présente à la résolution (701.15a)
module.exports=async(W,h)=>{
  h.js(`pick=null;S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.active='p1';S.phase='main1';render();0`);
  await h.add('Geode Rager','battlefield','p1');await h.add('Grizzly Bears','battlefield','p2');await h.add('Serra Angel','battlefield','p2');await h.add('Grizzly Bears','battlefield','p1');
  h.js(`S.pending=[];0`);
  const f=await h.add('Forest','battlefield','p1');
  h.js(`emit({type:'etb',uid:'${f}'},compute(S).X);render();0`);
  for(let i=0;i<8&&h.js(`!!(S.pending.length||S.stack.length)`);i++){h.js(`if(S.pending.length){S.pending[0].sel=['P:p2'];pushPending();}else resolveTop();render();0`);}
  h.log(h.js(`S.perms.map(p=>p.card.name+' '+p.controller+(p.goadedBy?' provoquée par '+Object.keys(p.goadedBy):'')).join(' | ')`));
};
