// Search Party Captain : coûte {1} de moins par créature avec laquelle on a attaqué ce tour (601.2f)
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];pick=null;S.active='p1';S.phase='main2';S.turn=5;S.ts={};0`);
  const id=await h.add('Search Party Captain','hand','p1');
  const open=()=>h.js(`openCheck(Z('p1','hand').find(x=>x.card.name==='Search Party Captain').card,'p1','cast',null,null,'${id}');0`);
  await open();h.log('aucune attaque :',h.js(`costOf(pick)`));h.js(`pick=null;0`);
  h.js(`S.ts.atkWith={p1:['a','b']};S.ts.atkWith.p2=['c'];0`);
  await open();h.log('2 attaquants :',h.js(`costOf(pick)`));h.js(`pick=null;0`);
  h.js(`S.ts.atkWith.p1=['a','b','c','d','e'];0`);
  await open();h.log('5 attaquants :',h.js(`costOf(pick)`));h.js(`pick=null;0`);
};
