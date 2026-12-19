// Martyr's Bond : l'adversaire sacrifie un permanent qui partage un type avec le permanent mis au cimetière (603.10a, 205.2)
module.exports=async(W,h)=>{
  h.js(`S.perms.length=0;S.emblems=[];S.stack.length=0;S.pending.length=0;0`);
  const bond=await h.add("Martyr's Bond",'battlefield','p1');
  const b1=await h.add('Grizzly Bears','battlefield','p1');
  await h.add('Grizzly Bears','battlefield','p2');await h.add('Sol Ring','battlefield','p2');await h.add('Forest','battlefield','p2');await h.add('Rhystic Study','battlefield','p2');
  const list=()=>h.js(`S.perms.filter(x=>x.controller==='p2').map(x=>x.card.name).sort().join(', ')`);
  const kill=u=>h.js(`removePerm0('${u}','gy',compute(S).X);pushPending();let g=0;while(S.stack.length&&g++<10)resolveTop();0`);
  h.log('avant',await list());
  kill(b1);h.log('créature morte',await list());
  const l=await h.add('Forest','battlefield','p1');
  kill(l);h.log('terrain mort (aucun déclenchement)',await list());
  const a=await h.add('Sol Ring','battlefield','p1');
  kill(a);h.log('artefact mort',await list());
  kill(bond);h.log('Martyr\'s Bond lui-même (enchantement)',await list());
};
