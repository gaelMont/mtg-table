// Solemnity : ni joueurs ni artefacts/créatures/enchantements/terrains ne reçoivent de marqueurs (122.1) ; les planeswalkers oui
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='main1';0`);
  await h.add('Solemnity','battlefield','p2');
  const b=await h.add('Grizzly Bears','battlefield','p1'),j=await h.add('Jace Beleren','battlefield','p1');
  h.js(`const P=u=>S.perms.find(p=>p.uid===u);poserMarqueurs(P('${b}'),'+1/+1',2,'p1');poserMarqueurs(P('${j}'),'loyalty',1,'p1');poserMarqueurs(P_('p1'),'poison',3,'p2');poserMarqueurs(P_('p2'),'energy',2,'p2');render();0`);
  h.log('ours',h.js(`S.perms.find(p=>p.uid==='${b}').counters['+1/+1']||0`),'jace',h.js(`S.perms.find(p=>p.uid==='${j}').counters.loyalty`),'poison',h.js(`P_('p1').poison||0`),'énergie',h.js(`P_('p2').energy||0`));
  const sg=await h.add('History of Benalia','battlefield','p1');h.js(`sagaCheck();render();0`);
  h.log('saga savoir',h.js(`S.perms.find(p=>p.uid==='${sg}').counters.lore||0`),'chapitres',h.js(`S.pending.filter(t=>t.srcUid==='${sg}').length`));
  const c=await h.jsa(`const c=await dbCard('Clockwork Beetle');const p=addPerm(clone(c),'p1');render();return JSON.stringify(p.counters);`);
  h.log('arrivée',c);
};
