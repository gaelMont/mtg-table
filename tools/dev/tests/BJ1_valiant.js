// Valiant Changeling : {1} de moins par type de créature parmi les créatures contrôlées, au plus {5} (601.2f, 702.73a).
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];['p1','p2'].forEach(p=>{for(const z of ['hand','graveyard','library'])Z(p,z).length=0});S.active='p1';S.phase='main1';0`);
  await h.add('Valiant Changeling','hand','p1');
  const cost=l=>{h.js(`(()=>{const e=Z('p1','hand')[0];R.X=compute(S).X;pick=null;openCheck(e.card,'p1','cast',null,null,e.id);return 0})()`);h.log(l,h.js(`String(costOf(pick))`));h.js(`pick=null;0`);};
  cost('sans créature :');
  await h.add('Grizzly Bears','battlefield','p1');cost('un Ours :');
  await h.add('Runeclaw Bear','battlefield','p1');cost('deux Ours (un seul type) :');
  await h.add('Vampire Nighthawk','battlefield','p1');cost('Ours, Vampire, Shaman :');
  await h.add('Serra Angel','battlefield','p2');cost("créature adverse ignorée :");
  await h.add('Valiant Changeling','battlefield','p1');cost('avec un changelin (plafond 5) :');
};
