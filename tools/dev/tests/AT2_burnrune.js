// Burning-Rune Demon : deux cartes de noms différents (pas lui), un adversaire en choisit une ; sinon rien
module.exports=async(W,h)=>{
  const run=async(cards,choose)=>{
    h.js(`for(const z of ['library','hand','graveyard'])Z('p1',z).length=0;S.pending=[];S.stack=[];0`);
    for(const c of cards)await h.add(c,'library','p1');
    const d=await h.add('Burning-Rune Demon','battlefield','p1');
    h.js(`emit({type:'etb',uid:'${d}'},compute(S).X);pushPending();0`);
    h.js(`resolveTop();0`);
    for(let g=0;g<8;g++){
      const q=h.js(`pick&&pick.mode==='choice'?JSON.stringify({k:pick.qs[pick.i].key,q:pick.qs[pick.i].q,min:pick.qs[pick.i].pickMin,o:(pick.qs[pick.i].opts||pick.qs[pick.i].a).map(o=>[o[0],o[1]])}):''`);
      if(!q)break;const a=JSON.parse(q);const v=choose(a);
      h.log('question',a.q.replace(/ \(.*/,''),'->',v.map(x=>a.o.find(o=>o[0]===x)?.[1]).join(' + '));
      h.js(`{const Q=pick.qs[pick.i];answer(Q.pickN?${JSON.stringify(v)}:${JSON.stringify(v[0])});}0`);
    }
    h.log('main',h.js(`Z('p1','hand').map(e=>e.card.name).join(', ')||'-'`));
    h.log('cimetière',h.js(`Z('p1','graveyard').map(e=>e.card.name).join(', ')||'-'`));
    h.log('bibliothèque',h.js(`Z('p1','library').length`));
    h.js(`S.perms=[];0`);
  };
  const choose=a=>{const o=a.o;if(o.some(x=>x[0]==='yes'))return ['yes'];const by=n=>o.find(x=>x[1]===n)?.[0];return a.k.startsWith('z:')?[by('Grizzly Bears'),by('Forest')].filter(Boolean):[by('Forest')||o[0][0]];};
  await run(['Grizzly Bears','Forest','Forest','Burning-Rune Demon'],choose);
  await run(['Forest','Forest','Burning-Rune Demon'],choose);
};
