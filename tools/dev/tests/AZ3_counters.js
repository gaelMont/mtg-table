// Aetherborn Marauder : déplacement d'un nombre libre de marqueurs (122.5).
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='main1';0`);
  const a=await h.add('Grizzly Bears','battlefield','p1');
  const b=await h.add('Llanowar Elves','battlefield','p1');
  const o=await h.add('Hill Giant','battlefield','p2');
  h.js(`for(const [u,n] of [['${a}',3],['${b}',2],['${o}',1]])S.perms.find(p=>p.uid===u).counters['+1/+1']=n;0`);
  const m=await h.add('Aetherborn Marauder','hand','p1');
  h.js(`openCheck(Z('p1','hand').find(e=>e.id==='${m}').card,'p1','cast',null,null,'${m}');render();doStack();resolveTop();pushPending();resolveTop();0`);
  h.js(`answer('2')`);h.js(`if(pick)answer('2');0`);
  h.log(h.js(`S.perms.map(p=>p.card.name+' '+(p.counters['+1/+1']||0)).join(', ')`));
};
