// Treasure Keeper : révèle jusqu'à un non-terrain de VM 3 ou moins, lancer gratuit depuis la bibliothèque, le reste au-dessous (608.2g).
module.exports=async(W,h)=>{
  const lib=()=>h.js(`Z('p1','library').map(e=>e.card.name).join(',')`);
  const run=async(cast)=>{
    h.js(`S.perms=[];S.stack=[];S.pending=[];S.loop=null;S.active='p1';S.players.forEach(p=>{Z(p.id,'library').length=0;Z(p.id,'graveyard').length=0});0`);
    const k=await h.add('Treasure Keeper','battlefield','p1');
    for(const n of ['Plains','Craterhoof Behemoth','Lightning Bolt','Forest','Island'].reverse())await h.add(n,'library','p1');
    h.log('avant :',lib());
    h.js(`destroyPerm(${JSON.stringify(k)},R.X);pushPending();0`);
    h.js(`resolveTop();0`);
    for(let i=0;i<6&&h.js(`!!pick`);i++){const q=h.js(`pick.qs[pick.i].key`);h.js(q==='may'?`answer('yes')`:`answer([pick.qs[pick.i].opts[0][0]])`);}
    h.log('lançable :',h.js(`S.loop?S.loop.castable.map(id=>locate(id).e.card.name).join(','):'aucune'`),'; zone de la carte :',h.js(`S.loop?locate(S.loop.castable[0]).z:'-'`));
    if(cast){h.js(`const id0=S.loop.castable[0];openCheck(locate(id0).e.card,'p1','cast',null,null,id0);0`);h.js(`doStack();0`);h.log('pile :',h.js(`S.stack.map(s=>s.card?.name||s.name).join(',')`));}
    h.js(`loopStep('loopstop',{});0`);
    h.log('après :',lib().split(',').length,'cartes ; dessus :',lib().split(',').slice(0,1).join(''),'; contient Bolt :',lib().includes('Lightning Bolt'),'; dessous (trié) :',lib().split(',').sort().join(','));
  };
  h.log('A : lancer');await run(true);
  h.log('B : ne pas lancer');await run(false);
};
