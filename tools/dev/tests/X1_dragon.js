// Purifying Dragon : 1 blessure à une créature du joueur défenseur, 2 si c'est un Zombie.
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.emblems=[];S.active='p1';S.turn=3;0`);
  const d=await h.add('Purifying Dragon');h.js(`S.perms.find(p=>p.uid==='${d}').ctlSince={p1:0};S.perms.find(p=>p.uid==='${d}').enteredTurn=0;0`);
  const z=await h.add('Walking Corpse','battlefield','p2');const b=await h.add('Grizzly Bears','battlefield','p2');const m=await h.add('Grizzly Bears','battlefield','p1');
  const atk=(t)=>h.js(`S.phase='declareAttackers';S.combat=null;S.perms.find(p=>p.uid==='${d}').tapped=false;render();atkSel={'${d}':'p2'};declareAttackers(true);if(S.pending[0])S.pending[0].sel=['${t}'];pushPending();resolveTop();render();0`);
  const st=(u)=>h.js(`(()=>{const p=S.perms.find(p=>p.uid==='${u}');return p?'blessures '+(p.damage||0):'mort'})()`);
  atk(m);h.log('cible à soi (illégale) :',st(m));h.js(`S.pending=[];S.stack=[];0`);
  atk(b);h.log('ours :',st(b));atk(z);h.log('zombie :',st(z));
};
