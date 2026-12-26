// Cartes exilées liées renvoyées par une capacité différée : Mechtitan Core, Meandering Towershell ; blessures +1 : Mechanized Warfare
module.exports=async(W,h)=>{
  const reset=()=>h.js(`delete S.result;for(const p of S.players){for(const z of Object.keys(p.zones))p.zones[z]=[];p.life=40;p.lost=false;p.drewEmpty=false;}S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.emblems=[];S.delayed=[];S.combat=null;S.loop=null;pick=null;S.active='p1';S.phase='main1';S.turn=1;0`);
  const run=()=>h.js(`let g=0;while((S.pending.length||S.stack.length||pick)&&g++<30){if(pick){const q=pick.qs?.[pick.i];if(!q){doStack();continue;}const o=(q.opts||q.a||[]).map(x=>x[0]);answer(q.pickN?o.slice(0,q.pickN):[o[0]]);}else if(S.pending.length)pushPending();else resolveTop();}0`);
  const bf=()=>h.js(`S.perms.map(p=>p.card.name+(p.tapped?'(e)':'')).sort().join(', ')`);
  reset();
  const core=await h.add('Mechtitan Core');for(const n of ['Ornithopter','Memnite',"Smuggler's Copter",'Steel Overseer','Grizzly Bears'])await h.add(n);
  for(let i=0;i<5;i++)await h.add('Wastes');
  h.js(`R.X=compute(S).X;openCheck(null,null,'ability','${core}',1);render();0`);
  h.log('sans choisir les 4, coût valide :',h.js(`String(!!pick.valid)`));
  h.js(`const ids=S.perms.filter(p=>['Ornithopter','Memnite',"Smuggler's Copter",'Steel Overseer'].includes(p.card.name)).map(p=>p.uid);pick=null;R.X=compute(S).X;openCheck(null,null,'ability','${core}',1);pick.xs=[[],ids];render();doStack();0`);run();
  h.log('Mechtitan :',bf());
  h.js(`R.X=compute(S).X;removePerm(S.perms.find(p=>p.card.name==='Mechtitan').uid,'exile',R.X);0`);run();
  h.log('jeton parti :',bf());

  reset();await h.add('Mechanized Warfare');const a=await h.add('Grizzly Bears');const o=await h.add('Ornithopter');const gp=await h.add('Goblin Piker');
  for(const [n,u] of [['vert',a],['artefact',o],['rouge',gp]]){h.js(`R.X=compute(S).X;P_('p2').life=40;dmgBatch={};dealDmg(srcOfObj(R.X.objs['${u}']),'P:p2',2,false,R.X);flushBatch(R.X);0`);h.log('2 blessures, source',n,'->',40-h.js(`P_('p2').life`));}

  reset();const t=await h.add('Meandering Towershell');await h.add('Wastes','library','p1');
  const attack=(ids)=>h.js(`S.phase='bcombat';S.combat=null;enterStep('attack');atkSel={${ids}};R.X=compute(S).X;declareAttackers(true);0`);
  h.js(`for(const p of S.perms)p.since=0;0`);
  attack(`'${t}':'p2'`);run();h.log('attaque :',bf(),'| exil',h.js(`Z('p1','exile').length`));
  attack('');run();h.log('autre combat du même tour :',bf()||'rien');
  h.js(`S.turn=2;S.active='p2';0`);attack('');run();h.log('tour adverse :',bf()||'rien');
  h.js(`S.turn=3;S.active='p1';S.phase='main1';0`);attack('');run();
  h.log('mon tour :',bf(),'| attaquants',h.js(`Object.keys(S.combat?.attackers||{}).length`),'phase',h.js(`S.phase`));
};
