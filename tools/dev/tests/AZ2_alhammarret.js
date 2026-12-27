// Alhammarret : les adversaires révèlent leur main, nom non-terrain choisi ; ils ne peuvent pas lancer ce nom (614.12).
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='main1';for(const p of ['p1','p2'])Z(p,'hand').length=0;0`);
  await h.add('Island','hand','p2');await h.add('Grizzly Bears','hand','p2');await h.add('Shock','hand','p2');
  const u=await h.add('Alhammarret, High Arbiter','battlefield','p1');
  h.js(`enterWithChoices(S.perms.find(p=>p.uid==='${u}'),compute(S).X);0`);
  h.log('choix',h.js(`pick?pick.qs[0].a.map(x=>x[0]).join(','):'aucun'`));
  h.js(`answer('Shock');0`);
  const ban=(n,pl)=>h.js(`(()=>{const e=Z('${pl}','hand').find(x=>x.card.name==='${n}');openCheck(e.card,'${pl}','cast',null,null,e.id);const t=JSON.stringify(timing(e.card,'','cast',null,null));pick=null;return /Alhammarret/.test(t)?'interdit':'permis'})()`);
  h.log('nom',h.js(`S.perms[0].params.chosenName`));
  await h.add('Shock','hand','p1');
  h.log('Shock p2',h.js(`match(cardAsObj(Z('p2','hand').find(x=>x.card.name==='Shock').card,'p2'),{namedCard:1},compute(S).X,{src:'${u}'})`));
  h.log('Bears p2',h.js(`match(cardAsObj(Z('p2','hand').find(x=>x.card.name==='Grizzly Bears').card,'p2'),{namedCard:1},compute(S).X,{src:'${u}'})`));
  h.js(`S.perms=[];Z('p2','hand').length=0;0`);await h.add('Island','hand','p2');
  const v=await h.add('Alhammarret, High Arbiter','battlefield','p1');
  h.js(`enterWithChoices(S.perms.find(p=>p.uid==='${v}'),compute(S).X);0`);
  h.log('main sans non-terrain : nom',h.js(`S.perms[0].params.chosenName`),'question',h.js(`!!pick`));
};
