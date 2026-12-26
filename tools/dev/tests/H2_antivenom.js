// Anti-Venom : blessures prévenues, autant de marqueurs +1/+1 (615.1).
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.emblems=[];0`);
  const a=await h.add('Anti-Venom, Horrifying Healer','battlefield','p1');
  h.log(h.js(`(()=>{const X=compute(S).X;const r=dealDmg({name:'Source',controller:'p2',colors:[],types:['Instant'],kws:[]},'${a}',4,false,X);const p=S.perms.find(x=>x.uid==='${a}');return 'blessures '+(p.damage||0)+' ; marqueurs '+(p.counters['+1/+1']||0)})()`));
};
