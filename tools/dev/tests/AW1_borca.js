// Bell Borca : note la valeur de mana de chaque carte exilée ; force = maximum noté ce tour.
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.active='p1';S.phase='main1';0`);
  const early=await h.add('Colossal Dreadmaw','graveyard','p1');
  const ex=(n)=>h.js(`(()=>{const e=Z('p1','graveyard').find(x=>x.card.name==='${n}');moveEntry(takeCard(e.id),'exile');return 0})()`);
  ex('Colossal Dreadmaw');
  const b=await h.add('Bell Borca, Spectral Sergeant','battlefield','p1');
  const pt=()=>h.js(`(()=>{render();const o=R.X.objs['${b}'];return o.p+'/'+o.t})()`);
  h.log('exil avant son arrivée ignoré :',pt());
  await h.add('Grizzly Bears','graveyard','p1');ex('Grizzly Bears');h.log('Bears (2) :',pt());
  await h.add('Colossal Dreadmaw','graveyard','p1');ex('Colossal Dreadmaw');h.log('Dreadmaw (6) :',pt());
  await h.add('Grizzly Bears','graveyard','p1');ex('Grizzly Bears');h.log('max conservé :',pt());
  h.js(`S.turn=(S.turn||1)+1;0`);h.log('tour suivant :',pt());
  await h.add('Colossal Dreadmaw','graveyard','p1');
  h.js(`(()=>{const e=Z('p1','graveyard')[0];moveEntry(takeCard(e.id),'exile');Z('p1','exile').find(x=>x.id&&x===Z('p1','exile').at(-1)).faceDown=true;return 0})()`);
  h.log('face cachée (0) :',pt());
};
