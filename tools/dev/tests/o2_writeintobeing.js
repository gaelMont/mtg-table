// Write into Being : regarde 2 cartes, en manifeste une (choisie), met l'autre dessus ou dessous (701.40a)
module.exports=async(W,h)=>{
  const run=async(restPos)=>{
    h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.active='p1';S.phase='main1';for(const p of S.players){Z(p.id,'library').length=0;Z(p.id,'hand').length=0;}0`);
    await h.add('Grizzly Bears','library','p1');await h.add('Forest','library','p1');await h.add('Hill Giant','library','p1');
    const names=h.js(`Z('p1','library').map(e=>e.card.name).join(',')`);
    await h.add('Write into Being','hand','p1');
    h.js(`const e=Z('p1','hand').find(x=>x.card.name==='Write into Being');const uid='s'+(S.nextId++);S.stack.push({uid,kind:'spell',name:e.card.name,text:e.card.oracle,card:e.card,controller:'p1',src:e,srcUid:null,perm:null,units:[{...unitOf(e.card.spell,''),targets:[],targets2:[]}],params:{},forced:false,thisAb:null});emit({type:'cast',player:'p1',card:e.card,stackUid:uid});pushPending();resolveTop();0`);
    h.log('bibliothèque avant',names);
    for(let g=0;g<4&&await h.js(`!!pick`);g++){const q=await h.js(`pick.qs[pick.i]`);const ans=q.key.startsWith('mlr:')?[restPos]:[q.opts[1][0]];h.log('question',q.key.slice(0,3),'options',q.opts.map(o=>o[1]).join('/'));await h.js(`answer(${JSON.stringify(ans)})`);}
    for(let i=0;i<4&&await h.js(`S.stack.length`);i++)await h.js(`resolveTop();0`);
    h.log('champ',h.js(`S.perms.map(p=>(p.faceDown?'face cachée ':'')+p.card.name).join(',')`),'; bibliothèque',h.js(`Z('p1','library').map(e=>e.card.name).join(',')`));
    h.log('2/2',h.js(`(()=>{const X=compute(S).X;return S.perms.filter(p=>p.faceDown).map(p=>X.objs[p.uid].p+'/'+X.objs[p.uid].t).join(',')})()`));
  };
  await run('top');
  await run('bottom');
};
