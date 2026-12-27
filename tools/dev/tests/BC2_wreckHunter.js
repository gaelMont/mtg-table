// Wreck Hunter : une Pierre de puissance engagée par carte non-terrain du cimetière du joueur ciblé venue du champ de bataille ce tour-ci
module.exports=async(W,h)=>{
  h.js(`pick=null;S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='main1';S.turn=5;for(const p of S.players)Z(p.id,'graveyard').length=0;0`);
  for(const n of ['Grizzly Bears','Forest','Sol Ring']){const u=await h.add(n,'battlefield','p2');h.js(`removePerm('${u}','gy',compute(S).X);0`);}
  await h.add('Shock','graveyard','p2');
  const old=await h.add('Grizzly Bears','battlefield','p2');h.js(`S.turn=4;removePerm('${old}','gy',compute(S).X);S.turn=5;0`);
  h.log('cimetière p2',h.js(`Z('p2','graveyard').length`));
  const s=await h.add('Wreck Hunter','battlefield','p1');
  h.js(`S.pending=[];emit({type:'etb',uid:'${s}',obj:compute(S).X.objs['${s}']},compute(S).X);S.pending[0].sel=['P:p2'];pushPending();render();0`);
  h.log('pile',h.js(`S.stack.length`),'question',h.js(`pick?pick.mode:'aucune'`),h.js(`JSON.stringify(cardByName('Wreck Hunter').abilities.map(x=>x.kind))`));
  h.log('unités',h.js(`JSON.stringify((S.stack[0].units||[]).map(u=>u.targets))`));h.js(`resolveTop();render();0`);h.log('résolution réelle :',h.js(`S.perms.filter(p=>p.card.name==='Powerstone').length+' / question '+(pick?pick.mode:'aucune')`));h.js(`S.perms=S.perms.filter(p=>p.card.name!=='Powerstone');0`);
};
