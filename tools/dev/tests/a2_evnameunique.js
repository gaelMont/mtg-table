// Guardian Project : pioche seulement si le nom est nouveau (champ de bataille et cimetière).
module.exports=async(W,h)=>{
  await h.add('Guardian Project','battlefield','p1');
  for(let i=0;i<6;i++)await h.add('Forest','library','p1');
  const hand=()=>h.js(`Z('p1','hand').length`);
  const go=async(n)=>{const b=await hand();
    await h.jsa(`const c=await dbCard(${JSON.stringify(n)});const p=addPerm(clone(c),'p1',{enteredTurn:S.turn});emit({type:'etb',uid:p.uid},compute(S).X);pushPending();let g=0;while(S.stack.length&&g++<5)resolveTop();return 1`);
    return (await hand())-b;};
  h.log('1er Grizzly Bears', await go('Grizzly Bears'));
  h.log('2e Grizzly Bears', await go('Grizzly Bears'));
  h.log('Runeclaw Bear', await go('Runeclaw Bear'));
  await h.add('Llanowar Elves','graveyard','p1');
  h.log('Llanowar Elves avec une carte homonyme au cimetière', await go('Llanowar Elves'));
  await h.add('Giant Growth','graveyard','p1');
  await h.add('Fyndhorn Elves','graveyard','p2');
  h.log('Fyndhorn Elves, homonyme au cimetière adverse', await go('Fyndhorn Elves'));
};
