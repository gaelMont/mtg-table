// Undiscovered Paradise : mana de n'importe quelle couleur, puis retour en main pendant le prochain dégagement de son contrôleur
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.delayed=[];S.emblems=[];S.active='p1';S.phase='main1';S.turn=3;0`);
  const u=await h.add('Undiscovered Paradise','battlefield','p1');
  h.js(`S.perms.forEach(p=>{p.enteredTurn=1});0`);
  const st=()=>h.js(`'champ:'+S.perms.filter(p=>p.card.name==='Undiscovered Paradise').length+' main:'+Z('p1','hand').filter(e=>e.card.name==='Undiscovered Paradise').length`);
  h.js(`doManaAb('${u}',0,['G']);0`);
  h.log('réserve G :',h.js(`poolOf('p1')['G|']||0`),'|',await st());
  h.js(`S.turn=4;S.active='p2';enterStep('untap');0`);
  h.log('dégagement adverse :',await st());
  h.js(`S.turn=5;S.active='p1';enterStep('untap');0`);
  h.log('dégagement de p1 :',await st());
};
