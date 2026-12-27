// Vampire Slayer : « chaque fois qu'il inflige des blessures à un Vampire, détruisez cette créature » (603.2, filtre sur le permanent blessé).
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];['p1','p2'].forEach(p=>{for(const z of ['hand','graveyard','library'])Z(p,z).length=0});S.active='p1';S.phase='main1';0`);
  const s=await h.add('Vampire Slayer','battlefield','p1');
  const v=await h.add('Vampire Nighthawk','battlefield','p2');
  const c=await h.add('Valiant Changeling','battlefield','p2');
  const b=await h.add('Hill Giant','battlefield','p2');
  const there=u=>h.js(`S.perms.some(p=>p.uid==='${u}')`);
  const hit=(t,n)=>h.js(`(()=>{const X=compute(S).X;R.X=X;dealDmg(X.objs['${s}'],'${t}',${n},false,X);pushPending();const k=S.stack.length;while(S.stack.length)resolveTop();return k})()`);
  h.log('Hill Giant : déclenchements',hit(b,1),'présent',there(b));
  h.log('Vampire : 0 blessure, déclenchements',hit(v,0),'présent',there(v));
  h.log('Vampire : déclenchements',hit(v,1),'présent',there(v));
  h.log('Changelin : déclenchements',hit(c,1),'présent',there(c));
};
