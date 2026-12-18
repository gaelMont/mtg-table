// Zabaz, the Glimmerwasp : le déclencheur de modulaire met un marqueur de plus (614.1a, 702.43a).
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];pick=null;S.active='p1';S.phase='main1';0`);
  await h.add('Zabaz, the Glimmerwasp','battlefield','p1');
  const w=await h.add('Arcbound Worker','battlefield','p1');
  const g=await h.add('Grizzly Bears','battlefield','p1');
  const ct=()=>h.js(`S.perms.map(p=>p.card.name.split(',')[0]+':'+(p.counters['+1/+1']||0)).sort().join(' ')`);
  h.log(' avant :',await ct());
  h.js(`destroyPerm('${w}',compute(S).X);pushPending();0`);
  h.log(' pile :',h.js(`S.stack.length`));
  for(let i=0;i<4&&(h.js(`S.stack.length`)||h.js(`!!pick`));i++){
    if(h.js(`S.stack.length`)){h.js(`resolveTop();0`);}
    while(h.js(`!!pick`)){const q=h.js(`pick.qs[pick.i]`);h.log(' q :',q.key);h.js(q.key==='may'?`answer('yes')`:`answer([pick.qs[pick.i].opts.find(o=>o[0]==='${g}')?'${g}':pick.qs[pick.i].opts[0][0]])`);}
  }
  h.log(' apres :',await ct());
};
