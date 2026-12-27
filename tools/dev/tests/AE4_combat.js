// 506.4 : un planeswalker devenu créature (Luxior) qui cesse de l'être est retiré du combat ; l'inverse vaut pour le planeswalker attaqué
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='attack';0`);
  const pw=await h.add('Jace Beleren','battlefield','p1'),lx=await h.add("Luxior, Giada's Gift",'battlefield','p1'),b=await h.add('Grizzly Bears','battlefield','p2'),c=await h.add('Grizzly Bears','battlefield','p1');
  const eq=v=>h.js(`S.perms.find(x=>x.uid==='${lx}').attachedTo=${v?`'${pw}'`:'null'};S.perms.find(x=>x.uid==='${pw}').counters['+1/+1']=${v?2:0};render()`);
  const st=()=>h.js(`(()=>{const C=S.combat;return 'attaquants '+Object.keys(C.attackers).length+', bloqueurs '+Object.keys(C.blockers).length})()`);
  eq(1);h.js(`const C=ensureCombat();C.attackers['${pw}']='p2';C.blockers['${b}']='${pw}';render()`);h.log('Jace équipé attaque :',st());
  eq(0);h.log('Luxior détaché :',st());
  eq(1);h.js(`S.combat=null;const C=ensureCombat();C.attackers['${c}']='p2';C.blockers['${pw}']='${c}';render()`);h.log('Jace équipé bloque :',st());
  eq(0);h.log('Luxior détaché :',st(),h.js(`'compte du bloqueur retiré '+(S.combat.blkGone?.['${c}']||0)`));
  h.js(`S.combat=null;S.active='p2';const C=ensureCombat();C.attackers['${b}']='W:${pw}';render()`);
  eq(1);h.log('planeswalker attaqué puis équipé :',h.js(`'retiré '+!!S.combat.pwGone?.['${pw}']+', attaquant toujours là '+!!S.combat.attackers['${b}']`));
};
