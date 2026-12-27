// Chains of Mephistopheles : pioches remplacées (défausse puis pioche, sinon meule), première pioche d'étape exemptée, deux exemplaires.
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.emblems=[];S.active='p1';S.phase='main1';for(const z of ['hand','library','graveyard'])Z('p1',z).length=0;0`);
  await h.add('Chains of Mephistopheles','battlefield','p2');
  for(const n of ['Forest','Island','Mountain','Swamp','Plains','Forest','Island','Mountain'])await h.add(n,'library','p1');
  const st=()=>h.js(`'main '+Z('p1','hand').map(e=>e.card.name).join(',')+' | cim '+Z('p1','graveyard').map(e=>e.card.name).join(',')+' | bib '+Z('p1','library').length`);
  h.js(`render();drawP('p1',1);0`);h.log('main vide : meule',st());
  await h.add('Grizzly Bears','hand','p1');
  h.js(`drawP('p1',1);0`);h.log('une carte : défausse puis pioche',st());
  await h.add('Shock','hand','p1');
  h.js(`topRun(()=>{drawP('p1',1)});0`);h.log('choix :',h.js(`pick?pick.qs[0].q:'aucun'`));
  const id=h.js(`Z('p1','hand').find(e=>e.card.name==='Shock').id`);h.js(`answer('${id}')`);h.log(st());
  h.js(`S.phase='draw';S.ts.dsGot={};render();topRun(()=>{drawP('p1',1)});0`);h.log('1re pioche de l\'étape : normale',st());
  await h.add('Chains of Mephistopheles','battlefield','p1');
  h.js(`S.phase='main1';Z('p1','hand').splice(1);render();drawP('p1',1);0`);h.log('deux exemplaires, 1 carte',st());
  h.js(`Z('p1','hand').length=0;drawP('p1',1);0`);h.log('deux exemplaires, main vide : une seule meule',st());
};
