// Haunting Echoes : cimetière exilé sauf terrains de base, puis mêmes noms exilés de la bibliothèque.
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.active='p1';S.phase='main1';S.players.forEach(p=>{Z(p.id,'graveyard').length=0;Z(p.id,'library').length=0;});0`);
  await h.add('Grizzly Bears','graveyard','p2');await h.add('Swamp','graveyard','p2');await h.add('Lightning Bolt','graveyard','p2');
  for(const n of ['Grizzly Bears','Swamp','Lightning Bolt','Grizzly Bears','Colossal Dreadmaw'])await h.add(n,'library','p2');
  const c=await h.add('Haunting Echoes','hand','p1');
  h.js(`openCheck(Z('p1','hand').find(e=>e.id==='${c}').card,'p1','cast',null,null,'${c}');pick.sel={'0':['P:p2']};render();doStack();resolveTop();0`);
  for(let g=0;g<8&&h.js(`!!pick`);g++){const q=h.js(`pick.qs[pick.i]`);h.js(`answer(${JSON.stringify(q.opts?q.opts.slice(0,q.pickN||1).map(o=>o[0]):'yes')})`);}
  const names=z=>h.js(`Z('p2','${z}').map(e=>e.card.name).sort().join(',')`);
  h.log('cimetière',names('graveyard'));h.log('biblio',names('library'));h.log('exil',names('exile'));
};
