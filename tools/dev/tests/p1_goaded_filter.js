// Vengeful Ancestor : une créature provoquée qui attaque inflige 1 blessure à son contrôleur (701.15)
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];0`);
  await h.add('Vengeful Ancestor','battlefield','p1');
  const a=await h.add('Grizzly Bears','battlefield','p2');
  const b=await h.add('Hill Giant','battlefield','p2');
  h.js(`S.perms.find(p=>p.uid==='${a}').goadedBy={p1:S.turn};S.active='p2';S.phase='attack';0`);
  const life=()=>h.js(`S.players.find(p=>p.id==='p2').life`);
  const atk=(u)=>{const l0=life();h.js(`atkSel={'${u}':'p1'};exSel={};declareAttackers(true);0`);h.js(`pushPending();0`);h.js(`for(let i=0;i<5&&S.stack.length;i++)resolveTop();0`);return l0-life();};
  h.log('attaquante provoquée : PV perdus par son contrôleur',atk(a));
  h.js(`S.combat=null;S.perms.forEach(p=>{p.attacking=false});0`);
  h.log('attaquante non provoquée : PV perdus',atk(b));
};
