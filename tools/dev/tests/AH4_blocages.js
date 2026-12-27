// Invasion Plans / Odric : le plus récent choisit les blocages (613.7) ; « doit bloquer » ne force ni coût ni maximum dépassé (509.1c).
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.ts={lifeGained:{},attackers:0,drawn:{},spells:{}};S.mpool={};S.combat=null;S.blockReqs=[];S.monarch=null;for(const p of S.players){for(const z of Object.keys(p.zones))p.zones[z]=[];p.life=40;}pick=null;toast='';S.active='p1';S.phase='main1';S.turn=3;0`);
  const atk=await h.add('Grizzly Bears'),b1=await h.add('Grizzly Bears','battlefield','p2'),b2=await h.add('Grizzly Bears','battlefield','p2');
  const ip=await h.add('Invasion Plans');
  h.js(`const C=ensureCombat();C.attackers['${atk}']='p2';S.phase='attack';0`);
  const who=()=>h.js(`blockChooser(compute(S).X).pid`);
  const iss=()=>h.js(`blockIssues(compute(S).X).length`);
  h.log('Plans seul',who());
  h.js(`S.combat.blockCtl='p2';S.combat.blockCtlTs=S.nextTs++;0`);h.log('effet plus récent',who());
  h.js(`S.perms.find(p=>p.uid==='${ip}').ts=S.nextTs++;0`);h.log('Plans plus récents',who());
  h.log('doit bloquer, aucun bloc : problèmes',iss());
  const sa=await h.add('Silent Arbiter');
  h.js(`blkSel={'${b1}':'${atk}'};0`);h.log('maximum 1 bloqueur, un bloc : problèmes',iss());
  h.js(`S.perms=S.perms.filter(p=>p.uid!=='${sa}');blkSel={};S.blockReqs=[{turn:3,blocker:'${b1}'}];S.perms=S.perms.filter(p=>p.uid!=='${ip}');0`);
  h.log('exigence ciblée sans taxe',iss());
  await h.add('Archangel of Tithes');
  h.log('avec taxe de blocage (Archange qui attaque)',h.js(`S.combat.attackers[S.perms[S.perms.length-1].uid]='p2';S.perms[S.perms.length-1].tapped=true;blockIssues(compute(S).X).length`));
};
