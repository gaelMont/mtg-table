// Invoke the Ancients : un marqueur au choix par jeton.
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];pick=null;S.active='p1';S.phase='main1';S.turn=5;0`);
  const c=await h.add('Invoke the Ancients','hand','p1');
  h.js(`openCheck(Z('p1','hand').find(e=>e.id==='${c}').card,'p1','cast',null,null,'${c}');pick.force=true;pick.valid=false;doStack();resolveTop();0`);
  for(const v of ['Vigilance','Trample'])h.js(`if(pick&&pick.mode==='choice'){const q=pick.qs[pick.i];const p_=pick;p_.A[q.key]='${v}';p_.i++;if(p_.i>=p_.qs.length){pick=null;p_.done(p_.A);}}0`);
  h.log(h.js(`S.perms.map(p=>p.card.name+' '+JSON.stringify(p.counters)).join(' ; ')`));
};
