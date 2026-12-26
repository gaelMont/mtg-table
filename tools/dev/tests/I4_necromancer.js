// Young Necromancer : exiler deux cartes du cimetière, puis capacité réflexive (603.12) ; avec une seule carte, rien.
module.exports=async(W,h)=>{
  const run=async(cards)=>{
    h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.emblems=[];Z('p1','graveyard').length=0;Z('p1','exile').length=0;0`);
    for(const c of cards)await h.add(c,'graveyard','p1');
    const y=await h.add('Young Necromancer','battlefield','p1');
    h.js(`emit({type:'etb',uid:'${y}'},compute(S).X);pushPending();if(S.stack.length)resolveTop();0`);
    for(let k=0;k<12;k++){
      if(h.js(`!!pick`)){const key=h.js(`pick.qs[pick.i].key`);h.log('  question',h.js(`pick.qs[pick.i].q.slice(0,80)`));
        h.js(`(()=>{const x=pick.qs[pick.i];if(x.key.startsWith('pd:'))answer('yes');else if(x.opts&&/Exiler/.test(x.q))answer([...x.opts].sort((a,b)=>String(b[1]).includes('Forest')-String(a[1]).includes('Forest')).slice(0,2).map(o=>o[0]));else if(x.opts)answer([x.opts[0][0]]);else answer(x.a[0][0]);})()`);continue;}
      h.js(`pushPending();0`);if(!h.js(`!!pick`)&&h.js(`S.stack.length`))h.js(`resolveTop();0`);
    }
    h.log('champ :',h.js(`JSON.stringify(S.perms.map(p=>p.card.name).sort())`),'cimetière :',h.js(`Z('p1','graveyard').length`),'exil :',h.js(`Z('p1','exile').length`));
  };
  await run(['Grizzly Bears','Forest','Forest']);
  await run(['Grizzly Bears']);
};
