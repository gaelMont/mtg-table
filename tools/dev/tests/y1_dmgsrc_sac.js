// Michiko Konda, Truth Seeker : le contrôleur de la source qui t'inflige des blessures sacrifie un permanent (603.2, 701.21a).
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.emblems=[];pick=null;S.active='p2';S.phase='main1';0`);
  await h.add('Michiko Konda, Truth Seeker','battlefield','p1');
  const b=await h.add('Grizzly Bears','battlefield','p2');
  await h.add('Llanowar Elves','battlefield','p2');
  const names=pid=>h.js(`S.perms.filter(p=>p.controller==='${pid}').map(p=>p.card.name).sort().join(',')`);
  const run=()=>{let g=0;while((h.js(`S.pending.length`)||h.js(`S.stack.length`))&&g++<8){h.js(`if(S.pending.length)pushPending();if(S.stack.length)resolveTop();0`);let k=0;while(h.js(`!!pick`)&&k++<4){const q=h.js(`pick.qs[pick.i].key`);h.log('  question :',q.replace(/\d+/g,'N'));h.js(`answer(pick.qs[pick.i].pickN?[pick.qs[pick.i].opts[0][0]]:'yes')`);}}};
  h.log('p2 contrôle :',names('p2'),'| p1 :',names('p1'));
  h.js(`dealDmg(compute(S).X.objs['${b}'],'P:p1',2,false,compute(S).X);0`);run();
  h.log('Ours blesse p1 : p2 contrôle :',names('p2'),'| p1 :',names('p1'));
  // une source du propriétaire de Michiko ne déclenche rien
  const mine=await h.add('Hill Giant','battlefield','p1');
  h.js(`dealDmg(compute(S).X.objs['${mine}'],'P:p1',3,false,compute(S).X);0`);run();
  h.log('Source de p1 sur p1 : p1 contrôle :',names('p1'));
  // blessures à un autre joueur que Michiko : rien
  h.js(`dealDmg(Object.values(compute(S).X.objs).find(o=>o.name==='Llanowar Elves'),'P:p2',1,false,compute(S).X);0`);run();
  h.log('Blessure à p2 : p2 contrôle :',names('p2'));
};
