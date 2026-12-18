// Sewer Nemesis : joueur choisi en arrivant (614.12), F/E = cartes de son cimetière, il meule une carte quand il lance un sort.
module.exports=async(W,h)=>{
  h.js(`S.stack=[];S.pending=[];pick=null;S.active='p1';S.phase='main1';0`);
  for(let i=0;i<3;i++)await h.add('Plains','graveyard','p2');
  await h.add('Plains','graveyard','p1');
  for(let i=0;i<4;i++){await h.add('Forest','library','p2');await h.add('Forest','library','p1');}
  const nem=await h.jsa(`const c=clone(await dbCard('Sewer Nemesis'));const p=addPerm(c,'p1');enterWithChoices(p,compute(S).X);return p.uid`);
  h.log('choix proposé',await h.js(`pick?pick.qs[0].a.map(x=>x[0]).join(','):'aucun'`));
  h.js(`answer('p2');0`);
  const info=()=>h.js(`(()=>{const p=S.perms.find(x=>x.uid===${JSON.stringify(nem)});if(!p)return 'morte';const o=compute(S).X.objs[p.uid];return 'choisi '+p.params.chosenPlayer+' ; '+o.p+'/'+o.t+' ; gy p2 '+Z('p2','graveyard').length+' ; lib p2 '+Z('p2','library').length+' ; lib p1 '+Z('p1','library').length})()`);
  h.log('départ',await info());
  const cast=(pl)=>h.js(`emit({type:'cast',player:'${pl}',card:{name:'Lightning Bolt',types:['Instant'],mv:1,abilities:[]},stackUid:'x'+(S.nextId++)});for(let i=0;i<4&&(S.pending.length||S.stack.length);i++){if(S.pending.length)pushPending();else resolveTop();}0`);
  cast('p2');h.log('p2 lance un sort',await info());
  cast('p1');h.log('p1 lance un sort',await info());
};
