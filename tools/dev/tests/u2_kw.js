// Mots-clés Forge non cités (kw_u2) : entretien cumulatif à coût non mana (702.24a), marche sur les terrains non de base (702.14), défense talismanique contre les cartes monocolores (702.11d), partenaire avec (702.124j), doit être bloquée par (509.1c)
module.exports=async(W,h)=>{
  const reset=(a)=>h.js(`S.perms=[];S.stack=[];S.pending=[];S.loop=null;S.active='p1';S.phase='${a||'main1'}';pick=null;P_('p1').life=20;P_('p2').life=20;0`);
  const drain=(ans)=>{for(let i=0;i<10&&(h.js(`!!pick`)||h.js(`S.stack.length`));i++){if(h.js(`!!pick`)){const q=h.js(`pick.qs?pick.qs[pick.i].key:'?'`);h.js(`(()=>{const q=pick.qs[pick.i];if(q.opts)answer([q.opts[0][0]]);else answer('${ans}');})()`);}else h.js(`resolveTop();0`);}};
  const upkeep=async(ans)=>{h.js(`emit({type:'step',step:'upkeep',player:'p1'});pushPending();0`);drain(ans);};
  const st=(uid)=>h.js(`(()=>{const p=S.perms.find(x=>x.uid==='${uid}');return p?'présent, âge '+(p.counters.age||0):'sacrifié'})()+' | PV '+P_('p1').life+'/'+P_('p2').life`);
  reset();
  const gc=await h.add('Glacial Chasm','battlefield','p1');
  h.js(`S.stack=[];S.pending=[];pick=null;0`);
  await upkeep('paid');h.log('Glacial Chasm, 1er entretien, payé :',await st(gc));
  await upkeep('paid');h.log('2e entretien, payé :',await st(gc));
  await upkeep('notpaid');h.log('3e entretien, refusé :',await st(gc));
  reset();
  const pv=await h.add('Psychic Vortex','battlefield','p1');h.js(`S.stack=[];S.pending=[];pick=null;0`);
  const hand0=h.js(`Z('p1','hand').length`);await upkeep('paid');h.log('Psychic Vortex, 1er entretien :',await st(pv),'| cartes piochées',h.js(`Z('p1','hand').length`)-hand0);
  reset();
  const bk=await h.add('Braid of Fire','battlefield','p1');h.js(`S.stack=[];S.pending=[];pick=null;0`);
  await upkeep('paid');await upkeep('paid');h.log('Braid of Fire, 2 entretiens, réserve :',h.js(`JSON.stringify(poolOf('p1'))`));
  // marche sur les terrains non de base
  reset('attack');
  const ds=await h.add('Dryad Sophisticate','battlefield','p1');
  const bl=await h.add('Grizzly Bears','battlefield','p2');
  const iss=()=>h.js(`(()=>{ensureCombat();S.combat.attackers={};S.combat.attackers['${ds}']='p2';blkSel={['${bl}']:'${ds}'};blkSel2={};const X=compute(S).X;R.X=X;return blockIssues(X).map(x=>x.replace(/ \\(.*$/,'')).join(' | ')||'aucun'})()`);
  h.log('marche sur non-base, défenseur sans terrain :',await iss());
  await h.add('Forest','battlefield','p2');h.log('avec une Forêt (de base) :',await iss());
  const ng=await h.add('Maze of Ith','battlefield','p2');h.log('avec Maze of Ith (non de base) :',await iss());
  // défense talismanique contre les cartes monocolores
  reset();
  const gf=await h.add('General Ferrous Rokiric','battlefield','p2');
  const tg=(src)=>h.js(`(()=>{const X=compute(S).X;const r=legalTarget(X.objs['${gf}'],{},X.objs['${src}'],X);return r.ok?'ciblable':'refusé'})()`);
  const mono=await h.add('Grizzly Bears','battlefield','p1');const multi=await h.add('Selesnya Guildmage','battlefield','p1');const col=await h.add('Ornithopter','battlefield','p1');
  h.log('Rokiric (défense contre les monocolores) ciblé par monocolore :',await tg(mono),'| multicolore :',await tg(multi),'| incolore :',await tg(col));
  // partenaire avec
  reset();
  await h.add('Jacob Frye','library','p1');
  h.js(`S.stack=[];S.pending=[];0`);
  const ev=await h.add('Evie Frye','battlefield','p1');
  h.js(`emit({type:'etb',uid:'${ev}'});pushPending();0`);
  h.js(`S.stack.slice(-1)[0].units[0].targets=['P:p1'];resolveTop();if(pick){const q=pick.qs[pick.i];const A={};A[q.key]=[q.opts[0][0]];pick=null;resolveTop(A);}0`);
  h.log('Evie arrive, Jacob cherché : main',h.js(`Z('p1','hand').map(e=>e.card.name).join(',')`),'| Jacob encore en bibliothèque',h.js(`Z('p1','library').some(e=>e.card.name==='Jacob Frye')`));
  // doit être bloquée par un Eldrazi si possible
  reset('attack');
  const at=await h.add('Grizzly Bears','battlefield','p1');
  h.js(`const p=S.perms.find(x=>x.uid==='${at}');p.card=clone(p.card);p.card.abilities.push({kind:'keyword',name:'MustBeBlockedBy Creature.Eldrazi'});0`);
  const b1=await h.add('Hill Giant','battlefield','p2');
  const iss2=(sel)=>h.js(`(()=>{ensureCombat();S.combat.attackers={};S.combat.attackers['${at}']='p2';blkSel=${JSON.stringify(sel)};blkSel2={};const X=compute(S).X;R.X=X;return blockIssues(X).map(x=>x.replace(/ \\(.*$/,'')).join(' | ')||'aucun'})()`);
  h.log('sans Eldrazi possible, aucun blocage :',await iss2({}));
  const el=await h.add('Eldrazi Mimic','battlefield','p2');
  h.log('un Eldrazi peut bloquer, aucun blocage :',await iss2({}));
  h.log('bloquée par le Géant seulement :',await iss2({[b1]:at}));
  h.log('bloquée par l\'Eldrazi :',await iss2({[el]:at}));
  // flashback : sacrifier une Montagne (Lava Dart)
  reset();
  await h.add('Lava Dart','graveyard','p1');await h.add('Mountain','battlefield','p1');
  const fb=h.js(`(()=>{const e=Z('p1','graveyard').find(x=>x.card.name==='Lava Dart');pick={mode:'check',kind:'cast',card:e.card,player:'p1',fromZone:'graveyard',from:e.id};S.phase='main1';S.active='p1';return costOf(pick)+' | extras '+JSON.stringify(xCosts(pick).map(x=>x.kind+':'+x.n+':'+JSON.stringify(x.filter)))})()`);
  h.log('Lava Dart depuis le cimetière, coût :',fb);
  // renfort X
  reset();
  const hy=await h.add("Wren's Run Hydra",'hand','p1');const cr=await h.add('Grizzly Bears','battlefield','p1');
  h.log('Renfort X sur Wren\'s Run Hydra :',h.js(`JSON.stringify((dbCard?0:0,Z('p1','hand').find(x=>x.card.name==="Wren's Run Hydra").card.zoneActs.map(z=>z.zone+' '+z.mana+' '+JSON.stringify(z.actions[0].n))))`));
  // mobilisation X
  reset('attack');
  const av=await h.add('Avenger of the Fallen','battlefield','p1');
  await h.add('Grizzly Bears','graveyard','p1');await h.add('Hill Giant','graveyard','p1');await h.add('Lightning Bolt','graveyard','p1');
  h.js(`S.stack=[];S.pending=[];ensureCombat();S.combat.attackers['${av}']='p2';emit({type:'attacks',uid:'${av}',defender:'p2'});pushPending();0`);
  for(let i=0;i<4&&h.js(`S.stack.length`);i++){h.js(`resolveTop();if(pick&&pick.mode==='choice'){const A={};for(const q of pick.qs)A[q.key]=q.opts?[q.opts[0][0]]:(q.a?q.a[0][0]:'x');pick=null;resolveTop(A);}0`);}
  h.log('Mobilisation X avec 2 créatures au cimetière : Guerriers',h.js(`S.perms.filter(p=>p.card.name==='Warrior').length`));
  // autres coûts d'entretien cumulatif
  reset();
  const pk=await h.add('Polar Kraken','battlefield','p1');await h.add('Forest','battlefield','p1');await h.add('Island','battlefield','p1');h.js(`S.stack=[];S.pending=[];pick=null;0`);
  const lands0=h.js(`S.perms.filter(p=>(p.card.types||[]).includes('Land')).length`);
  await upkeep('paid');h.log('Polar Kraken, 1er entretien (sacrifie un terrain) :',await st(pk),'| terrains',lands0,'->',h.js(`S.perms.filter(p=>(p.card.types||[]).includes('Land')).length`));
  reset();
  const ws=await h.add('Wall of Shards','battlefield','p1');h.js(`S.stack=[];S.pending=[];pick=null;0`);
  await upkeep('paid');h.log('Wall of Shards, 1er entretien :',await st(ws));
  reset();
  const vs=await h.add('Vexing Sphinx','battlefield','p1');await h.add('Grizzly Bears','hand','p1');h.js(`S.stack=[];S.pending=[];pick=null;0`);
  const hd=h.js(`Z('p1','hand').length`);await upkeep('paid');h.log('Vexing Sphinx, 1er entretien (défausse) :',await st(vs),'| main',hd,'->',h.js(`Z('p1','hand').length`));
  // {S} : mana de source de neige (Glacial Plating)
  reset();
  h.log('{S}{S} sans source de neige :',h.js(`payCostNow('p1','{S}{S}',compute(S).X,0,[],null).ok`));
  await h.add('Snow-Covered Mountain','battlefield','p1');await h.add('Snow-Covered Island','battlefield','p1');
  h.log('{S}{S} avec deux terrains de neige :',h.js(`payCostNow('p1','{S}{S}',compute(S).X,0,[],null).ok`));
};
