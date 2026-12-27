// Grinning Totem : carte adverse exilée, jouable jusqu'à ton prochain entretien, sinon au cimetière de son propriétaire (611.2a, 603.7, 400.7)
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.emblems=[];S.delayed=[];S.active='p1';S.phase='main1';S.turn=3;S.ts={lifeGained:{},attackers:0,drawn:{},spells:{}};['p1','p2'].forEach(p=>{for(const z of ['hand','graveyard','library','exile'])Z(p,z).length=0});0`);
  const run=()=>h.js(`let g=0;while((S.pending.length||S.stack.length||pick)&&g++<20){if(pick&&pick.mode==='choice'){const A={};for(const q of pick.qs){const o=q.opts||q.a;A[q.key]=o?[o[0][0]]:['yes'];}const d=pick.done;pick=null;if(d)d(Object.fromEntries(Object.entries(A).map(([k,v])=>[k,v[0]])));else resolveTop(A);continue;}pick=null;if(S.pending.length){pushPending();continue;}if(S.stack.length)resolveTop();}g`);
  for(const played of [false,true]){
    h.js(`S.perms=[];S.stack=[];S.pending=[];S.emblems=[];S.delayed=[];S.active='p1';S.phase='main1';S.turn=3;['p1','p2'].forEach(p=>{for(const z of ['hand','graveyard','library','exile'])Z(p,z).length=0});0`);
    await h.add('Lightning Bolt','library','p2');
    const t=await h.add('Grinning Totem','battlefield','p1');
    h.js(`(()=>{const p=S.perms.find(x=>x.uid==='${t}');const e=p.card.activations[0];S.stack.push({uid:'so'+(S.nextId++),kind:'ability',name:p.card.name,text:e.label,card:p.card,controller:'p1',src:p,srcUid:p.uid,perm:null,units:[{...unitOf(e,''),targets:['P:p2'],targets2:[]}],params:{},forced:false,thisAb:e});})();0`);run();
    const id=h.js(`Z('p2','exile')[0]?.id`);
    h.log('exilée',h.js(`Z('p2','exile').map(e=>e.card.name).join()`),'; jouable',h.js(`R={X:compute(S).X};!!permission(Z('p2','exile')[0].card,'${id}','exile','p1')`));
    if(played)h.js(`const l=takeCard('${id}');putCard('p2','exile',l.e);0`);
    h.js(`S.active='p2';fireDelayed('upkeep');0`);run();
    h.log('entretien adverse : effets',h.js(`S.emblems.length`));
    h.js(`S.active='p1';S.turn=5;fireDelayed('upkeep');0`);run();
    h.log(played?'rejouée puis réexilée :':'non jouée :','effets',h.js(`S.emblems.length`),'; cimetière p2',h.js(`Z('p2','graveyard').length`),'; exil p2',h.js(`Z('p2','exile').length`));
  }
};
