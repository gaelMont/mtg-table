// Repeated Reverberation : copie double du prochain éphémère/rituel ou de la prochaine capacité de loyauté (603.7, 707.10c).
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.active='p1';S.phase='main1';0`);
  const drain=()=>{for(let i=0;i<20;i++){h.js(`if(S.pending.length)pushPending();0`);while(h.js(`!!pick`)){const q=h.js(`pick.qs[pick.i]`);const v=q.a?q.a[q.a.length-1][0]:q.opts?[q.opts[0][0]]:'yes';h.js(`answer(${JSON.stringify(v)})`);}if(!h.js(`S.stack.length`))break;h.js(`resolveTop();0`);}};
  const cast=async(n,tg)=>{const c=await h.add(n,'hand','p1');h.js(`openCheck(Z('p1','hand').find(e=>e.id==='${c}').card,'p1','cast',null,null,'${c}');pick.sel=${JSON.stringify(tg?{'0':[tg]}:{})};render();doStack();0`);};
  const life=()=>h.js(`S.players.map(p=>p.life).join('/')`);
  await cast('Repeated Reverberation');drain();
  h.log('différée',h.js(`(S.delayed||[]).length`));
  await cast('Lightning Bolt','P:p2');drain();h.log('Foudre x3',life(),'différée',h.js(`(S.delayed||[]).length`));
  await cast('Lightning Bolt','P:p2');drain();h.log('Foudre suivante x1',life());
  // contrecarré en réponse : les copies sont quand même créées (ruling 2019-07-12)
  await cast('Repeated Reverberation');drain();
  await cast('Lightning Bolt','P:p2');h.js(`pushPending();S.stack=S.stack.filter(x=>x.kind!=='spell');0`);drain();h.log('original contrecarré : 2 copies',life());
  // capacité de loyauté
  await cast('Repeated Reverberation');drain();
  const l=await h.add('Liliana of the Dark Realms','battlefield','p1');h.js(`S.perms.find(p=>p.uid==='${l}').counters.loyalty=3;0`);
  for(let i=0;i<4;i++)await h.add('Swamp','library','p1');
  const n0=h.js(`Z('p1','hand').length`);
  h.js(`openCheck(null,null,'ability','${l}',0);pick.sel={};render();doStack();0`);drain();
  h.log('+1 x3 : cartes',h.js(`Z('p1','hand').length`)-n0,'loyauté',h.js(`S.perms.find(p=>p.uid==='${l}').counters.loyalty`));
};
