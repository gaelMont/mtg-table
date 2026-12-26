// Underrealm Lich : la pioche est remplacée, une des trois cartes du dessus en main, le reste au cimetière (614.1a)
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];for(const z of ['library','hand','graveyard'])Z('p1',z).length=0;0`);
  await h.add('Underrealm Lich','battlefield','p1');
  for(const n of ['Forest','Grizzly Bears','Lightning Bolt','Swamp'])await h.add(n,'library','p1');
  const z=q=>h.js(`Z('p1','${q}').map(e=>e.card.name).join(',')`);
  h.js(`S._lookAns=[Z('p1','library')[1].id];drawP('p1',1);S._lookAns=null;0`);
  h.log('main',z('hand'),'| cimetière',z('graveyard'),'| biblio',z('library'));
  h.js(`drawP('p1',1);0`);h.log('une seule carte : main',z('hand'),'| biblio',z('library')||'vide');
  h.js(`drawP('p1',1);0`);h.log('vide : perdra',h.js(`!!P_('p1').drewEmpty`));
  for(const n of ['Forest','Swamp','Island'])await h.add(n,'library','p1');h.js(`Z('p1','hand').length=0;S.active='p1';S.turn=3;S.phase='draw';enterStep0('draw');0`);h.log('étape de pioche : choix proposé',h.js(`pick&&pick.qs[0].a.length`));h.js(`answer(pick.qs[0].a[2][0]);0`);h.log('main',z('hand'));
};
