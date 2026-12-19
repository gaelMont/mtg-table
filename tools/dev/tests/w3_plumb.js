// Plumb the Forbidden : coût additionnel facultatif (sacrifier N créatures), une copie par créature sacrifiée.
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.active='p1';S.phase='main1';0`);
  const b1=await h.add('Grizzly Bears','battlefield','p1'),b2=await h.add('Grizzly Bears','battlefield','p1');
  for(let i=0;i<6;i++)await h.add('Forest','library','p1');
  for(let i=0;i<2;i++)await h.add('Swamp','battlefield','p1');
  const id=await h.add('Plumb the Forbidden','hand','p1');
  h.js(`openCheck(Z('p1','hand').find(x=>x.card.name==='Plumb the Forbidden').card,'p1','cast',null,null,'${id}');0`);
  h.log('coûts répétables :',h.js(`repCostsOf(pick).map(r=>r.k).join(',')`),'coût',h.js(`costOf(pick)`));
  h.js(`pick.repN={0:2};pick.xs={0:['${b1}','${b2}']};doStack();0`);
  h.log('pile :',h.js(`S.stack.length`),'dont copies',h.js(`S.stack.filter(t=>t.copy).length`),'créatures restantes',h.js(`S.perms.filter(p=>p.card.name==='Grizzly Bears').length`));
  const l0=h.js(`P_('p1').life`),m0=h.js(`Z('p1','hand').length`);
  for(let i=0;i<3&&h.js(`S.stack.length`);i++)h.js(`resolveTop();0`);
  h.log('après résolution : pioché',h.js(`Z('p1','hand').length`)-m0,'PV perdus',l0-h.js(`P_('p1').life`));
};
