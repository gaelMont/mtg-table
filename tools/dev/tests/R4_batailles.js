// Batailles automatisées : Fiora (verso), Ravnica, New Capenna (verso), Pyrulea, Alara.
module.exports=async(W,h)=>{
  const reset=()=>h.js(`pick=null;toast='';S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.loop=null;S.combat=null;S.cdSince={};S.active='p1';S.phase='main1';S.turn=5;S.players.forEach(p=>{p.lost=false;p.life=40;p.zones.hand=[];p.zones.library=[];p.zones.exile=[];p.zones.graveyard=[]});0`);
  const run=()=>h.js(`(()=>{let A={},g=0;while((S.pending.length||S.stack.length||pick)&&g++<30){if(S.loop)break;if(pick&&pick.mode==='choice'){for(const q of pick.qs){if(q.input)A[q.key]=[];else if(q.opts)A[q.key]=q.opts.slice(0,q.pickN||1).map(x=>x[0]);else A[q.key]=q.a[0][0];}pick=null;resolveTop(A);continue;}if(S.pending.length){pushPending();const t=S.stack[S.stack.length-1];if(S.tgt){if(t.units?.[0])t.units[0].targets=[S.tgt];t.targets=[S.tgt];}continue;}resolveTop(A);}S.tgt=null;render();return 0;})()`);
  const etb=u=>h.js(`S.pending=[];emit({type:'etb',uid:'${u}'},compute(S).X);0`);
  const names=(p,z)=>h.js(`Z('${p}','${z}').map(e=>e.card.name).join(',')`);
  // Pyrulea : terrain au-dessus après le regard 3 -> pioche
  reset();let u=await h.add('Invasion of Pyrulea','battlefield','p1');await h.add('Forest','library','p1');
  etb(u);run();h.log('Pyrulea main :',names('p1','hand')||'vide');
  reset();u=await h.add('Invasion of Pyrulea','battlefield','p1');await h.add('Grizzly Bears','library','p1');
  etb(u);run();h.log('Pyrulea (ni terrain ni recto verso), main :',names('p1','hand')||'vide');
  // Ravnica : ne vise pas un permanent à exactement deux couleurs
  reset();u=await h.add('Invasion of Ravnica','battlefield','p1');const g=await h.add('Grizzly Bears','battlefield','p2');const k=await h.add('Kaalia of the Vast','battlefield','p2');const t=await h.add('Putrid Leech','battlefield','p2');
  h.log('Ravnica cibles légales',h.js(`(()=>{const f=dbCard&&S.perms.find(p=>p.uid==='${u}').card.abilities[0].target;const X=compute(S).X;return ['${g}','${k}','${t}'].filter(i=>match(X.objs[i],f,X,{controller:'p1',src:'${u}'})).map(i=>X.objs[i].name).join(',')})()`));
  // Marchesa : pioche et perd 1 PV seulement sans blessures de combat depuis son dernier tour
  reset();u=await h.add('Invasion of Fiora','battlefield','p1');h.js(`const p=S.perms.find(p=>p.uid==='${u}');p.transformed=true;p.protector=null;delete p.counters.defense;p.hadDefense=false;render();0`);
  await h.add('Forest','library','p1');
  const up=()=>{h.js(`S.pending=[];emit({type:'step',step:'upkeep',player:'p1'},compute(S).X);0`);run();};
  h.js(`S.cdSince={p1:1};0`);up();h.log('Marchesa après blessure : PV',h.js(`S.players[0].life`));
  h.js(`S.cdSince={};0`);up();h.log('Marchesa sans blessure : PV',h.js(`S.players[0].life`),'| main',names('p1','hand'));
  // le marqueur vient bien d'une vraie blessure de combat
  reset();const at=await h.add('Grizzly Bears','battlefield','p1');h.js(`S.phase='attack';S.perms.forEach(p=>{p.sick=false;p.enteredTurn=0});render();atkSel={'${at}':'p2'};declareAttackers(false);S.pending=[];S.phase='block';blkSel={};declareBlockers(true);S.pending=[];S.phase='damage';dealDamage(false);render();0`);
  h.log('blessé au combat depuis son dernier tour : p2',h.js(`!!S.cdSince.p2`),'| p1',h.js(`!!S.cdSince.p1`));
  // Holy Frazzle-Cannon
  reset();const c=await h.add('Invasion of New Capenna','battlefield','p1');h.js(`const p=S.perms.find(p=>p.uid==='${c}');p.transformed=true;p.protector=null;delete p.counters.defense;p.hadDefense=false;render();0`);
  const a=await h.add('Grizzly Bears','battlefield','p1');await h.add('Runeclaw Bear','battlefield','p1');await h.add('Serra Angel','battlefield','p1');
  h.js(`S.perms.find(p=>p.uid==='${c}').attachedTo='${a}';S.phase='attack';S.perms.forEach(p=>{p.sick=false;p.enteredTurn=0});render();atkSel={'${a}':'p2'};declareAttackers(false);0`);run();
  h.log('Canon : marqueurs',h.js(`S.perms.filter(p=>p.counters['+1/+1']).map(p=>p.card.name+' '+p.counters['+1/+1']).join(', ')`));
  // Alara : deux non-terrains VM<=4, un lancé ou non, un en main, le reste dessous
  reset();u=await h.add('Invasion of Alara','battlefield','p1');
  for(const n of ['Forest','Grizzly Bears','Colossal Dreadmaw','Runeclaw Bear','Island'])await h.add(n,'library','p1');
  etb(u);run();h.log('Alara lançables',h.js(`(S.loop?.castable||[]).map(id=>locate(id).e.card.name).join(',')`));
  h.js(`loopEnd('fin.');render();0`);run();
  h.log('main',names('p1','hand'),'| exil',names('p1','exile')||'vide','| bibliothèque',h.js(`Z('p1','library').length`));
};
