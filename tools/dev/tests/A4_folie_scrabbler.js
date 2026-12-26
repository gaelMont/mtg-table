// Grave Scrabbler : retour seulement si le coût de folie a été payé (702.35, 603.4).
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='main1';0`);
  const solve=()=>{for(let g=0;g<20&&h.js(`!!pick`);g++){const q=h.js(`pick.qs&&pick.qs[pick.i]`);if(!q)break;h.js(`answer(${JSON.stringify(q.opts?[q.opts[0][0]]:'yes')})`);}};
  const run=async(way,gone)=>{
    h.js(`S.perms=[];S.stack=[];S.pending=[];Z('p2','graveyard').length=0;0`);
    await h.add('Grizzly Bears','graveyard','p2');await h.add('Grave Scrabbler','hand','p1');
    const n0=h.js(`Z('p2','hand').length`);
    h.js(`const e=Z('p1','hand').find(x=>x.card.name==='Grave Scrabbler');takeCard(e.id);const uid='s'+(S.nextId++);S.stack.push({uid,kind:'spell',name:e.card.name,text:'',card:e.card,controller:'p1',src:{...e,controller:'p1'},srcUid:null,perm:true,way:${JSON.stringify(way)},units:[],params:{},forced:false,thisAb:null});resolveTop();render();0`);
    solve();
    const nt=h.js(`S.pending.length`);
    if(nt){const tg=h.js(`Z('p2','graveyard')[0].id`);h.js(`S.pending[0].sel=['Z:${tg}'];pushPending();render();0`);if(gone){h.js(`render();removePerm(S.perms[0].uid,'gy',R.X);render();0`);}h.js(`resolveTop();0`);solve();}
    h.log(way||'normal','| déclenchée',nt,'| Ours rendu à p2',h.js(`Z('p2','hand').length`)-n0);
  };
  await run(null);await run('madness');h.log('Scrabbler parti avant la résolution :');await run('madness',true);
};
