// Aura Gnarlid : les créatures de force inférieure à la sienne ne peuvent pas la bloquer (509.1b), force dynamique (Aura sur le champ de bataille)
module.exports=async(W,h)=>{
  const iss=(sel,v)=>h.js(`(()=>{const X=compute(S).X;${sel}=${v};const r=blockIssues(X);return r.length?r.length+' problème(s)':'légal'})()`);
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.emblems=[];S.active='p1';S.phase='block';S.turn=3;0`);
  const g=await h.add('Aura Gnarlid','battlefield','p1');
  const small=await h.add('Llanowar Elves','battlefield','p2');
  const bears=await h.add('Grizzly Bears','battlefield','p2');
  h.js(`S.perms.forEach(p=>{p.summoningSick=false;p.enteredTurn=1});ensureCombat();S.combat.attackers['${g}']='p2';0`);
  const pw=()=>h.js(`compute(S).X.objs['${g}'].p`);
  h.log('force de Gnarlid sans Aura :',pw());
  h.log('Elfe 1/1 bloque (force 1 < 2) :',iss('blkSel',`{'${small}':'${g}'}`));
  h.log('Ours 2/2 bloque (force 2, pas inférieure) :',iss('blkSel',`{'${bears}':'${g}'}`));
  await h.jsa(`const c=await dbCard('Pacifism');addPerm(clone(c),'p2',{attachedTo:'${small}'});render();return 1`);
  h.log('force de Gnarlid avec une Aura :',pw());
  h.log('Ours 2/2 bloque (force 2 < 3) :',iss('blkSel',`{'${bears}':'${g}'}`));
};
