// u3 : formes Forge de mots-clés : Poisonous (702.70a), Soulshift X accordé (702.46a), Landwalk (702.14c), Hexproof from X (702.11d)
module.exports=async(W,h)=>{
  // Hexproof Blue / Planeswalker / CardColors
  const wv=await h.add('Sporeweb Weaver','battlefield','p1');
  const lt=(u,col,types)=>h.js(`(()=>{const X=compute(S).X;R.X=X;const r=legalTarget(X.objs['${u}'],{},{controller:'p2',colors:${JSON.stringify(col)},types:${JSON.stringify(types)},name:'Source'},X);return r.ok?'ciblable':'non ciblable'})()`);
  h.log('Sporeweb Weaver, source bleue',await lt(wv,['U'],['Instant']));
  h.log('Sporeweb Weaver, source rouge',await lt(wv,['R'],['Instant']));
  const ev=await h.add('Eradicator Valkyrie','battlefield','p1');
  h.log('Eradicator Valkyrie, source planeswalker',await lt(ev,['R'],['Planeswalker']));
  h.log('Eradicator Valkyrie, source créature',await lt(ev,['R'],['Creature']));
  // Landwalk Swamp.Snow
  const lg=await h.add('Legions of Lim-Dûl','battlefield','p1');
  const bl=await h.add('Grizzly Bears','battlefield','p2');
  const cb=()=>h.js(`(()=>{const X=compute(S).X;const bp=S.perms.find(p=>p.uid==='${bl}');return canBlock(bp,X.objs['${bl}'],X.objs['${lg}'],X).filter(x=>/marche|walk|bloquée/.test(x)).length})()`);
  h.log('sans marais',await cb());
  await h.add('Swamp','battlefield','p2');
  h.log('marais non neigeux',await cb());
  await h.add('Snow-Covered Swamp','battlefield','p2');
  h.log('marais neigeux',await cb());
  // Poisonous N accordé
  const pb=await h.add('Grizzly Bears','battlefield','p1');
  h.js(`const p=S.perms.find(x=>x.uid==='${pb}');p.card=clone(p.card);p.card.abilities=(p.card.abilities||[]).concat([{kind:'keyword',name:'Poisonous {2}'}]);P_('p2').poison=0;0`);
  await h.jsa(`const X=compute(S).X;dealDmg(srcOfObj(X.objs['${pb}']),'P:p2',2,true,X);pushPending();let g=0;while(S.stack.length&&g++<5)resolveTop();return 1`);
  h.log('venimeux 2 : poison de p2',await h.js(`P_('p2').poison||0`));
  await h.jsa(`const X=compute(S).X;dealDmg(srcOfObj(X.objs['${pb}']),'P:p2',2,false,X);pushPending();let g=0;while(S.stack.length&&g++<5)resolveTop();return 1`);
  h.log('hors combat : poison de p2',await h.js(`P_('p2').poison||0`));
  // Soulshift X accordé (Kodama) : X = Esprits contrôlés
  const kd=await h.add('Kodama of the Center Tree','battlefield','p1');
  const s1=await h.add('Gibbering Kami','graveyard','p1');
  h.js(`S.pending=[];0`);
  h.log('Kodama : déclencheurs de mort',await h.js(`(()=>{const X=compute(S).X;const o=X.objs['${kd}'];return kwTrigs(o,{type:'dies',uid:'${kd}'},X).map(t=>t.text.slice(0,22)).join('|')})()`));
  // Entretien cumulatif avec sacrifice : coût mis à l'échelle des marqueurs d'âge (702.24a)
  const sg=await h.add('Phyrexian Soulgorger','battlefield','p1');
  h.log('Soulgorger : déclencheur d\'entretien',await h.js(`(()=>{const X=compute(S).X;const o=X.objs['${sg}'];const t=kwTrigs(o,{type:'step',step:'upkeep',player:'p1'},X)[0];return t?t.do[1].cost+' '+JSON.stringify(t.do[1].xv):'aucun'})()`));
};
