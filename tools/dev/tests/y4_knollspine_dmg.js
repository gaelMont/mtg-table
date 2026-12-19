module.exports=async(W,h)=>{
  const drain=()=>{for(let i=0;i<8&&(h.js(`S.stack.length`)||h.js(`!!pick`));i++){if(h.js(`!pick`))h.js(`resolveTop();pushPending();0`);
    while(h.js(`!!pick`)){h.js(`answer(pick.qs[pick.i].opts?pick.qs[pick.i].opts.slice(0,1).map(x=>x[0]):'yes')`);}}};
  h.js(`S.perms=[];0`);
  for(let i=0;i<8;i++)await h.add('Forest','library','p1');
  for(let i=0;i<3;i++)await h.add('Plains','hand','p1');
  h.js(`S.ts.dmgPlAmt={p2:4,p1:1};0`);
  await h.jsa(`const c=await dbCard('Knollspine Dragon');const p=addPerm(clone(c),'p1');emit({type:'etb',uid:p.uid,player:'p1'});pushPending();return 1`);
  drain();
  h.log('pick',h.js(`!!pick`),'pile',h.js(`S.stack.length`),'main',h.js(`Z("p1","hand").length`),'cimetière',h.js(`Z("p1","graveyard").length`),'bib',h.js(`Z("p1","library").length`));
};
