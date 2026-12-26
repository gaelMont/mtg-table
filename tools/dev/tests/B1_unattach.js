// Grafted Exoskeleton : se détacher (changement de porteur, départ de l'Équipement) fait sacrifier le permanent quitté (603.10c)
module.exports=async(W,h)=>{
  const ex=await h.add('Grafted Exoskeleton','battlefield','p1');
  const a=await h.add('Grizzly Bears','battlefield','p1');
  const b=await h.add('Runeclaw Bear','battlefield','p1');
  const run=()=>h.js(`pushPending();for(let i=0;i<5&&S.stack.length;i++)resolveTop();0`);
  const st=()=>h.js(`S.perms.filter(p=>['${ex}','${a}','${b}'].includes(p.uid)).map(p=>p.card.name).join(', ')`);
  h.js(`S.perms.find(p=>p.uid==='${ex}').attachedTo='${a}';0`);
  h.js(`(()=>{const f=S.perms.find(p=>p.uid==='${ex}');f.attachedTo='${b}';emit({type:'unattached',uid:'${ex}',from:'${a}'});})();0`);await run();
  h.log('après déplacement',await st());
  h.js(`removePerm('${ex}','gy',compute(S).X);0`);await run();
  h.log('Équipement détruit',await st());
};
