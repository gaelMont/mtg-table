// Permission de lancer avec surcoût sauf cible parmi ses créatures (Mavinda)
module.exports=async(W,h)=>{
  const run=()=>h.js(`let g=0;while((S.pending.length||S.stack.length||pick)&&g++<30){if(pick){const q=pick.qs?.[pick.i];if(!q){doStack();continue;}const o=(q.opts||q.a||[]).map(x=>x[0]);answer(q.pickN?o.slice(0,q.pickN):[o[0]]);}else if(S.pending.length)pushPending();else resolveTop();}0`);
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.emblems=[];for(const p of S.players){for(const z of Object.keys(p.zones))p.zones[z]=[];}S.active='p1';S.phase='main1';0`);
  const m=await h.add("Mavinda, Students' Advocate");const b2=await h.add('Grizzly Bears','battlefield','p2');
  const gg=await h.add('Giant Growth','graveyard','p1');
  h.js(`R.X=compute(S).X;openCheck(null,null,'ability','${m}',0);pick.sel={0:['Z:${gg}']};render();doStack();0`);run();
  const cost=(t)=>h.js(`(()=>{R.X=compute(S).X;openCheck(locate('${gg}').e.card,'p1','cast',null,null,'${gg}');pick.sel={0:['${t}']};pick.qs=[];const c=costOf(pick);pick=null;return c;})()`);
  h.log('cible ma créature :',cost(m),'| créature adverse :',cost(b2));
  await h.add('Forest');
  h.js(`R.X=compute(S).X;openCheck(locate('${gg}').e.card,'p1','cast',null,null,'${gg}');pick.sel={0:['${m}']};render();doStack();0`);run();
  h.log('après résolution : exil',h.js(`Z('p1','exile').map(e=>e.card.name).join()`),'cimetière',h.js(`Z('p1','graveyard').length`));
};
