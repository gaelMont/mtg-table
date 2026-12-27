// Monarque : la couronne volée par blessures de combat passe par la pile (726.2) ; Jared interdit de la prendre ce tour-ci.
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.ts={lifeGained:{},attackers:0,drawn:{},spells:{}};S.mpool={};S.combat=null;S.blockReqs=[];S.monarch=null;for(const p of S.players){for(const z of Object.keys(p.zones))p.zones[z]=[];p.life=40;}pick=null;toast='';S.active='p1';S.phase='main1';S.turn=3;0`);
  const a=await h.add('Grizzly Bears');
  const hit=()=>h.js(`dealDmg(srcOfObj(compute(S).X.objs['${a}']),'P:p2',2,true,compute(S).X);pushPending();0`);
  h.js(`S.monarch='p2';0`);hit();
  h.log('avant résolution',h.js(`S.monarch`),'pile',h.js(`S.stack.map(s=>s.name+' ('+s.controller+')').join()`));
  h.js(`resolveTop();0`);h.log('après',h.js(`S.monarch`));
  const J=await h.add('Jared Carthalion, True Heir','hand');
  h.js(`S.monarch='p2';S.ts.noMonarch={p1:1};0`);hit();h.js(`resolveTop();0`);h.log('interdit ce tour : monarque',h.js(`S.monarch`));
  h.js(`S.ts.noMonarch={};0`);hit();h.js(`S.stack=[];0`);h.log('capacité contrecarrée : monarque',h.js(`S.monarch`));
};
