// Maîtrise du feu X (702.189a) : Sun Warriors ajoute autant de {R} que de créatures que son contrôleur contrôle, à l'attaque.
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='combat';0`);
  const sw=await h.add('Sun Warriors','battlefield','p1');await h.add('Grizzly Bears','battlefield','p1');await h.add('Grizzly Bears','battlefield','p2');
  h.log('déclencheur présent',h.js(`(S.perms.find(p=>p.uid==='${sw}').card.abilities||[]).filter(a=>/Maîtrise du feu/.test(a.text||'')).length`));
  h.js(`emit({type:'attacks',uid:'${sw}'},compute(S).X);pushPending();let g=0;while(S.stack.length&&g++<4)resolveTop();0`);
  h.log('mana conservé jusqu'+"'"+'à la fin du combat (fbKeep)',h.js(`JSON.stringify(S.fbKeep||{})`),'réserve',h.js(`JSON.stringify(S.players.find(p=>p.id==='p1').pool||{})`));
};
