// Muraganda Petroglyphs : +2/+2 aux créatures sans capacité, évalué après la couche 6 (613.1f, 613.4c).
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.emblems=[];S.active='p1';S.phase='main1';0`);
  const pt=n=>h.js(`(()=>{const X=compute(S).X;return Object.values(X.objs).filter(o=>o.name===${JSON.stringify(n)}).map(o=>o.p+'/'+o.t).join(',')})()`);
  await h.add('Grizzly Bears','battlefield','p1');await h.add('Serra Angel','battlefield','p1');await h.add('Llanowar Elves','battlefield','p2');await h.add('Runeclaw Bear','battlefield','p2');
  await h.add('Muraganda Petroglyphs','battlefield','p1');
  h.log('Ours (aucune capacité) :',await pt('Grizzly Bears'),'; Ours runique :',await pt('Runeclaw Bear'));
  h.log('Serra Angel (vol, vigilance) :',await pt('Serra Angel'),'; Llanowar Elves (mana) :',await pt('Llanowar Elves'));
  await h.add('Muraganda Petroglyphs','battlefield','p2');
  h.log('Deux Petroglyphs, Ours :',await pt('Grizzly Bears'));
};
