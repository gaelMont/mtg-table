// Stangg : jumeau lié ; quand Stangg part, le jeton est exilé ; quand le jeton part, Stangg est sacrifié
module.exports=async(W,h)=>{
  const names=()=>h.js(`S.perms.map(p=>p.card.name).sort().join(',')`);
  const run=()=>h.js(`let g=0;pushPending();while(S.stack.length&&g++<12){resolveTop();pushPending();}0`);
  for(const who of ['stangg','jeton']){
    h.js(`S.perms.length=0;S.emblems=[];S.stack.length=0;S.pending.length=0;0`);
    const s=await h.add('Stangg','battlefield','p1');h.js(`emit({type:'etb',uid:'${s}'});0`);
    run();
    h.log(who,'entrée',await names());
    h.js(`const u=S.perms.find(p=>p.card.name==='${who==='stangg'?'Stangg':'Stangg Twin'}').uid;removePerm0(u,'gy',compute(S).X);0`);
    run();
    h.log(who,'après départ',await names(),'| exil',h.js(`Z('p1','exile').length`),'| cimetière',h.js(`Z('p1','graveyard').map(c=>c.card?.name||c.name).join(',')`));
  }
};
