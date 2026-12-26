// Jodah : exile jusqu'à une carte légendaire non-terrain de VM inférieure au sort lancé ; lancement gratuit ; le reste au-dessous
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.active='p1';S.phase='main1';Z('p1','library').length=0;Z('p1','exile').length=0;0`);
  const j=await h.add('Jodah, the Unifier','battlefield','p1');
  for(const n of ['Grizzly Bears','Karazikar, the Eye Tyrant','Jandor\'s Ring','Isamaru, Hound of Konda','Forest'])await h.add(n,'library','p1');
  const names=z=>h.js(`Z('p1','${z}').map(e=>e.card.name).join(' | ')`);
  h.log('bibliothèque :',names('library'));
  const run=(mv)=>{h.js(`const p=S.perms.find(x=>x.uid==='${j}');const ab=p.card.abilities.find(a=>a.kind==='triggered');S.pending.push({uid:'t'+(S.nextId++),srcUid:p.uid,srcName:p.card.name,controller:'p1',ab:clone(ab),ev:{type:'cast',player:'p1',spellMv:${mv}},src:srcOfObj(compute(S).X.objs[p.uid]),sel:[],remembered:[]});pushPending();resolveTop();0`);};
  run(3);
  h.log('sort de VM 3, exil :',names('exile'),';',h.js(`Z('p1','exile').map(e=>e.freeCast?e.freeSrc:'-').join(',')`));
  h.log('bibliothèque :',h.js(`Z('p1','library').length`),'cartes');
  h.js(`Z('p1','library').length=0;Z('p1','exile').length=0;0`);
  for(const n of ['Isamaru, Hound of Konda','Karazikar, the Eye Tyrant'])await h.add(n,'library','p1');
  run(5);h.log('sort de VM 5, Karazikar (VM 5) passée : exil',names('exile'),'; bibliothèque',names('library'));
};
