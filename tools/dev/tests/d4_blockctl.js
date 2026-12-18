// Odric, Master Tactician : avec au moins trois autres attaquants, son contrôleur choisit les blocages
module.exports=async(W,h)=>{
  const o=await h.add('Odric, Master Tactician','battlefield','p1');
  const ids=[];for(let i=0;i<3;i++)ids.push(await h.add('Grizzly Bears','battlefield','p1'));
  h.js(`S.active='p1';S.phase='attack';ensureCombat();for(const u of ['${o}',...${JSON.stringify(ids)}]){const p=S.perms.find(x=>x.uid===u);p.summoning=false;p.enteredTurn=-9;S.combat.attackers[u]='p2';}emit({type:'attacks',uid:'${o}',defender:'p2'},compute(S).X);0`);
  const run=()=>h.js(`let g=0;while((S.pending.length||S.stack.length)&&g++<8){if(S.pending.length)pushPending();else resolveTop();}0`);
  run();
  h.log('contrôle des blocages',h.js(`S.combat.blockCtl||'aucun'`));
  // seulement deux autres attaquants : rien
  h.js(`S.combat=null;ensureCombat();for(const u of ['${o}','${ids[0]}','${ids[1]}'])S.combat.attackers[u]='p2';emit({type:'attacks',uid:'${o}',defender:'p2'},compute(S).X);0`);
  run();
  h.log('avec deux autres attaquants',h.js(`S.combat.blockCtl||'aucun'`));
};
