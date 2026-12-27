// Sorcerous Spyglass : regard de main puis n'importe quel nom (614.12, 201.4).
module.exports=async(W,h)=>{
  await h.add('Lightning Bolt','hand','p2');
  const u=await h.add('Sorcerous Spyglass','battlefield','p1');
  h.js(`enterWithChoices(S.perms.find(p=>p.uid==='${u}'),compute(S).X);render();0`);
  h.js(`answer('p2');0`);h.log(h.js(`pick.qs[0].q`).includes('Lightning Bolt')?'main vue':'main non vue');
  h.js(`answer('Prodigal Sorcerer');0`);h.log('nom',h.js(`S.perms.find(p=>p.uid==='${u}').params.chosenName`));
};
