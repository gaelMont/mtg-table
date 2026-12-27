// Seasons Past : « des cartes avec des valeurs de mana différentes » (202.3)
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='main1';for(const z of ['hand','graveyard','library'])Z('p1',z).length=0;0`);
  for(const n of ['Grizzly Bears','Runeclaw Bear','Lightning Bolt','Forest','Craw Wurm'])await h.add(n,'graveyard','p1');
  await h.jsa(`const c=clone(await dbCard('Seasons Past'));const sp=c.spell;S.stack.push({uid:'s1',name:c.name,text:c.oracle,card:c,controller:'p1',params:{},units:[{actions:sp.actions,parts:[],targets:[]}]});resolveTop();return 1`);
  if(h.js(`!!(pick&&pick.qs)`))h.js(`answer(pick.qs[pick.i].opts.map(o=>o[0]))`);
  h.log('main :',h.js(`Z('p1','hand').map(e=>e.card.name).sort().join(', ')`));
  h.log('cimetière :',h.js(`Z('p1','graveyard').map(e=>e.card.name).join(', ')`));
};
