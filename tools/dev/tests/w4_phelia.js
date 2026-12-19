// Phelia : exile un autre permanent non terrain, le rend à l'étape de fin sous le contrôle de son propriétaire ; marqueur +1/+1 seulement s'il arrive sous le contrôle de Phelia.
module.exports=async(W,h)=>{
  const ctr=u=>h.js(`S.perms.find(x=>x.uid==='${u}')?.counters?.['+1/+1']||0`);
  const where=n=>h.js(`(()=>{const p=S.perms.find(x=>x.card.name==='${n}');return p?('champ, contrôleur '+p.controller):'hors du champ'})()`);
  const round=async(victim)=>{
    h.js(`S.perms=[];S.stack=[];S.pending=[];S.delayed=[];S.active='p1';0`);
    const ph=await h.add('Phelia, Exuberant Shepherd','battlefield','p1');
    const v=await h.add(victim,'battlefield',victim==='Grizzly Bears'?'p1':'p2');
    h.js(`S.phase='attack';ensureCombat();const p=S.perms.find(x=>x.uid==='${ph}');p.summoning=false;p.enteredTurn=-9;S.combat.attackers['${ph}']='p2';emit({type:'attacks',uid:'${ph}',defender:'p2'},compute(S).X);pushPending();0`);
    h.js(`S.stack[0].units[0].targets=['${v}'];0`);
    h.js(`while(S.stack.length)resolveTop();0`);
    h.log(victim,': après attaque',await where(victim));
    h.js(`S.active='p1';enterStep('end');pushPending();let n=0;while(S.stack.length&&n++<6)resolveTop();0`);
    h.log(' après étape de fin',await where(victim),'marqueurs Phelia',await ctr(ph));
  };
  await round('Grizzly Bears');await round('Hill Giant');
};
