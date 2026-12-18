// Stranglehold : un adversaire saute son tour supplémentaire (614.10)
module.exports=async(W,h)=>{
  await h.add('Stranglehold','battlefield','p1');
  h.js(`S.active='p2';S.extraTurns=['p2'];newTurn();0`);
  h.log('actif',h.js(`S.active`));
  h.js(`S.active='p1';S.extraTurns=['p1'];newTurn();0`);
  h.log('actif (tour sup. du contrôleur)',h.js(`S.active`));
};
