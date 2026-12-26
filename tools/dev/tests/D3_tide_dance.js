// Consuming Tide (pioche par adversaire mieux pourvu) et Dance of the Dead (sacrifice différé, paiement)
module.exports=async(W,h)=>{
  const run=()=>{for(let i=0;i<12;i++){h.js(`let g=0;while((S.pending.length||S.stack.length)&&!pick&&g++<8){if(S.pending.length)pushPending();else resolveTop();}0`);
    if(!h.js(`!!pick`))break;const k=h.js(`pick.qs[pick.i].key`);
    h.js(k.startsWith('pd:')||k==='may'?`answer('yes')`:`answer([pick.qs[pick.i].opts[0][0]])`);}};
  const gid=await h.add('Grizzly Bears','graveyard','p1');
  const d=await h.jsa(`const c=await dbCard('Dance of the Dead');const p=addPerm(clone(c),'p1');p.attachedTo='Z:${gid}';emit({type:'etb',uid:p.uid},compute(S).X);return p.uid;`);
  run();
  const bears=()=>h.js(`(()=>{const p=S.perms.find(p=>p.card.name==='Grizzly Bears');if(!p)return 'absent';const o=compute(S).X.objs[p.uid];return o.controller+' '+o.p+'/'+o.t+(p.tapped?' engagé':' dégagé')})()`);
  h.log('après arrivée',bears());
  h.js(`S.active='p1';for(const c of ['B','C'])P_('p1').pool&&(P_('p1').pool[c]=(P_('p1').pool[c]||0)+1);emit({type:'step',step:'upkeep',player:'p1'},compute(S).X);0`);
  run();
  h.log('après entretien',bears());
  h.js(`removePerm('${d}','gy',compute(S).X);0`);run();
  h.log('aura partie',bears(),h.js(`Z('p1','graveyard').map(e=>e.card.name).sort().join()`));
  // Marée dévorante
  h.js(`S.perms.length=0;Z('p1','hand').length=0;Z('p2','hand').length=0;0`);
  await h.add('Grizzly Bears','battlefield','p1');await h.add('Hill Giant','battlefield','p1');await h.add('Grizzly Bears','battlefield','p2');
  await h.add('Forest','library','p1');await h.add('Forest','library','p1');
  for(let i=0;i<3;i++)await h.add('Forest','hand','p2');
  h.log('adversaires mieux pourvus',h.js(`ev({oppsMoreHand:1},compute(S).X,{controller:'p1'})`));
  await h.jsa(`const c=clone(await dbCard('Consuming Tide'));S.stack.push({uid:'ct',kind:'spell',name:c.name,text:c.oracle,card:c,controller:'p1',owner:'p1',perm:null,units:[{...unitOf(c.spell,''),targets:[]}],params:{},forced:false});resolveTop();`);
  run();
  h.log('permanents',h.js(`S.perms.map(p=>p.controller+':'+p.card.name).sort().join()`),'main p1',h.js(`Z('p1','hand').map(e=>e.card.name).sort().join()`));
};
