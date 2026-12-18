// Venerated Loxodon : marqueur +1/+1 sur chaque créature qui a convoqué le sort (702.51c)
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];0`);
  const a=await h.add('Grizzly Bears','battlefield','p1');
  const b=await h.add('Grizzly Bears','battlefield','p1');
  const c=await h.add('Grizzly Bears','battlefield','p1');
  for(let i=0;i<3;i++)await h.add('Plains','battlefield','p1');
  const id=await h.add('Venerated Loxodon','hand','p1');
  h.js(`S.active='p1';S.phase='main1';openCheck(Z('p1','hand').find(x=>x.card.name==='Venerated Loxodon').card,'p1','cast',null,null,'${id}');pick.xs={0:['${a}','${b}']};render();0`);
  h.log('valide :',h.js(`pick.valid?'oui':'non'`));
  h.js(`doStack();0`);
  for(let i=0;i<4;i++){h.js(`pushPending();0`);if(h.js(`S.stack.length`))h.js(`resolveTop();0`);}
  const ct=u=>h.js(`S.perms.find(p=>p.uid==='${u}').counters['+1/+1']||0`);
  h.log('marqueurs a,b,c :',ct(a),ct(b),ct(c));
};
