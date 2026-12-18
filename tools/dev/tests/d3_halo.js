// Runed Halo : protection du joueur contre le nom choisi (702.16, 614.12)
module.exports=async(W,h)=>{
  const id=await h.add('Runed Halo','battlefield','p1');
  h.js(`S.perms.find(p=>p.uid===${JSON.stringify(id)}).params={chosenName:'Lightning Bolt'};0`);
  const t=(pid,nm)=>h.js(`(()=>{const X=compute(S).X;R.X=X;const r=legalAny('P:${pid}',{players:1},{name:'${nm}',controller:'p2',colors:['R'],types:['Instant']},X);return r.ok?'ok':'refusé'})()`);
  h.log('p1 ciblé par Lightning Bolt',await t('p1','Lightning Bolt'));
  h.log('p1 ciblé par Shock',await t('p1','Shock'));
  h.log('p2 ciblé par Lightning Bolt',await t('p2','Lightning Bolt'));
  const d=(pid,nm)=>h.js(`(()=>{const v=playerProt('${pid}').some(q=>protects(q,{name:'${nm}',colors:[],types:[]}));return v})()`);
  h.log('dégâts de Lightning Bolt prévenus sur p1',await d('p1','Lightning Bolt'));
  h.log('dégâts de Shock prévenus sur p1',await d('p1','Shock'));
  h.log('p2 sans protection',await d('p2','Lightning Bolt'));
};
