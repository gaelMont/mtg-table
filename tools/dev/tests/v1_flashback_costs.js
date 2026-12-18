// Flashback à coût non mana ou mixte (702.34a, 118.3) : PayLife, Sac, tapXType, Discard, ExileFromGrave, Behold.
module.exports=async(W,h)=>{
  const reset=()=>h.js(`S.perms=[];S.stack=[];S.pending=[];pick=null;S.active='p1';S.phase='main1';for(const p of S.players)for(const z of ['hand','graveyard','exile'])p[z]=[];S.players.find(p=>p.id==='p1').life=20;0`);
  const open=(id)=>h.js(`openCheck(locate('${id}').e.card,'p1','cast',null,null,'${id}');0`);
  const cost=()=>h.js(`costOf(pick)+' | '+xCosts(pick).map(x=>x.kind+':'+x.n).join(',')`);
  const fin=async()=>{h.js(`doStack();0`);for(let i=0;i<6;i++){h.js(`pushPending();0`);if(h.js(`S.stack.length`))h.js(`resolveTop();if(pick&&pick.mode==='choice'){const A={};for(const q of pick.qs)A[q.key]=q.opts?[q.opts[0][0]]:(q.a?q.a[0][0]:'x');pick=null;resolveTop(A);}0`);}};
  const zone=(n,z)=>h.js(`Z('p1','${z}').filter(e=>e.card.name==='${n}').length`);
  const life=()=>h.js(`P_('p1').life`);
  // Deep Analysis : {1}{U} + 3 PV, puis exil
  reset();
  const da=await h.add('Deep Analysis','graveyard','p1');await h.add('Island','battlefield','p1');await h.add('Island','battlefield','p1');
  for(let i=0;i<4;i++)await h.add('Forest','library','p1');
  open(da);h.log('Deep Analysis, coût :',cost());
  const hand0=h.js(`Z('p1','hand').length`);
  h.js(`pick.sel={0:['P:p1']};0`);await fin();
  h.log('Deep Analysis : PV',life(),'| cimetière',zone('Deep Analysis','graveyard'),'| exil',zone('Deep Analysis','exile'),'| cartes piochées',h.js(`Z('p1','hand').length`)-hand0);
  // PV insuffisants
  reset();
  const da2=await h.add('Deep Analysis','graveyard','p1');await h.add('Island','battlefield','p1');await h.add('Island','battlefield','p1');
  h.js(`P_('p1').life=2;0`);open(da2);h.log('Deep Analysis avec 2 PV, valide :',h.js(`pick.valid?'oui':'non'`));
  // Cabal Therapy : sacrifier une créature, aucun mana
  reset();
  const ct=await h.add('Cabal Therapy','graveyard','p1');const bear=await h.add('Grizzly Bears','battlefield','p1');
  open(ct);h.log('Cabal Therapy, coût :',cost());
  h.js(`pick.xs={0:['${bear}']};pick.sel={0:['P:p2']};0`);await fin();
  h.log('Cabal Therapy : Grizzly au cimetière',zone('Grizzly Bears','graveyard'),'| Therapy exilée',zone('Cabal Therapy','exile'));
  reset();
  const ct2=await h.add('Cabal Therapy','graveyard','p1');open(ct2);h.log('Cabal Therapy sans créature, valide :',h.js(`pick.valid?'oui':'non'`));
  // Battle Screech : engager trois créatures blanches
  reset();
  const bs=await h.add('Battle Screech','graveyard','p1');
  const w=[];for(let i=0;i<3;i++)w.push(await h.add('Savannah Lions','battlefield','p1'));const g=await h.add('Grizzly Bears','battlefield','p1');
  open(bs);h.log('Battle Screech, coût :',cost());
  h.js(`pick.xs={0:['${w[0]}','${w[1]}','${g}']};render();0`);h.log('avec une créature non blanche, valide :',h.js(`pick.valid?'oui':'non'`));
  h.js(`pick.xs={0:['${w[0]}','${w[1]}','${w[2]}']};render();0`);h.log('avec trois blanches, valide :',h.js(`pick.valid?'oui':'non'`));
  await fin();
  h.log('Battle Screech : Oiseaux',h.js(`S.perms.filter(p=>p.card.name==='Bird').length`),'| blanches engagées',h.js(`S.perms.filter(p=>p.card.name==='Savannah Lions'&&p.tapped).length`),'| exil',zone('Battle Screech','exile'));
  // Lava Dart : sacrifier une Montagne
  reset();
  const ld=await h.add('Lava Dart','graveyard','p1');const mt=await h.add('Mountain','battlefield','p1');
  open(ld);h.log('Lava Dart, coût :',cost());
  // Conflagrate : {R}{R}, défausser X cartes (X = 2), 2 dégâts répartis
  reset();
  const cf=await h.add('Conflagrate','graveyard','p1');await h.add('Mountain','battlefield','p1');await h.add('Mountain','battlefield','p1');
  const d1=await h.add('Island','hand','p1');const d2=await h.add('Forest','hand','p1');await h.add('Plains','hand','p1');
  open(cf);h.log('Conflagrate, coût :',cost());
  h.js(`pick.x=2;pick.xs={0:['${d1}','${d2}']};render();0`);h.log('Conflagrate X=2, défausser 1 carte seulement, valide :',(h.js(`pick.xs={0:['${d1}']};render();pick.valid?'oui':'non'`)));
  h.js(`pick.xs={0:['${d1}','${d2}']};render();0`);h.log('Conflagrate X=2, défausser 2 cartes, valide :',h.js(`pick.valid?'oui':'non'`));
  // Firecat Blitz : {R}{R}, sacrifier X Montagnes (X = 2)
  reset();
  const fb=await h.add('Firecat Blitz','graveyard','p1');const ms=[];for(let i=0;i<4;i++)ms.push(await h.add('Mountain','battlefield','p1'));
  open(fb);h.log('Firecat Blitz, coût :',cost());
  h.js(`pick.x=2;pick.xs={0:['${ms[0]}','${ms[1]}']};render();0`);h.log('Firecat Blitz X=2, valide :',h.js(`pick.valid?'oui':'non'`));
  await fin();
  h.log('Firecat Blitz : Montagnes',h.js(`S.perms.filter(p=>p.card.name==='Mountain').length`),'| Chats',h.js(`S.perms.filter(p=>/Cat/.test(p.card.name)).length`),'| exil',zone('Firecat Blitz','exile'));
  // Flash of Insight : {1}{U}, exiler X cartes bleues (autres) du cimetière
  reset();
  const fi=await h.add('Flash of Insight','graveyard','p1');await h.add('Island','battlefield','p1');await h.add('Island','battlefield','p1');
  const bl=await h.add('Counterspell','graveyard','p1');const rd=await h.add('Lightning Bolt','graveyard','p1');
  open(fi);h.log('Flash of Insight, coût :',cost());
  h.js(`pick.x=1;pick.xs={0:['${rd}']};render();0`);h.log('Flash of Insight avec une carte rouge, valide :',h.js(`pick.valid?'oui':'non'`));
  h.js(`pick.xs={0:['${bl}']};render();0`);h.log('Flash of Insight avec une carte bleue, valide :',h.js(`pick.valid?'oui':'non'`));
  // Twinned Vision : {1}{U/R}{U/R}, défausser une carte
  reset();
  const tv=await h.add('Twinned Vision','graveyard','p1');for(let i=0;i<3;i++)await h.add('Mountain','battlefield','p1');const th=await h.add('Island','hand','p1');
  open(tv);h.log('Twinned Vision, coût :',cost());
  h.js(`pick.xs={0:['${th}']};render();0`);h.log('Twinned Vision, défausse une carte, valide :',h.js(`pick.valid?'oui':'non'`));
  await fin();h.log('Twinned Vision : exil',zone('Twinned Vision','exile'),'| Island défaussée',zone('Island','graveyard'));
  // Kindle the Inner Flame : contempler trois Élémentaux
  reset();
  const kd=await h.add('Kindle the Inner Flame','graveyard','p1');await h.add('Mountain','battlefield','p1');await h.add('Mountain','battlefield','p1');
  open(kd);h.log('Kindle, coût :',cost(),'| 3 Élémentaux requis, valide sans :',h.js(`pick.valid?'oui':'non'`));
  // Group Project : engager trois créatures dégagées
  reset();
  const gp=await h.add('Group Project','graveyard','p1');const cs=[];for(let i=0;i<3;i++)cs.push(await h.add('Grizzly Bears','battlefield','p1'));
  open(gp);h.log('Group Project, coût :',cost());
  h.js(`pick.xs={0:${JSON.stringify(cs)}};render();0`);await fin();
  h.log('Group Project : Esprits',h.js(`S.perms.filter(p=>p.card.name==='Spirit').length`),'| engagées',h.js(`S.perms.filter(p=>p.card.name==='Grizzly Bears'&&p.tapped).length`),'| exil',zone('Group Project','exile'));
  // Kindle : contempler trois Élémentaux (ils restent), copie hâtive sacrifiée à la fin du tour
  reset();
  const k2=await h.add('Kindle the Inner Flame','graveyard','p1');await h.add('Mountain','battlefield','p1');await h.add('Mountain','battlefield','p1');
  const el=[];for(const n of ['Air Elemental','Fire Elemental','Earth Elemental'])el.push(await h.add(n,'battlefield','p1'));
  open(k2);h.js(`pick.sel={0:['${el[0]}']};pick.xs={0:${JSON.stringify(el)}};render();0`);h.log('Kindle avec trois Élémentaux, valide :',h.js(`pick.valid?'oui':'non'`));
  await fin();
  h.log('Kindle : Air Elemental x',h.js(`S.perms.filter(p=>p.card.name==='Air Elemental').length`),'| exil',zone('Kindle the Inner Flame','exile'),'| différé',h.js(`S.delayed.length`));
};
