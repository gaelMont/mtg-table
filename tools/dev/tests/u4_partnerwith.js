// Partner with X : à l'arrivée, un joueur ciblé peut chercher une carte nommée X, la révéler, la mettre en main, mélanger (702.124j).
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='main1';0`);
  await h.add('Lore Weaver','library','p1');
  const n=()=>h.js(`Z('p1','hand').map(e=>e.card.name).sort().join(',')+' | bib '+Z('p1','library').filter(e=>e.card.name==='Lore Weaver').length+' Lore Weaver'`);
  h.log('avant',n());
  await h.jsa(`const c=await dbCard('Ley Weaver');const p=addPerm(clone(c),'p1',{enteredTurn:S.turn});emit({type:'etb',uid:p.uid},compute(S).X);pushPending();return 1`);
  h.log('pile',h.js(`S.stack.map(s=>(s.text||'').slice(0,60)).join(' ; ')`));
  let g=0;while((h.js(`S.stack.length`)||h.js(`!!pick`))&&g++<8){if(!h.js(`!!pick`))h.js(`resolveTop();0`);let k=0;while(h.js(`!!pick`)&&k++<6){const q=h.js(`pick.qs[pick.i].key`);h.log('  question',h.js(`pick.qs[pick.i].q.slice(0,60)`));h.js(q==='may'||q.startsWith('pd:')?`answer('yes')`:`(()=>{const x=pick.qs[pick.i];answer(x.opts?[x.opts[0][0]]:x.a[0][0]);})()`);}}
  h.log('après',n());
};
