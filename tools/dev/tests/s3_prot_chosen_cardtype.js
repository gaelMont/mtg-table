// Serra's Emissary : type de carte choisi en arrivant (614.12) ; le joueur et ses créatures ont la protection contre ce type (702.16).
module.exports=async(W,h)=>{
  h.js(`S.stack=[];S.pending=[];pick=null;S.active='p1';S.phase='main1';0`);
  const bear=await h.add('Grizzly Bears','battlefield','p1');
  const opp=await h.add('Grizzly Bears','battlefield','p2');
  const em=await h.jsa(`const c=clone(await dbCard("Serra's Emissary"));const p=addPerm(c,'p1');enterWithChoices(p,compute(S).X);return p.uid`);
  h.log('types proposés',await h.js(`pick.qs[0].a.map(x=>x[0]).join(',')`));
  h.js(`answer('Creature');0`);
  const q=(uid,types)=>h.js(`(()=>{const X=compute(S).X;R.X=X;const o=X.objs[${JSON.stringify(uid)}];return protQualities(o).some(q=>protects(q,{colors:[],types:${JSON.stringify(types)},name:'x'}))})()`);
  const pl=(types)=>h.js(`(()=>{const X=compute(S).X;R.X=X;return playerProt('p1').some(q=>protects(q,{colors:[],types:${JSON.stringify(types)},name:'x'}))})()`);
  h.log('type retenu',await h.js(`S.perms.find(p=>p.uid===${JSON.stringify(em)}).params.chosenCardType`));
  h.log('créature de p1 contre créature',await q(bear,['Creature']));
  h.log('créature de p1 contre éphémère',await q(bear,['Instant']));
  h.log('Emissary contre créature',await q(em,['Creature']));
  h.log('créature de p2 contre créature',await q(opp,['Creature']));
  h.log('joueur p1 contre créature',await pl(['Creature']));
  h.log('joueur p1 contre éphémère',await pl(['Instant']));
  h.js(`S.perms.find(p=>p.uid===${JSON.stringify(em)}).params.chosenCardType='Instant';0`);
  h.log('après choix Instant : créature contre créature',await q(bear,['Creature']));
  h.log('après choix Instant : créature contre éphémère',await q(bear,['Instant']));
  h.log('après choix Instant : joueur contre éphémère',await pl(['Instant']));
};
