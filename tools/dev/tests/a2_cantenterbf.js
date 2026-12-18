// Grafdigger's Cage : les cartes de créature ne peuvent pas arriver du cimetière ou de la bibliothèque ; pas de sort lancé depuis ces zones.
module.exports=async(W,h)=>{
  const cage=await h.add("Grafdigger's Cage",'battlefield','p1');
  const g1=await h.add('Grizzly Bears','graveyard','p1');
  const g2=await h.add('Giant Growth','graveyard','p1');
  const l1=await h.add('Llanowar Elves','library','p1');
  const mv=(id,pid)=>h.js(`(()=>{const l=takeCard(${JSON.stringify(id)});const p=cardToBattlefield(l.e,'${pid}');return p?p.card.name:'refusé'})()`);
  h.log('créature du cimetière', await mv(g1,'p1'));
  h.log('cimetière contient encore Grizzly Bears', await h.js(`Z('p1','graveyard').some(e=>e.card.name==='Grizzly Bears')`));
  h.log('créature de la bibliothèque', await mv(l1,'p1'));
  h.log('bibliothèque contient encore Llanowar Elves', await h.js(`Z('p1','library').some(e=>e.card.name==='Llanowar Elves')`));
  h.log('carte non créature du cimetière', await mv(g2,'p1'));
  const hd=await h.add('Grizzly Bears','hand','p1');
  h.log('créature de la main', await mv(hd,'p1'));
  const cast=(id,z)=>h.js(`(()=>{const l=locate(${JSON.stringify(id)});const c=l.e.card;S.active='p1';S.phase='main1';S.stack=[];pick={mode:'cast',kind:'cast',card:c,player:'p1',fromZone:'${z}',modes:null};const t=timing(c,'p1','cast');pick=null;return !t.ok&&t.L.some(x=>/Grafdigger/.test(x[1]))})()`);
  const fb=await h.add('Lightning Bolt','graveyard','p1');
  h.log('sort lancé depuis le cimetière interdit', await cast(fb,'graveyard'));
  const lb=await h.add('Lightning Bolt','library','p2');
  h.log('sort lancé depuis la bibliothèque interdit', await cast(lb,'library'));
  const hb=await h.add('Lightning Bolt','hand','p1');
  h.log('sort lancé depuis la main refusé par la Cage', await cast(hb,'hand'));
};
