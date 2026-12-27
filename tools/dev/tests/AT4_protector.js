// Cemetery Protector : « si elle partage un type » au déclenchement et à la résolution (603.4).
module.exports=async(W,h)=>{
  const run=()=>h.js(`let g=0;while((S.pending.length||S.stack.length||pick)&&g++<20){if(pick){const q=pick.qs[pick.i];const o=(q.opts||q.a||[]).map(x=>x[0]);answer(q.pickN?[o[0]]:o[0]);}else if(S.pending.length)pushPending();else resolveTop();}render();0`);
  const tok=()=>h.js(`S.perms.filter(p=>p.card.token||/human/i.test(p.card.name)&&p.card.name!=='Cemetery Protector').length`);
  const cast=()=>h.jsa(`const c=clone(await dbCard('Elvish Mystic'));emit({type:'cast',card:c,player:'p1',n:1});return 0`);
  h.js(`pick=null;S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='main1';S.players.forEach(p=>['hand','library','graveyard','exile'].forEach(z=>Z(p.id,z).length=0));0`);
  await h.add('Grizzly Bears','graveyard','p2');
  const g=await h.add('Cemetery Protector','battlefield','p1');h.js(`emit({type:'etb',uid:'${g}',player:'p1'});0`);run();
  await cast();run();h.log('jetons',tok());
  await cast();h.js(`pushPending();takeCard(Z('p2','exile')[0].id);0`);run();h.log('carte partie avant résolution, jetons',tok());
};
