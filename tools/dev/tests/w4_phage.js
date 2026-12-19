// Phage the Untouchable : perd la partie à l'arrivée si le joueur ne l'a pas lancé depuis sa main (castFrom/castBy).
module.exports=async(W,h)=>{
  const lost=p=>h.js(`!!P_('${p}').lost`);
  const run=()=>h.js(`pushPending();let n=0;while(S.stack.length&&n++<5)resolveTop();render();checkLosses(compute(S).X);0`);
  const go=async(opts)=>{h.js(`S.perms=[];S.stack=[];S.pending=[];for(const q of S.players){q.lost=false;q.life=20}S.active='p1';0`);
    await h.jsa(`const c=clone(await dbCard('Phage the Untouchable'));const p=addPerm(c,'p1',${JSON.stringify(opts)});emit({type:'etb',uid:(p&&p.uid)||S.perms[S.perms.length-1].uid},compute(S).X);return 1`);run();};
  await go({castBy:'p1',castFrom:'hand'});h.log('lancé depuis la main : perdu',lost('p1'));
  await go({castBy:'p1',castFrom:'graveyard'});h.log('lancé depuis le cimetière : perdu',lost('p1'));
  await go({});h.log('mis sur le champ de bataille sans être lancé : perdu',lost('p1'));
};
