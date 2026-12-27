// Coalition Honor Guard : un adversaire qui lance un sort ou active une capacité doit cibler un Porte-drapeau s'il le peut (601.2c).
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='main1';0`);
  const guard=await h.add('Coalition Honor Guard','battlefield','p1');
  const mine=await h.add('Grizzly Bears','battlefield','p2');
  const test=async(label,pid,card,sel)=>{const id=await h.add(card,'hand',pid);
    h.log(label,h.js(`(()=>{pick=null;openCheck(Z('${pid}','hand').find(e=>e.id==='${id}').card,'${pid}','cast',null,null,'${id}');pick.sel={0:${JSON.stringify(sel)}};const w=mustTargetWhy(pick,pickUnits(pick),compute(S).X);const shown=!!w&&checkHTML().includes('Porte-drapeau');pick=null;return (w||'permis')+(shown?' [affiché]':'')})()`));};
  await test('adversaire, autre cible','p2','Lightning Bolt',[mine]);
  await test('adversaire, cible un joueur','p2','Lightning Bolt',['P:p1']);
  await test('adversaire, cible la Garde','p2','Lightning Bolt',[guard]);
  await test('contrôleur de la Garde','p1','Lightning Bolt',[mine]);
  h.js(`S.perms.find(p=>p.uid==='${mine}').tapped=true;0`);
  await test('Garde impossible à cibler (créature engagée exigée)','p2','Assassinate',[mine]);
  h.js(`S.perms.find(p=>p.uid==='${mine}').card.sub=['Bear','Flagbearer'];0`);
  await test('autre Porte-drapeau (le sien) suffit','p2','Lightning Bolt',[mine]);
  // capacité activée
  const pyro=await h.add('Prodigal Pyromancer','battlefield','p2');
  h.js(`S.perms.find(p=>p.uid==='${mine}').card.sub=['Bear'];0`);
  h.log('capacité activée',h.js(`(()=>{pick=null;openCheck(S.perms.find(p=>p.uid==='${pyro}').card,'p2','ability','${pyro}',0);pick.sel={0:['P:p1']};const a=mustTargetWhy(pick,pickUnits(pick),compute(S).X);pick.sel={0:['${guard}']};const b=mustTargetWhy(pick,pickUnits(pick),compute(S).X);pick=null;return (a||'permis')+' / '+(b||'permis')})()`));
};
