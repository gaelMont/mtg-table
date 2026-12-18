// Soulherder : marqueur quand une créature est exilée du champ de bataille ; l'exil puis retour de sa propre créature déclenche aussi
module.exports=async(W,h)=>{
  const s=await h.add('Soulherder','battlefield','p1');
  const b=await h.add('Grizzly Bears','battlefield','p2');
  const cnt=()=>h.js(`S.perms.find(x=>x.uid==='${s}').counters['+1/+1']||0`);
  h.log('départ',await cnt());
  h.js(`removePerm('${b}','exile',compute(S).X);0`);
  h.js(`let g=0;while(S.stack.length&&g++<9)resolveTop();pushPending();while(S.stack.length&&g++<9)resolveTop();0`);
  h.log('après exil adverse',await cnt());
  const c=await h.add('Grizzly Bears','battlefield','p1');
  h.js(`removePerm('${c}','graveyard'==='x'?'':'gy',compute(S).X);0`);
  h.js(`let g=0;pushPending();while(S.stack.length&&g++<9)resolveTop();0`);
  h.log('après mort (pas exil)',await cnt());
};
