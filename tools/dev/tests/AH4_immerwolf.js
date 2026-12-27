// Immerwolf : le bouton « Transformer » respecte « ne peut pas se transformer » (101.2). Imperiosaur : origine du mana ajouté à la main (106.6).
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.ts={lifeGained:{},attackers:0,drawn:{},spells:{}};S.mpool={};S.combat=null;S.blockReqs=[];S.monarch=null;for(const p of S.players){for(const z of Object.keys(p.zones))p.zones[z]=[];p.life=40;}pick=null;toast='';S.active='p1';S.phase='main1';S.turn=3;0`);
  const ww=await h.add('Daybreak Ranger');await h.add('Immerwolf');
  h.js(`render();0`);const clic=a=>h.js(`document.querySelector(${JSON.stringify(a)}).click();0`);
  const tr=`[data-act="transform"][data-u="${ww}"]`;
  h.js(`S.perms.find(p=>p.uid==='${ww}').transformed=true;render();0`);
  clic(tr);h.log('avec Immerwolf, face non humaine : reste transformé',h.js(`!!S.perms.find(p=>p.uid==='${ww}').transformed`));
  h.js(`S.perms.find(p=>p.uid==='${ww}').transformed=false;render();0`);clic(tr);h.log('face humaine : se transforme',h.js(`!!S.perms.find(p=>p.uid==='${ww}').transformed`));
  await h.add('Imperiosaur','hand');
  h.js(`render();0`);
  h.js(`S.poolOpen={p1:true};render();0`);
  clic('[data-act="poolnew"][data-p="p1"][data-c="G"]');
  h.log('question',h.js(`pick&&pick.qs[0].q`));
  h.js(`answer('basic');0`);
  h.log('réserve basique',h.js(`Object.keys(poolOf('p1')).join()`));
};
