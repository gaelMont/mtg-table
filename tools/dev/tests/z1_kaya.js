// Kaya, Bane of the Dead : la défense talismanique adverse (créatures et joueurs) n'arrête pas tes ciblages (609.4, 702.11)
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='main1';0`);
  const s=await h.add('Slippery Bogle','battlefield','p2');
  const mine=await h.add('Slippery Bogle','battlefield','p1');
  await h.add('Leyline of Sanctity','battlefield','p2');
  const ok=(t,ctl,f)=>h.js(`(()=>{const X=compute(S).X;return legalAny('${t}',${f},{controller:'${ctl}',types:['Instant'],colors:['B'],uid:null},X,null).ok})()`);
  const all=(l)=>h.log(l,'| Bogle adverse',ok(s,'p1',`{types:['Creature']}`),'| joueur p2',ok('P:p2','p1',`{players:1}`),'| p2 cible mon Bogle',ok(mine,'p2',`{types:['Creature']}`));
  all('sans Kaya');
  const k=await h.add('Kaya, Bane of the Dead','battlefield','p1');
  all('avec Kaya');
  h.js(`S.perms=S.perms.filter(p=>p.uid!=='${k}');0`);
  all('Kaya partie');
};
