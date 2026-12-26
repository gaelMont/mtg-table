// Meeting of the Five : dix cartes exilées, seuls les sorts d'exactement trois couleurs sont lançables avec ce mana.
module.exports=async(W,h)=>{
  h.js(`pick=null;S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='main1';for(const z of ['hand','library','graveyard','exile'])Z('p1',z).length=0;render();0`);
  for(const n of ['Siege Rhino','Fire','Grizzly Bears','Forest','Niv-Mizzet Reborn'])await h.add(n,'library','p1');
  const s=await h.add('Meeting of the Five','hand','p1');
  await h.jsa(`const l=takeCard('${s}');const c=l.e.card;S.stack.push({uid:'s'+(S.nextId++),kind:'spell',name:c.name,card:c,controller:'p1',src:{controller:'p1',colors:c.colors,types:c.types},units:[{...c.spell,targets:[]}],params:{}});resolveTop();render();`);
  h.log('réserve',h.js(`poolText('p1')`));
  h.log(h.js(`Z('p1','exile').map(e=>e.card.name+':'+(!!permission(e.card,e.id,"exile","p1"))).sort().join(' | ')`));
  h.log('mana utilisable (Rhino, ours, capacité)',h.js(`[catOk('colors3',{card:{types:['Creature'],colors:['W','B','G']}}),catOk('colors3',{card:{types:['Creature'],colors:['G']}}),catOk('colors3',{card:{colors:['W','B','G']},ability:true})].join(' ')`));
};
