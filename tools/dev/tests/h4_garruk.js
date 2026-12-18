// Garruk's Harbinger : « Hexproof from black » ne protège que contre les sources noires adverses (702.11d).
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.active='p2';S.phase='main1';0`);
  const g=await h.add("Garruk's Harbinger",'battlefield','p1');
  const bn=await h.add('Grizzly Bears','battlefield','p2');
  const t=(srcName,pid)=>h.jsa(`const c=clone(await dbCard(${JSON.stringify(srcName)}));const o=Object.values(R.X.objs).find(q=>q.name==="Garruk's Harbinger");const r=legalTarget(o,{},{uid:null,controller:'${pid}',card:c,colors:c.colors,types:c.types,name:c.name},R.X);return r.ok?'ciblable':'non : '+r.why.join('|').slice(0,70)`);
  h.log('mot-clé',h.js(`S.perms.find(q=>q.card.name==="Garruk's Harbinger").card.abilities.filter(a=>a.kind==='keyword').map(a=>a.name).join(',')`));
  h.log('source noire adverse',await t('Doom Blade','p2'));
  h.log('source rouge adverse',await t('Lightning Bolt','p2'));
  h.log('source noire du contrôleur',await t('Doom Blade','p1'));
};
