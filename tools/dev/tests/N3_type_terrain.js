// Traveler's Cloak : type de terrain choisi à l'arrivée, marche correspondante (614.12, 702.14)
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];0`);
  const atk=await h.add('Grizzly Bears','battlefield','p1');
  const blk=await h.add('Grizzly Bears','battlefield','p2');
  await h.add('Desert','battlefield','p2');
  await h.jsa(`const c=clone(await dbCard("Traveler's Cloak"));const p=addPerm(c,'p1');p.attachedTo='${atk}';enterWithChoices(p,compute(S).X);return 1`);
  const bloc=()=>h.js(`(()=>{render();const X=compute(S).X;const bp=S.perms.find(p=>p.uid==='${blk}');return JSON.stringify(canBlock(bp,X.objs['${blk}'],X.objs['${atk}'],X))})()`);
  h.log('question',h.js(`pick.qs[0].q`),h.js(`pick.qs[0].a.length`),'types');
  h.js(`answer('Desert');0`);
  h.log('choix Désert',bloc());
  h.js(`S.perms.find(p=>p.card.name==="Traveler's Cloak").params.chosenType='Gate';0`);
  h.log('choix Portail',bloc());
};
