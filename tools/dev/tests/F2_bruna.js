// Bruna : attache des Auras du champ de bataille, de la main et du cimetière
module.exports=async(W,h)=>{
  h.js(`S.perms.length=0;0`);const br=await h.add('Bruna, Light of Alabaster','battlefield','p1');const foe=await h.add('Grizzly Bears','battlefield','p2');
  await h.jsa(`const c=await dbCard('Pacifism');addPerm(clone(c),'p2').attachedTo='${foe}';render();return 0;`);
  await h.add('Rancor','hand','p1');await h.add('Holy Strength','graveyard','p1');await h.add('Spreading Seas','hand','p1');
  h.js(`S.pending.push({uid:'tz',srcUid:'${br}',srcName:'Bruna',controller:'p1',ab:S.perms.find(p=>p.uid==='${br}').card.abilities.find(x=>x.kind==='triggered'),ev:{},src:{controller:'p1',colors:[],types:[],name:'Bruna',kws:[]},sel:[]});0`);
  h.js(`pushPending();resolveTop();0`);h.log('options',h.js(`JSON.stringify(pick.qs[pick.i].opts.map(o=>o[1]))`));
  h.js(`let n=0;while(pick&&n++<5){const q=pick.qs[pick.i];answer(q.opts.map(o=>o[0]));}0`);
  h.log('attachées',h.js(`S.perms.filter(p=>p.attachedTo==='${br}').map(p=>p.card.name+'/'+p.controller).sort().join()`),'main',h.js(`Z('p1','hand').map(e=>e.card.name).join()`));
};
