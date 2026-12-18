// Sorin, Grim Nemesis : +1 (révèle, perte de vie = MV), -9 (jetons = plus haut total de points de vie parmi tous les joueurs).
module.exports=async(W,h)=>{
  const ab=async(u,i)=>{h.js(`openCheck(null,null,'ability','${u}',${i});render();doStack();0`);h.js(`resolveTop();0`);
    let q=0;while(h.js(`!!pick`)&&q++<5)h.js(`answer('yes')`);};
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.active='p1';S.phase='main1';0`);
  const so=await h.add('Sorin, Grim Nemesis','battlefield','p1');
  h.js(`S.perms.find(p=>p.uid==='${so}').counters.loyalty=9;S.players[0].life=7;S.players[1].life=12;0`);
  await h.add('Colossal Dreadmaw','library','p1');
  await ab(so,0);
  h.log('+1 : main',h.js(`Z('p1','hand').map(e=>e.card.name).join(',')`),'vie adv',h.js(`S.players[1].life`),'loyauté',h.js(`S.perms.find(p=>p.uid==='${so}').counters.loyalty`));
  h.js(`S.perms.find(p=>p.uid==='${so}').pwUsed=0;S.perms.find(p=>p.uid==='${so}').counters.loyalty=9;S.players[1].life=12;0`);
  await ab(so,2);
  h.log('-9 : jetons',h.js(`S.perms.filter(p=>p.card.token&&p.card.name.includes('Vampire')).length`),'(plus haut total 12)','loyauté',h.js(`S.perms.find(p=>p.uid==='${so}')?.counters.loyalty??'mort'`));
  h.js(`S.players[0].life=30;0`);
  h.log('highestLife',h.js(`ev({highestLife:1},compute(S).X,{controller:'p1'})`));
};
