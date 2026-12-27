// Diamond Lion : capacité de mana « comme un éphémère » avec engagement, défausse de la main et sacrifice.
module.exports=async(W,h)=>{
  const reset=(sick)=>h.js(`S.perms=[];S.stack=[];S.pending=[];pick=null;toast=null;S.pool={};S.mpool={};S.turn=5;S.active='p1';S.phase='main1';Z('p1','hand').length=0;Z('p1','graveyard').length=0;0`);
  const state=()=>h.log(' lion',h.js(`S.perms.some(p=>p.card.name==='Diamond Lion')`),'main',h.js(`Z('p1','hand').length`),'cimetière',h.js(`Z('p1','graveyard').map(e=>e.card.name).sort().join()`),'| question',h.js(`pick?.qs?.[pick.i]?.q||''`),'|',h.js(`toast||''`));
  for(const [lbl,sick,busy] of [['A normal',0,0],['B mal d\'invocation',1,0],['C pendant un lancement',0,1]]){
    reset();const u=await h.add('Diamond Lion','battlefield','p1');await h.add('Shock','hand','p1');
    h.js(`if(${sick})S.perms[0].ctlSince={p1:S.turn};${busy?"pick={mode:'cast'};":''}doManaAb('${u}',0);0`);h.js(`if(pick?.mode==='manacost'){render();document.querySelector('[data-act="manapay"]').click();}if(S.manaChoice){const mc=S.manaChoice;mc.units.forEach((u,k)=>mc.picks[k]='R');doManaAb(mc.u,mc.i,mc.picks,mc.paid);}render();0`);h.log(lbl);if(busy)h.js(`pick=null;0`);state();h.log(' réserve',h.js(`poolText('p1')`));h.js(`S.manaChoice=null;0`);
  }
};
