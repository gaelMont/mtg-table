// Baldin / E. Honda : pendant ton tour, chaque créature (les deux camps) inflige ses blessures de combat selon son endurance.
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.active='p1';0`);
  await h.add('E. Honda, Sumo Champion','battlefield','p1');await h.add('Wall of Stone','battlefield','p2');
  const f=()=>h.js(`{const X=compute(S).X;Object.values(X.objs).map(o=>o.name+'='+combatPow(o,X)).join(', ')}`);
  h.log('ton tour :',f());h.js(`S.active='p2';0`);h.log('tour adverse :',f());
};
