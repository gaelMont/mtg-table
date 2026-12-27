// Bloodletter of Aclazotz : perte de vie des adversaires doublée pendant votre tour seulement (614.1a), plancher Worship appliqué après (616.1).
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];pick=null;S.active='p1';S.phase='main1';S.ts={lifeGained:{},attackers:0,drawn:{},spells:{}};0`);
  await h.add('Bloodletter of Aclazotz','battlefield','p1');
  const life=p=>+h.js(`P_('${p}').life`);
  const lose=(p,f)=>{const l=life(p);h.js(f);return l-life(p);};
  const hit=(p,n)=>`dealDmg({name:'Test',controller:'p1',colors:[],types:['Instant'],kws:[]},'P:${p}',${n},false,compute(S).X);0`;
  h.log('adversaire perd 3 à votre tour',lose('p2',`lifeAdd('p2',-3);0`));
  h.log('2 blessures à un adversaire',lose('p2',hit('p2',2)));
  h.log('vous perdez 3',lose('p1',`lifeAdd('p1',-3);0`));
  h.js(`S.active='p2';0`);h.log('au tour adverse',lose('p2',`lifeAdd('p2',-3);0`));
  h.js(`S.active='p1';0`);
  await h.add('Bloodletter of Aclazotz','battlefield','p1');
  h.log('deux exemplaires, 1 devient',lose('p2',`lifeAdd('p2',-1);0`));
  h.js(`S.perms=S.perms.filter(p=>p.card.name!=='Bloodletter of Aclazotz');P_('p2').life=5;0`);
  await h.add('Bloodletter of Aclazotz','battlefield','p1');
  await h.add('Worship','battlefield','p2');await h.add('Grizzly Bears','battlefield','p2');
  h.js(hit('p2',3));h.log('Worship, 5 PV et 3 blessures doublées : reste',life('p2'));
};
