// Monstrous Hound : n'attaque et ne bloque que si son contrôleur a plus de terrains (508.1c, 509.1b).
module.exports=async(W,h)=>{
  const reset=()=>h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.combat=null;S.loop=null;pick=null;atkSel={};S.active='p1';S.phase='main1';S.players.forEach(p=>{p.life=40;for(const z of ['hand','graveyard','exile','library'])Z(p.id,z).length=0});render();0`);
  reset();const u=await h.add('Monstrous Hound');const lion=await h.add('Grizzly Bears','battlefield','p2');
  h.js(`S.perms.forEach(p=>{p.ts=0;p.enteredTurn=-1;p.sick=false});render();0`);
  const atk=(d)=>h.js(`atkSel={'${u}':'${d}'};attackIssues(R.X).join(' ; ')||'attaque légale'`);
  const can=()=>h.js(`canAttack(S.perms.find(p=>p.uid==='${u}'),R.X.objs['${u}'],R.X).filter(t=>/terrains/.test(t)).join()||'peut'`);
  h.log('0 contre 0 :',can());
  await h.add('Mountain');await h.add('Island','battlefield','p2');await h.add('Island','battlefield','p2');await h.add('Mountain');
  await h.add('Mountain');
  h.log('3 contre 2 :',can(),'|',atk('p2'));
  await h.add('Island','battlefield','p2');h.log('3 contre 3 :',atk('p2'));
  const bl=()=>h.js(`atkSel={};canBlock(S.perms.find(p=>p.uid==='${u}'),R.X.objs['${u}'],R.X.objs['${lion}'],R.X).join()||'bloque'`);
  h.js(`S.active='p2';render();0`);h.log('blocage 3 contre 3 :',bl());
  await h.add('Mountain');h.log('blocage 4 contre 3 :',bl());
};
