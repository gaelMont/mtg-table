// Odric, Blood-Cursed : une Sang par capacité différente parmi les créatures contrôlées (variantes et doublons comptés une fois).
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.active='p1';S.phase='main1';0`);
  await h.add('Colossal Dreadmaw','battlefield','p1');await h.add('Colossal Dreadmaw','battlefield','p1');
  await h.add('Vampire Nighthawk','battlefield','p1');await h.add('Serra Angel','battlefield','p2');
  const o=await h.add('Odric, Blood-Cursed','hand','p1');
  h.js(`const l=takeCard('${o}');const p=cardToBattlefield(l.e,'p1');render();pushPending();0`);
  for(let i=0;i<3&&h.js(`S.stack.length`);i++)h.js(`resolveTop();0`);
  h.log('Sang (trample, flying, deathtouch, lifelink = 4) :',h.js(`S.perms.filter(p=>p.card.name==='Blood').length`));
};
