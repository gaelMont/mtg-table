// Custodi Lich : la capacité ne se déclenche que si on devient monarque (pas si on l'est déjà).
module.exports=async(W,h)=>{
  const trig=()=>h.js(`S.pending.map(t=>t.srcName).join()+'|'+S.stack.map(t=>t.name).join()`);
  for(const deja of [false,true]){
    h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.active='p1';S.phase='main1';S.turn=3;S.monarch=${deja?"'p1'":'null'};0`);
    const u=await h.add('Custodi Lich');
    await h.add('Grizzly Bears','battlefield','p2');
    h.js(`setMonarch('p1',compute(S).X);pushPending();0`);
    h.log(deja?'déjà monarque':'devient monarque','déclenchements',trig());
  }
  h.js(`S.monarch='p2';S.stack=[];S.pending=[];setMonarch('p1',compute(S).X);pushPending();0`);
  h.log('reprend la couronne',trig());
  h.js(`const so=S.stack[S.stack.length-1];if(so.units?.[0])so.units[0].targets=['P:p2'];0`);
  await h.jsa(`resolveTop();await new Promise(r=>setTimeout(r,200));return 1`);
  h.log('ours adverses restants',h.js(`S.perms.filter(p=>p.controller==='p2').length`),'cimetière p2',h.js(`Z('p2','graveyard').map(e=>e.card.name).join()`),'attente',h.js(`(S.pending.length+S.stack.length)+' '+(typeof pick==='undefined'||!pick?'-':pick.mode||'choix')`));
};
