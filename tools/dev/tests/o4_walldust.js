// Wall of Dust : la créature bloquée ne peut pas attaquer pendant le prochain tour de son contrôleur (fin à la fin de ce tour)
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='attack';S.combat=null;S.turn=1;0`);
  const a=await h.add('Grizzly Bears','battlefield','p1');const b=await h.add('Grizzly Bears','battlefield','p1');
  const w=await h.add('Wall of Dust','battlefield','p2');
  h.js(`for(const p of S.perms)p.sick=false;atkSel={'${a}':'p2'};declareAttackers(true);0`);
  h.js(`pushPending();for(let i=0;i<5&&S.stack.length;i++)resolveTop();0`);
  h.js(`S.phase='block';blkSel={'${w}':'${a}'};declareBlockers(true);0`);
  h.js(`pushPending();for(let i=0;i<5&&S.stack.length;i++)resolveTop();0`);
  h.log('effets durables :',h.js(`S.emblems.length`),'contrôleur',h.js(`S.emblems[0]?.controller`),h.js(`S.emblems[0]?.duration`));
  const can=u=>h.js(`(()=>{const X=compute(S).X;const r=canAttack(S.perms.find(p=>p.uid==='${u}'),X.objs['${u}'],X).filter(x=>/ne peut pas attaquer/.test(x)).length;return r?'non':'oui'})()`);
  h.js(`S.active='p1';S.turn=3;0`);
  h.log('bloquée peut attaquer au tour de p1 :',can(a),'; autre :',can(b));
  h.js(`S.emblems=S.emblems.filter(e=>!(e.duration==='eonext'&&S.active===e.controller&&S.turn>e.turn));0`);
  h.log('effets restants après le tour de p1 :',h.js(`S.emblems.length`));
};
