// Wildfire Devils : joueur au hasard, il exile un éphémère/rituel de son cimetière, copie lançable (707.12)
module.exports=async(W,h)=>{
  h.js(`for(const p of S.players)for(const z of Object.keys(p.zones))p.zones[z]=[];S.active='p1';S.phase='main1';Math.random=()=>0.9;0`);
  await h.add('Lightning Bolt','graveyard','p2');await h.add('Grizzly Bears','graveyard','p2');
  const d=await h.add('Wildfire Devils','battlefield','p1');
  h.js(`emit({type:'etb',uid:'${d}'},R.X);pushPending();resolveTop();0`);
  h.log('question',h.js(`pick?pick.qs[pick.i].q:'-'`));
  h.js(`let g=0;while(pick&&g++<3){const q=pick.qs[pick.i];answer(q.pickN?q.opts.slice(0,1).map(o=>o[0]):[q.opts[0][0]]);}0`);
  for(const p of ['p1','p2'])h.log(p,'cimetière',h.js(`Z('${p}','graveyard').map(e=>e.card.name).join(',')`),'| exil',h.js(`Z('${p}','exile').map(e=>e.card.name+(e.card.copyCard?' (copie)':'')).join(',')`));
  h.log('à lancer',h.js(`S.stack.length+' '+JSON.stringify(S.loop?{stage:S.loop.stage,n:S.loop.castable?.length,free:S.loop.castFree}:null)`));
};
