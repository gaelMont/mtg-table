// Loyal Sentry : quand elle bloque une créature, détruit cette créature et elle-même (701.8)
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.active='p2';0`);
  const s=await h.add('Loyal Sentry','battlefield','p1');
  const a=await h.add('Hill Giant','battlefield','p2');
  const n=()=>h.js(`S.perms.map(p=>p.card.name).sort().join(',')||'vide'`);
  h.log('avant',await n());
  h.js(`ensureCombat();S.combat.attackers={${JSON.stringify(a)}:'P:p1'};S.combat.blockers={${JSON.stringify(s)}:${JSON.stringify(a)}};const X=compute(S).X;R.X=X;emit({type:'blockedBy',uid:${JSON.stringify(a)},blocker:${JSON.stringify(s)},attacker:${JSON.stringify(a)}},X);pushPending();resolveTop();0`);
  h.log('après blocage',await n());
};
