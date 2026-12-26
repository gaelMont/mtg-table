// Keen Duelist : chacun révèle le dessus de sa bibliothèque, perd des PV égaux à la valeur de mana de la carte de l'autre, puis la prend en main
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='upkeep';for(const p of S.players){p.zones.library=[];p.zones.hand=[];p.life=40;}0`);
  const d=await h.add('Keen Duelist','battlefield','p1');
  await h.add('Forest','library','p1');await h.add('Grizzly Bears','library','p1');
  await h.add('Island','library','p2');await h.add('Colossal Dreadmaw','library','p2');
  // add pose en bibliothèque : l'ordre dépend du moteur, on relève donc les cartes du dessus
  const top=p=>h.js(`Z('${p}','library')[0]?.card.name+' ('+Z('${p}','library')[0]?.card.mv+')'`);
  h.log('dessus p1',await top('p1'),'; dessus p2',await top('p2'));
  h.js(`S.phase='untap';nextStep(true);0`);
  let g=0;while((h.js(`S.pending.length`)||h.js(`S.stack.length`)||h.js(`!!pick`))&&g++<6){if(h.js(`!!pick`)){const q=h.js(`pick.qs[pick.i]`);h.js(`answer(${JSON.stringify(q.opts?[q.opts[0][0]]:'yes')})`);continue;}h.js(`pushPending();0`);if(!h.js(`!!pick`))h.js(`resolveTop();0`);}
  h.log('PV p1',h.js(`P_('p1').life`),'PV p2',h.js(`P_('p2').life`));
  h.log('main p1',h.js(`Z('p1','hand').map(e=>e.card.name).join(',')`),'; main p2',h.js(`Z('p2','hand').map(e=>e.card.name).join(',')`));
  h.log('biblio',h.js(`Z('p1','library').length`),h.js(`Z('p2','library').length`));
};
