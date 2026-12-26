// Grimoire of the Dead : toutes les créatures de tous les cimetières reviennent, Zombies noirs en plus (613.1d-e, 611.2c).
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='main1';Z('p1','graveyard').length=0;Z('p2','graveyard').length=0;0`);
  const gr=await h.add('Grimoire of the Dead','battlefield','p1');
  await h.add('Grizzly Bears','graveyard','p1');await h.add('Serra Angel','graveyard','p2');await h.add('Swamp','graveyard','p2');
  h.js(`S.perms.find(p=>p.uid==='${gr}').counters.study=3;render();openCheck(null,null,'ability','${gr}',1);render();doStack();resolveTop();render();0`);
  h.log(h.js(`S.perms.map(p=>{const o=R.X.objs[p.uid];return o.name+' ['+o.controller+'] '+o.sub.join('/')+' '+o.colors.join('')}).sort().join(' ; ')`));
  h.log('cimetière p2 :',h.js(`Z('p2','graveyard').map(e=>e.card.name).join(',')`));
  await h.add('Grizzly Bears','battlefield','p1');
  h.log('arrivé ensuite, Zombie :',h.js(`render();R.X.objs[S.perms[S.perms.length-1].uid].sub.includes('Zombie')`));
};
