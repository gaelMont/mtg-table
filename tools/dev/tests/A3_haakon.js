// Haakon : lançable depuis le cimetière seulement ; les sorts de Chevalier depuis le cimetière tant qu'il est en jeu.
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];pick=null;S.active='p1';S.phase='main1';S.players.forEach(p=>{Z(p.id,'graveyard').length=0;Z(p.id,'hand').length=0});render();0`);
  const t=(z)=>h.jsa(`const c=clone(await dbCard('Haakon, Stromgald Scourge'));const e=putCard('p1','${z}',c);render();pick={mode:'cast',kind:'cast',card:c,player:'p1',from:e.id,fromZone:'${z}'};const r=timing(c,'p1','cast');pick=null;takeCard(e.id);render();return r.ok?'autorisé':'interdit'`);
  for(const z of ['graveyard','hand','exile','command'])h.log(' Haakon depuis',z,':',await t(z));
  await h.add('Haakon, Stromgald Scourge','battlefield','p1');h.js(`render();0`);
  h.log(' Haakon en jeu, Grizzly Bears :',await h.jsa(`const c=clone(await dbCard('Grizzly Bears'));const e=putCard('p1','hand',c);render();pick={mode:'cast',kind:'cast',card:c,player:'p1',from:e.id,fromZone:'hand'};const r=timing(c,'p1','cast');pick=null;return r.ok?'autorisé':'interdit'`));
  h.log(' chevalier du cimetière :',await h.jsa(`const c=clone(await dbCard('White Knight'));const e=putCard('p1','graveyard',c);render();return permission(c,e.id,'graveyard','p1')?'permis':'non'`));
};
