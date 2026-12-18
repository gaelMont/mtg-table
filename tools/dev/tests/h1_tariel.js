// Tariel : carte créature au hasard dans le cimetière d'un adversaire, mise sur le champ de bataille sous ton contrôle.
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.active='p1';S.phase='main1';Z('p2','graveyard').length=0;0`);
  const t=await h.add('Tariel, Reckoner of Souls','battlefield','p1');
  h.js(`S.perms.find(p=>p.uid==='${t}').summoningSick=false;S.perms.find(p=>p.uid==='${t}').sick=false;0`);
  await h.add('Lightning Bolt','graveyard','p2');await h.add('Grizzly Bears','graveyard','p2');await h.add('Plains','graveyard','p2');
  h.js(`openCheck(null,null,'ability','${t}',0);pick.sel={'0':['P:p2']};render();doStack();0`);
  h.js(`resolveTop();0`);
  h.log('champ p1',h.js(`S.perms.filter(p=>p.controller==='p1').map(p=>p.card.name).sort().join(',')`));
  h.log('cimetière p2',h.js(`Z('p2','graveyard').map(e=>e.card.name).sort().join(',')`));
  h.log('tapé',h.js(`!!S.perms.find(p=>p.uid==='${t}').tapped`));
};
