// Azure Fleet Admiral : imblocable par les créatures du monarque seulement
module.exports=async(W,h)=>{
  const a=await h.add('Azure Fleet Admiral','battlefield','p1'),b=await h.add('Grizzly Bears','battlefield','p2');
  const iss=m=>{h.js(`S.monarch=${m};0`);return h.js(`(()=>{const X=compute(S).X;const bp=S.perms.find(p=>p.uid==='${b}');return canBlock0(bp,X.objs['${b}'],X.objs['${a}'],X).join(' | ')||'peut bloquer'})()`);};
  h.log('sans monarque :',iss('null'));h.log('p1 monarque :',iss("'p1'"));h.log('p2 monarque :',iss("'p2'"));
};
