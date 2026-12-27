// Final Act (modes, « perd tous ses marqueurs »), Fighter Class (niveaux, réduction d'équipement, blocage forcé), Fiendlash (force de la créature blessée)
module.exports=async(W,h)=>{
  h.js(`S.active='p1';S.phase='main1';S.stack=[];0`);
  // Final Act
  h.js(`S.perms=[];0`);
  await h.add('Grizzly Bears','battlefield','p2');
  await h.add('Shock','graveyard','p2');
  const fa=await h.add('Final Act','hand','p1');
  h.js(`const a=P_('p1'),b=P_('p2');a.poison=2;b.poison=3;b.energy=4;b.experience=1;b.rad=2;b.ticket=5;openCheck(Z('p1','hand').find(x=>x.card.name==='Final Act').card,'p1','cast',null,null,'${fa}');pick.modeSel=[0,3,4];render();doStack();if(S.stack.length)resolveTop();pick=null;render();0`);
  h.log('adversaire :',h.js(`(()=>{const b=P_('p2');return [b.poison,b.energy,b.experience,b.rad,b.ticket].join(',')+' cim='+Z('p2','graveyard').length+' créatures='+S.perms.filter(p=>p.controller==='p2').length})()`),'| moi poison',h.js(`P_('p1').poison`));
  // Fighter Class
  h.js(`S.perms=[];S.stack=[];S.pending=[];0`);
  const fc=await h.add('Fighter Class','battlefield','p1');
  const sw=await h.add('Short Sword','battlefield','p1');
  const atk=await h.add('Grizzly Bears','battlefield','p1');
  const atk2=await h.add('Hill Giant','battlefield','p1');
  const bl=await h.add('Wall of Stone','battlefield','p2');
  const cost=()=>h.js(`(()=>{const p=S.perms.find(x=>x.uid==='${sw}');pick={mode:'ability',card:p.card,player:'p1',srcUid:p.uid,act:p.card.activations[0],sel:{}};const c=costOf(pick);pick=null;return JSON.stringify(c)})()`).slice(0,90);
  for(const n of [1,2]){h.js(`S.perms.find(x=>x.uid==='${fc}').classLevel=${n};render();0`);h.log('équiper niveau',n,':',cost());}
  h.js(`S.perms.find(x=>x.uid==='${fc}').classLevel=3;for(const p of S.perms)p.sick=false;S.stack=[];S.pending=[];S.phase='attack';S.cmbTurn=S.turn;S.cmbN=1;const C=ensureCombat();for(const u of ['${atk}','${atk2}']){C.attackers[u]='p2';}for(const u of ['${atk}','${atk2}'])emit({type:'attacks',uid:u,player:'p2',defender:'p2'},compute(S).X);0`);
  h.log('déclenchements :',h.js(`S.pending.length`));
  h.js(`for(const t of S.pending)t.sel=['${bl}'];pushPending();while(S.stack.length)resolveTop();render();0`);
  h.log('exigences :',h.js(`(S.blockReqs||[]).filter(q=>q.blocker==='${bl}'&&q.cmb).length`));
  const iss=b=>h.js(`(()=>{for(const k in blkSel)delete blkSel[k];for(const k in blkSel2)delete blkSel2[k];${b?`blkSel['${bl}']='${b}';`:''}return blockIssues(compute(S).X).join(' / ')||'ok'})()`);
  h.log('sans blocage :',iss(null));h.log('bloque A :',iss(atk));h.log('bloque B :',iss(atk2));
  h.js(`S.cmbN=2;0`);h.log('combat suivant :',iss(null));
  // Fiendlash
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.combat=null;S.phase='main1';0`);
  const whip=await h.add('Fiendlash','battlefield','p1');
  for(const [nom,dg] of [['Wall of Stone',1],['Child of Night',5]]){
    const c=await h.add(nom,'battlefield','p1');
    h.js(`S.perms.find(x=>x.uid==='${whip}').attachedTo='${c}';P_('p1').life=20;P_('p2').life=20;S.pending=[];render();dmgBatch={};const s=srcOfObj(compute(S).X.objs['${whip}']);dealDmg(s,'${c}',${dg},false,compute(S).X);flushBatch(compute(S).X);render();0`);
    h.log(nom,': en attente',h.js(`S.pending.length`));
    h.js(`for(const t of S.pending)t.sel=['P:p2'];pushPending();while(S.stack.length)resolveTop();render();0`);
    h.log(' sur le champ',h.js(`S.perms.some(p=>p.uid==='${c}')`),'| PV p1',h.js(`P_('p1').life`),'p2',h.js(`P_('p2').life`));
  }
};
