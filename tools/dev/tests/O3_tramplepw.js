// Thrasta : piétinement sur les planeswalkers (702.19c).
module.exports=async(W,h)=>{
  const run=async(block,others)=>{
    h.js(`pick=null;S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.active='p1';S.phase='main1';S.turn=5;S.players.forEach(p=>{p.lost=false;p.life=40});0`);
    const t=await h.add("Thrasta, Tempest's Roar",'battlefield','p1');
    const o=others?await h.add('Grizzly Bears','battlefield','p1'):null;
    const w=await h.add('Jace Beleren','battlefield','p2');
    const b=block?await h.add('Grizzly Bears','battlefield','p2'):null;
    h.js(`S.phase='attack';S.perms.forEach(p=>{p.sick=false;p.enteredTurn=0});atkSel={'${t}':'W:${w}'${o?`,'${o}':'W:${w}'`:''}};declareAttackers(true);S.pending=[];0`);
    h.js(`S.phase='block';blkSel={${b?`'${b}':'${t}'`:''}};declareBlockers(true);S.pending=[];S.phase='damage';render();0`);
    h.log(block?'bloquée':'non bloquée',others?'+ ours':'','|',h.js(`planDamage(compute(S).X).plan.map(d=>(d.over?'contrôleur':d.to.startsWith('P:')?'joueur':d.to==='${w}'?'Jace':'bloqueur')+' '+d.n).join(', ')`));
    return{t,w,b};
  };
  await run(false,false);await run(true,false);await run(false,true);
  const {t,w}=await run(true,false);
  h.js(`S.combat.assign={'${t}':{over:7}};0`);h.log('interdit',h.js(`assignIssues(compute(S).X).length`));
  h.js(`S.combat.assign={};dealDamage(false);render();0`);
  h.log('PV p2',h.js(`P_('p2').life`),'| Jace en jeu',h.js(`S.perms.some(p=>p.uid==='${w}')`));
};
