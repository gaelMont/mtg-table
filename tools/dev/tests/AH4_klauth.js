// Klauth : une seule question de répartition, validée seulement quand le total est X (106.4).
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.ts={lifeGained:{},attackers:0,drawn:{},spells:{}};S.mpool={};S.combat=null;S.blockReqs=[];S.monarch=null;for(const p of S.players){for(const z of Object.keys(p.zones))p.zones[z]=[];p.life=40;}pick=null;toast='';S.active='p1';S.phase='main1';S.turn=3;0`);
  const kl=await h.add('Klauth, Unrivaled Ancient');
  h.js(`S.perms[0].card.p=7;const C=ensureCombat();C.attackers['${kl}']='p2';S.phase='attack';emit({type:'attacks',uid:'${kl}',player:'p2',defender:'p2'},compute(S).X);pushPending();resolveTop();R=compute(S);render();0`);
  const clic=(c,d)=>h.js(`document.querySelector('[data-act="chsplit"][data-c="${c}"][data-d="${d}"]').click();0`);
  h.log('questions',h.js(`pick.qs.length`),h.js(`pick.qs[0].q`));
  clic('R','1');clic('R','1');clic('R','-1');clic('U','1');
  h.log('bouton bloqué',h.js(`document.querySelector('[data-act="chok"]').disabled`));
  clic('G','all');
  h.js(`document.querySelector('[data-act="chok"]').click();0`);
  h.log('réserve',h.js(`poolText('p1')`),'question restante',h.js(`!!pick`));
};
