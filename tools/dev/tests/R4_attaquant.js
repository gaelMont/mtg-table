// « engagé et attaquant » (508.4) : le contrôleur choisit joueur, planeswalker ou bataille protégée par un adversaire.
module.exports=async(W,h)=>{
  const setup=async()=>{h.js(`pick=null;toast='';S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.delayed=[];S.loop=null;S.combat=null;S.active='p1';S.phase='attack';S.turn=5;
    if(S.players.length<3)S.players.push({id:'p3',name:'Adversaire 2',life:40,zones:{hand:[],library:[],exile:[],graveyard:[]}});S.players.forEach(p=>{p.lost=false;p.life=40;p.zones.hand=[]});0`);};
  // résout tout ; aux questions « qui attaque-t-il » : note les choix et prend le dernier
  const run=(want)=>h.js(`(()=>{let A={},seen=null,g=0;while((S.pending.length||S.stack.length||pick)&&g++<30){if(pick&&pick.mode==='choice'){for(const q of pick.qs){if(q.key.startsWith('ad:')){seen=q.a.map(x=>x[1]);A[q.key]=q.a[q.a.length-1][0];}else if(q.opts)A[q.key]=[q.opts[0][0]];else A[q.key]=q.a[0][0];}pick=null;resolveTop(A);continue;}if(S.pending.length){pushPending();continue;}resolveTop(A);}render();return seen;})()`);
  const who=u=>h.js(`(()=>{const d=S.combat?.attackers?.['${u}'];return d?(d.startsWith('W:')?R.X.objs[d.slice(2)].name:d):'non attaquant'})()`);
  const attack=(u,d)=>h.js(`pick=null;S.perms.forEach(p=>{p.sick=false;p.enteredTurn=0});render();atkSel={'${u}':'${d}'};declareAttackers(false);render();0`);
  const uidOf=n=>h.js(`S.perms.find(p=>p.card.name===${JSON.stringify(n)})?.uid||''`);
  await setup();
  const cap=await h.add('Preeminent Captain','battlefield','p1');
  await h.add('Invasion of Dominaria','battlefield','p2'); // protégée par un adversaire
  h.js(`S.perms.find(p=>p.card.name==='Invasion of Dominaria').protector='p3';0`);
  await h.add('Jace Beleren','battlefield','p2');
  await h.add('Ballyrush Banneret','hand','p1');
  h.js(`S.pending=[];0`);attack(cap,'p2');
  const seen=run();
  h.log('choix',(seen||[]).join(' | '));
  h.log('Banneret',who(uidOf('Ballyrush Banneret')),'| engagé',h.js(`!!S.perms.find(p=>p.card.name==='Ballyrush Banneret')?.tapped`));
  // moveCard (Alesha) : même choix
  await setup();
  const al=await h.add('Yore-Tiller Nephilim','battlefield','p1');await h.add('Grizzly Bears','graveyard','p1');
  h.js(`S.pending=[];0`);attack(al,'p2');
  h.js(`(()=>{pushPending();const t=S.stack[S.stack.length-1];const id='Z:'+Z('p1','graveyard')[0].id;if(t.units?.[0])t.units[0].targets=[id];t.targets=[id];})()`);
  const s2=run();h.log('Nephilim, choix',(s2||[]).join(' | '),'| Ours',who(uidOf('Grizzly Bears')));
  // Zara : seul le joueur défenseur (ou son planeswalker), jamais un autre
  await setup();
  const z=await h.add('Zara, Renegade Recruiter','battlefield','p1');await h.add('Jace Beleren','battlefield','p2');await h.add('Grizzly Bears','hand','p2');
  h.js(`S.pending=[];0`);attack(z,'p2');
  const s3=run();h.log('Zara, choix',(s3||[]).join(' | '),'| Ours',who(uidOf('Grizzly Bears')));
  // Shredder : « that player » = l'autre adversaire de l'itération (pas de choix)
  await setup();
  const sh=await h.add('Shredder, Shadow Master','battlefield','p1');h.js(`S.pending=[];0`);attack(sh,'p2');run();
  h.log('jetons Shredder',h.js(`S.perms.filter(p=>p.card.token).map(p=>(S.combat.attackers[p.uid]||'aucun')+(p.tapped?' engagé':'')).join(',')`));
  // Shark Shredder : la créature volée attaque le joueur blessé
  await setup();
  const sk=await h.add('Shark Shredder, Killer Clone','battlefield','p1');await h.add('Grizzly Bears','graveyard','p2');h.js(`S.pending=[];0`);attack(sk,'p2');
  h.js(`S.pending=[];S.phase='block';blkSel={};declareBlockers(true);S.pending=[];S.phase='damage';dealDamage(false);pushPending();const t=S.stack[S.stack.length-1];const id='Z:'+Z('p2','graveyard')[0].id;if(t){if(t.units?.[0])t.units[0].targets=[id];t.targets=[id];}0`);run();
  h.log('Shark, Ours',who(uidOf('Grizzly Bears')));
};
