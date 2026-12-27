// Aetherspouts : dessus ou dessous, ordre choisi (101.4, 401.4).
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.active='p2';S.phase='block';0`);
  const a=await h.add('Grizzly Bears','battlefield','p2');
  const b=await h.add('Colossal Dreadmaw','battlefield','p2');
  const c=await h.add('Llanowar Elves','battlefield','p2');
  await h.add('Hill Giant','battlefield','p2');
  await h.add('Island','library','p2');
  h.js(`S.combat={attackers:{'${a}':'p1','${b}':'p1','${c}':'p1'},blockers:{},assign:{}};0`);
  const s=await h.add('Aetherspouts','hand','p1');
  h.js(`openCheck(Z('p1','hand').find(e=>e.id==='${s}').card,'p1','cast',null,null,'${s}');render();doStack();resolveTop();0`);
  h.js(`answer(['${c}']);0`);h.js(`answer(['${b}','${a}']);0`);
  h.log('reste',h.js(`S.perms.map(p=>p.card.name).join(',')`));
  const L=h.js(`Z('p2','library').map(e=>e.card.name)`);h.log('dessus',L.slice(0,3).join(','),'dessous',L[L.length-1]);
};
