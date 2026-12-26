// Mistbind Clique : « quand une Faerie est championnée » (702.72c) engage les terrains du joueur ciblé.
module.exports=async(W,h)=>{
  const reset=()=>h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.combat=null;S.loop=null;pick=null;atkSel={};S.active='p1';S.phase='main1';S.players.forEach(p=>{p.life=40;for(const z of ['hand','graveyard','exile','library'])Z(p.id,z).length=0});render();0`);
  reset();const f=await h.add('Faerie Seer');await h.add('Island','battlefield','p2');await h.add('Island','battlefield','p2');await h.add('Island');
  const run=(want)=>{h.js(`pushPending();render();0`);for(let i=0;i<12&&(h.js(`S.stack.length`)||h.js(`!!pick`));i++){if(h.js(`!!pick`)){const q=h.js(`pick.qs[pick.i]`);const o=(q.opts||[]).map(x=>x[0]);const v=o.find(x=>want.includes(x))??o[0]??'yes';h.js(`answer(${JSON.stringify(q.pickN?(o.includes(v)?[v]:[]):v)});pushPending();render();0`);}else{h.js(`const t=S.stack[S.stack.length-1];if(t.units[0].targets[0]?.startsWith('P:'))t.units[0].targets=['P:p2'];resolveTop();0`);}}};
  const e=await h.add('Mistbind Clique','hand','p1');h.js(`S.pending=[];const c=takeCard('${e}');cardToBattlefield(c.e,'p1');render();0`);run(['P:p2',f]);
  h.log('exil :',h.js(`Z('p1','exile').map(e=>e.card.name).join()`));
  h.log('terrains p2 engagés :',h.js(`S.perms.filter(p=>p.controller==='p2').map(p=>!!p.tapped).join()`),'| terrain p1 engagé :',h.js(`S.perms.some(p=>p.controller==='p1'&&p.card.name==='Island'&&p.tapped)`));
};
