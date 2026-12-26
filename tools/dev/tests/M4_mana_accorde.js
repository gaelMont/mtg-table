// Capacités de mana accordées proposées au paiement automatique (Katilda)
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='main1';0`);
  for(const n of ["Katilda, Dawnhart Prime","Elite Vanguard","Grizzly Bears"]) await h.jsa(`addPerm(await dbCard(${JSON.stringify(n)}),'p1',{enteredTurn:-1});render();return 1`);
  h.log(h.js(`manaSources('p1',compute(S).X).map(s=>s.name+':'+s.units.join('|')).join(', ')`));
  const pay=c=>h.js(`payable('p1','${c}',0,compute(S).X,'','',[]).ok`);
  h.log('{W}{G}',pay('{W}{G}'),'{U}',pay('{U}'),'{3}',pay('{3}'));
};
