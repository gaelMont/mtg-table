// Yurlok of Scorch Thrash : chaque joueur ajoute {B}{R}{G} ; le mana perdu fait perdre autant de PV (106.4, 500.5).
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.mpool={};S.active='p1';S.phase='main1';0`);
  const y=await h.add('Yurlok of Scorch Thrash','battlefield','p1');await h.add('Yurlok of Scorch Thrash','battlefield','p2');
  const life=()=>h.js(`S.players.map(p=>p.id+':'+p.life).join(' ')`);
  const pools=()=>h.js(`S.players.map(p=>p.id+':'+poolText(p.id)).join(' ')`);
  h.js(`S.perms.find(p=>p.uid==='${y}').sick=false;poolAdd('p1','C','',1);R={X:compute(S).X};doManaAb('${y}',R.X.objs['${y}'].abilities.findIndex(a=>a.kind==='mana'));0`);
  h.log('réserves :',pools());
  h.js(`R={X:compute(S).X};enterStep('bcombat');0`);
  h.log('après l’étape (un seul prélèvement malgré deux Yurlok) :',life(),'|',pools());
  h.js(`poolAdd('p2','R','',2);S.stack=[];R={X:compute(S).X};enterStep('end');0`);
  h.log('p2 perd 2 de plus :',life());
};
