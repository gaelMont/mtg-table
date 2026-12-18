// Wilt-Leaf Liege / Obstinate Baloth : défaussée par un adversaire, elle arrive sur le champ de bataille ; par soi-même, elle va au cimetière (614.1, 701.9).
module.exports=async(W,h)=>{
  const mr=async(caster,tgt,n)=>{const r=await h.add('Mind Rot','hand',caster);h.js(`S.active='${caster}';openCheck(Z('${caster}','hand').find(x=>x.card.name==='Mind Rot').card,'${caster}','cast',null,null,'${r}');pick.sel={'0':['P:${tgt}']};doStack();0`);h.js(`resolveTop();0`);let g=0;while(h.js(`!!pick`)&&g++<9){const q=h.js(`pick.qs?pick.qs[pick.i]:null`);h.js(q&&q.opts?`answer(${JSON.stringify(q.opts.slice(0,n).map(o=>o[0]))})`:`answer('yes')`);}};
  for(const [caster,label] of [['p2','adversaire'],['p1','soi-même']]){
    h.js(`S.perms=[];S.stack=[];S.phase='main1';Z('p1','hand').length=0;Z('p1','graveyard').length=0;0`);
    await h.add('Wilt-Leaf Liege','hand','p1');await h.add('Island','hand','p1');
    await mr(caster,'p1',2);
    h.log(label,': champ',h.js(`S.perms.filter(p=>p.controller==='p1').map(p=>p.card.name).join(',')`),'| cimetière',h.js(`Z('p1','graveyard').map(e=>e.card.name).sort().join(',')`),'| main',h.js(`Z('p1','hand').length`));
  }
};
