// Collective Brutality : surenchère non-mana, défausser une carte par mode au-delà du premier (702.120a)
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.loop=null;S.active='p1';S.phase='main1';['p1','p2'].forEach(p=>{for(const z of ['hand','graveyard','library'])Z(p,z).length=0});0`);
  const id=await h.add('Collective Brutality','hand','p1');
  h.js(`openCheck(Z('p1','hand').find(x=>x.card.name==='Collective Brutality').card,'p1','cast',null,null,'${id}');0`);
  h.log('modes :',h.js(`pick.modes.length`));
  for(const sel of [[0],[0,1],[0,1,2]]){
    h.js(`pick.modeSel=${JSON.stringify(sel)};0`);
    h.log('modes',sel.length,': coût',h.js(`costOf(pick)`),'; extra',h.js(`xCosts(pick).map(x=>x.kind+'x'+x.n).join(',')||'aucun'`));
  }
};
