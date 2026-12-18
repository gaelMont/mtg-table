// Elkin Bottle : exile la carte du dessus, jouable jusqu'au début de ton prochain entretien (durée « ynext »).
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.loop=null;S.active='p1';S.phase='main1';S.ts={spells:{},cast:[]};0`);
  const b=await h.add('Elkin Bottle','battlefield','p1');
  h.js(`Z('p1','library').length=0;0`);await h.add('Forest','library','p1');await h.add('Grizzly Bears','library','p1');
  const top=h.js(`Z('p1','library')[0].card.name`);
  const play=()=>h.js(`(()=>{const e=Z('p1','exile')[0];return e?e.card.name+':'+(!!permission(e.card,e.id,'exile','p1')?'jouable':'non jouable'):'rien en exil'})()`);
  h.js(`openCheck(null,null,'ability','${b}',0);pick.sel={};render();doStack();0`);
  h.js(`resolveTop();0`);
  h.log('dessus avant :',top,'; exil :',play());
  h.log('bibliothèque',h.js(`Z('p1','library').length`),'effets',h.js(`(S.emblems||[]).length+'/'+(S.effects||[]).length`));
  h.js(`newTurn();0`);
  h.log('tour adverse (actif '+h.js('S.active')+') :',play());
  h.js(`newTurn();0`);
  h.log('ton prochain tour (actif '+h.js('S.active')+') :',play());
};
