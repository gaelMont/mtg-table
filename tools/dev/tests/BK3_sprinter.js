// Undead Sprinter : lançable du cimetière si une créature non-Zombie est morte ce tour-ci, avec un marqueur +1/+1. Undead Servant : un Zombie par Undead Servant dans son cimetière.
module.exports=async(W,h)=>{
  const clr=()=>h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.loop=null;S.ts={};pick=null;S.active='p1';S.phase='main1';['p1','p2'].forEach(p=>{for(const z of ['hand','graveyard','library','exile'])Z(p,z).length=0});0`);
  clr();
  const c=await h.add('Undead Sprinter','graveyard','p1');
  const perm=()=>h.js(`!!permission(Z('p1','graveyard').find(e=>e.id==='${c}').card,'${c}','graveyard','p1')`);
  h.log('aucune mort',await perm());
  const z=await h.add('Undead Servant','battlefield','p2');h.js(`removePerm('${z}','gy',compute(S).X);0`);
  h.log('Zombie mort',await perm());
  const m=await h.add('Woodland Changeling','battlefield','p2');h.js(`removePerm('${m}','gy',compute(S).X);0`);
  h.log('changelin mort (aussi Zombie)',await perm());
  const b=await h.add('Grizzly Bears','battlefield','p2');h.js(`removePerm('${b}','gy',compute(S).X);0`);
  h.log('Ours mort',await perm());
  h.js(`openCheck(Z('p1','graveyard').find(e=>e.id==='${c}').card,'p1','cast',null,null,'${c}','graveyard');render();doStack();resolveTop();0`);
  h.log('arrivé',h.js(`S.perms.filter(p=>p.card.name==='Undead Sprinter').map(p=>{const o=compute(S).X.objs[p.uid];return o.p+'/'+o.t}).join(',')`));
  // Servant : 2 copies au cimetière (1 à soi, déjà morte chez p2 ne compte pas)
  clr();
  await h.add('Undead Servant','graveyard','p1');await h.add('Undead Servant','graveyard','p1');await h.add('Undead Servant','graveyard','p2');await h.add('Grizzly Bears','graveyard','p1');
  const s=await h.add('Undead Servant','hand','p1');
  h.js(`openCheck(Z('p1','hand').find(e=>e.id==='${s}').card,'p1','cast',null,null,'${s}');render();doStack();resolveTop();pushPending();resolveTop();0`);
  h.log('Jetons Zombie',h.js(`S.perms.filter(p=>p.card.token).length`));
};
