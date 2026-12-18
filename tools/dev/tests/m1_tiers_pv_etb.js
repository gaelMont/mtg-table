// Dire Fleet Ravager : à l'arrivée, chaque joueur perd un tiers de ses PV, arrondi au supérieur (119, 107.1a)
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.active='p1';S.phase='main1';S.players.find(p=>p.id==='p1').life=10;S.players.find(p=>p.id==='p2').life=7;0`);
  await h.jsa(`const c=await dbCard('Dire Fleet Ravager');const p=addPerm(clone(c),'p1',{enteredTurn:S.turn});S.pending=[];S.stack=[];emit({type:'etb',uid:p.uid},compute(S).X);pushPending();return 1`);
  h.log('pile',h.js(`S.stack.length`));
  h.js(`let g=0;while(S.stack.length&&g++<5)resolveTop();0`);
  await h.sleep(100);
  h.log('PV p1/p2 (10,7 -> 6,4)',h.js(`['p1','p2'].map(p=>S.players.find(q=>q.id===p).life).join('/')`));
};
