// Yennett : révèle le dessus ; sortable gratuitement seulement si sa valeur de mana est impaire, sinon pioche
module.exports=async(W,h)=>{
  const y=await h.add('Yennett, Cryptic Sovereign','battlefield','p1');
  const setup=async top=>{h.js(`S.loop=null;S.stack=[];S.pending=[];Z('p1','library').length=0;Z('p1','hand').length=0;0`);
    await h.add('Forest','library','p1');await h.add(top,'library','p1');
    h.js(`S.active='p1';S.phase='attack';emit({type:'attacks',uid:'${y}'});0`);};
  const run=()=>h.js(`let g=0;while((S.pending.length||S.stack.length)&&!S.loop&&g++<20){if(S.pending.length)pushPending();else resolveTop();}0`);
  await setup('Grizzly Bears');await run();// valeur 2 : pair
  h.log('MV 2 : boucle',h.js(`S.loop?S.loop.castable.length:'aucune'`),'main',h.js(`Z('p1','hand').length`));
  await setup('Ancestral Recall');await run();// valeur 1 : impair
  h.log('MV 1 : boucle',h.js(`S.loop?S.loop.castable.length:'aucune'`),'main',h.js(`Z('p1','hand').length`));
  h.js(`loopStep('loopstop');0`);
  h.log('MV 1 refusé : main',h.js(`Z('p1','hand').map(e=>e.card.name).join(',')`),'boucle',h.js(`!!S.loop`));
  await setup('Wrath of God');await run();// valeur 4
  h.log('MV 4 : boucle',h.js(`S.loop?S.loop.castable.length:'aucune'`),'main',h.js(`Z('p1','hand').length`));
  await setup('Forest');await run();
  h.log('Terrain : boucle',h.js(`S.loop?S.loop.castable.length:'aucune'`),'main',h.js(`Z('p1','hand').length`));
};
