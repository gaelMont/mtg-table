// Phyrexian Furnace : {T} exile la carte du dessous du cimetière du joueur ciblé ; {1}, sacrifice : exile une carte ciblée d'un cimetière, pioche.
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.active='p1';S.phase='main1';0`);
  const f=await h.add('Phyrexian Furnace','battlefield','p1');
  for(const n of ['Forest','Island','Swamp'])await h.add(n,'graveyard','p2');
  h.log('cimetière p2 (dessous en premier) :',h.js(`Z('p2','graveyard').map(e=>e.card.name).join(',')`));
  h.js(`openCheck(null,null,'ability','${f}',0);pick.sel={'0':['P:p2']};render();doStack();0`);
  h.js(`resolveTop();0`);
  h.log('cimetière p2 :',h.js(`Z('p2','graveyard').map(e=>e.card.name).join(',')`),'| exil p2 :',h.js(`Z('p2','exile').map(e=>e.card.name).join(',')`));
};
