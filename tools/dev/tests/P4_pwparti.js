// Planeswalker attaqué parti : la créature reste attaquante (506.4c, 702.19e, 702.19f).
module.exports=async(W,h)=>{
  const run=async(att,block)=>{
    h.js(`pick=null;S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.combat=null;S.active='p1';S.phase='main1';S.turn=5;S.players.forEach(p=>{p.lost=false;p.life=40});0`);
    const t=await h.add(att,'battlefield','p1');
    const w=await h.add('Jace Beleren','battlefield','p2');
    const b=block?await h.add('Grizzly Bears','battlefield','p2'):null;
    h.js(`S.phase='attack';S.perms.forEach(p=>{p.sick=false;p.enteredTurn=0});atkSel={'${t}':'W:${w}'};declareAttackers(true);S.pending=[];0`);
    h.js(`S.phase='block';removePerm('${w}','gy',compute(S).X);blkSel={${b?`'${b}':'${t}'`:''}};declareBlockers(true);S.pending=[];S.phase='damage';render();0`);
    h.log(att,block?'bloquée':'non bloquée','| attaquante',h.js(`'${t}' in S.combat.attackers`),'|',h.js(`planDamage(compute(S).X).plan.map(d=>d.none?'aucune':(d.to.startsWith('P:')?'joueur ':'bloqueur ')+d.n).join(', ')`));
    h.js(`dealDamage(false);render();0`);h.log('PV p2',h.js(`P_('p2').life`));
  };
  for(const a of ['Grizzly Bears','Colossal Dreadmaw',"Thrasta, Tempest's Roar"]){await run(a,false);await run(a,true);}
};
