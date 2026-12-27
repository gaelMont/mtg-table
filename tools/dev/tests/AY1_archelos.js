// Archelos : engagé, les autres arrivent engagés ; dégagé, ils arrivent dégagés (614.1c, 616.1).
module.exports=async(W,h)=>{
  const t=n=>h.js(`S.perms.find(p=>p.card.name===${JSON.stringify(n)})?.tapped`);
  const a=await h.add('Archelos, Lagoon Mystic','battlefield','p1');
  await h.add('Grizzly Bears','battlefield','p2');h.log('dégagé / ours',!!t('Grizzly Bears'));
  h.js(`addPerm(clone(await0),'p2',{tapped:true})`.replace('clone(await0)',`clone(S.perms.find(p=>p.card.name==='Grizzly Bears').card)`));
  h.log('mis engagé, arrive',h.js(`!!S.perms.at(-1).tapped`));
  await h.add('Azorius Guildgate','battlefield','p2');h.log('guildgate (choix 616.1 à faire)',h.js(`!!S.perms.at(-1)._forceUntap`),!!t('Azorius Guildgate'));
  h.js(`S.perms.find(p=>p.uid===${JSON.stringify(a)}).tapped=true`);
  await h.add('Llanowar Elves','battlefield','p2');await h.jsa(`const c=await dbCard('Llanowar Elves');const p=addPerm(clone(c),'p1');etbTappedRep(p,compute(S).X);return 1`);
  h.log('engagé / elfe',h.js(`!!S.perms.at(-1).tapped`));
};
