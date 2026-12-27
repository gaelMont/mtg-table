// Krark, the Thumbless : pile ou face sur chaque éphémère/rituel lancé (perdu : retour en main ; gagné : copie, même si le sort a quitté la pile)
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.emblems=[];S.active='p1';S.phase='main1';Z('p1','hand').length=0;Z('p1','library').length=0;0`);
  await h.add('Krark, the Thumbless');
  for(let i=0;i<8;i++)await h.add('Island','library','p1');
  const ans=()=>{for(let g=0;g<8&&h.js(`!!pick&&!!pick.qs`);g++){const q=h.js(`pick.qs[pick.i]`);h.js(`answer(${JSON.stringify(q.opts?q.opts.slice(0,q.pickN||1).map(o=>o[0]):q.a[0][0])})`);}};
  const etat=()=>h.js(`'pile='+S.stack.map(x=>x.kind==='spell'?x.name:'capacité').join('+')+' main='+Z('p1','hand').map(e=>e.card.name).join('+')+' cimetière='+Z('p1','graveyard').length`);
  const run=async(lab,win,gone)=>{
    h.js(`coin=()=>${win};S.stack=[];S.pending=[];Z('p1','hand').length=0;Z('p1','graveyard').length=0;0`);
    const id=await h.add('Divination','hand','p1');
    h.js(`R.X=compute(S).X;openCheck(Z('p1','hand').find(e=>e.id==='${id}').card,'p1','cast',null,null,'${id}');doStack();0`);
    if(gone)h.js(`S.stack=S.stack.filter(x=>x.kind!=='spell');0`);
    h.js(`pushPending();resolveTop();0`);ans();if(h.js(`S.stack.length`))h.js(`resolveTop();0`),ans();
    h.log(lab,etat());
  };
  await run('perdu',false,false);await run('gagné',true,false);await run('gagné, sort parti',true,true);await run('perdu, sort parti',false,true);
};
