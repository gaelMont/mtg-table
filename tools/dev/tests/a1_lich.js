// Lich : arrive en perdant tous ses PV sans perdre la partie (704.5a), gain de vie remplacé par une pioche, dégâts = sacrifices, mort de Lich = défaite.
module.exports=async(W,h)=>{
  const life=p=>h.js(`P_('${p}').life`),lost=p=>h.js(`!!P_('${p}').lost`);
  const perms=p=>h.js(`S.perms.filter(q=>q.controller==='${p}').map(q=>q.card.name+(q.card.token?'(jeton)':'')).sort().join(',')`);
  const sba=()=>h.js(`render();applySBA?applySBA():checkLosses(compute(S).X);0`);
  const dmg=(src,n)=>{h.js(`{const X=compute(S).X;dmgBatch={};dealDmg(srcOfObj(X.objs['${src}']),'P:p1',${n},false,X);flushBatch(X);}0`);};
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='main1';P_('p1').life=20;P_('p2').life=20;0`);
  for(const n of ['Grizzly Bears','Forest','Forest'])await h.add(n,'battlefield','p1');
  await h.add('Plains','library','p1');await h.add('Plains','library','p1');await h.add('Plains','library','p1');await h.add('Plains','library','p1');
  const src=await h.add('Hill Giant','battlefield','p2');
  h.log('avant : PV',life('p1'));
  await h.jsa(`const c=clone(await dbCard('Lich'));cardToBattlefield({card:c,owner:'p1'},'p1');render();return 1`);
  sba();
  h.log('Lich arrive : PV',life('p1'),'perdu',lost('p1'));
  const hand0=h.js(`Z('p1','hand').length`);
  h.js(`gainP('p1',3);0`);
  h.log('gain de 3 PV : PV',life('p1'),'cartes piochées',h.js(`Z('p1','hand').length`)-hand0);
  h.js(`S.perms.push&&0`);
  // un jeton compte pas comme permanent non-jeton
  await h.jsa(`const c=clone(await dbCard('Grizzly Bears'));addPerm(Object.assign(c,{token:true}),'p1');render();return 1`);
  h.log('permanents',await perms('p1'));
  dmg(src,2);h.js(`pushPending();0`);h.log('2 dégâts : pile',h.js(`S.stack.length`),'PV',life('p1'));
  h.js(`resolveTop();0`);
  while(h.js(`!!pick`)){const q=h.js(`pick.qs[pick.i]`);h.js(`answer(${JSON.stringify(q.opts?q.opts.slice(0,q.pickN||1).map(o=>o[0]):'yes')})`);}
  h.log(' après : ',await perms('p1'),'perdu',lost('p1'));
  const nb=h.js(`S.perms.filter(q=>q.controller==='p1'&&!q.card.token).length`);
  h.log('non-jetons restants',nb);
  dmg(src,nb+1);h.js(`pushPending();resolveTop();0`);sba();
  h.log('dégâts > permanents non-jetons : perdu',lost('p1'));
  // 0 PV sans Lich : défaite ; poison avec Lich : défaite ; Lich au cimetière : défaite
  h.js(`S.perms=[];S.stack=[];S.pending=[];for(const q of S.players)q.lost=false;P_('p1').life=0;P_('p2').life=20;0`);
  sba();h.log('0 PV sans Lich : perdu',lost('p1'));
  h.js(`P_('p1').lost=false;P_('p1').life=0;0`);
  const l=await h.add('Lich','battlefield','p1');sba();h.log('0 PV avec Lich : perdu',lost('p1'));
  h.js(`P_('p1').poison=10;0`);sba();h.log('10 poisons avec Lich : perdu',lost('p1'));
  h.js(`P_('p1').lost=false;P_('p1').poison=0;0`);
  h.js(`removePerm('${l}','gy',compute(S).X);pushPending();0`);h.log('Lich détruit : pile',h.js(`S.stack.length`));
  h.js(`resolveTop();0`);h.log(' perdu',lost('p1'));
  // autre carte avec le même texte : Lich's Tomb (0 PV ne fait pas perdre, mais le poison oui)
  h.js(`S.perms=[];S.stack=[];S.pending=[];for(const q of S.players)q.lost=false;P_('p1').life=0;P_('p1').poison=0;0`);
  await h.add("Lich's Tomb",'battlefield','p1');sba();h.log("Lich's Tomb, 0 PV : perdu",lost('p1'));
  h.js(`P_('p1').poison=10;0`);sba();h.log("Lich's Tomb, 10 poisons : perdu",lost('p1'));
};
