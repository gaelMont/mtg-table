// Magister of Worth : vote grâce/condamnation, égalité = condamnation (701.38, 207.2c)
module.exports=async(W,h)=>{
  const clr=`for(const q of ['library','graveyard','hand'])for(const p of ['p1','p2'])Z(p,q).splice(0,Z(p,q).length);S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='main1';0`;
  const names=z=>h.js(`['p1','p2'].map(p=>'${z}'==='bf'?S.perms.filter(q=>q.controller===p&&q.card.types.includes('Creature')).map(q=>q.card.name).sort().join('/'):Z(p,'graveyard').map(e=>e.card.name).sort().join('/')).join(' | ')`);
  async function run(label,votes){
    await h.js(clr);
    for(const c of ['Plains','Plains','Plains','Plains','Swamp','Swamp'])await h.add(c,'battlefield','p1');
    await h.add('Grizzly Bears','battlefield','p1');await h.add('Runeclaw Bear','battlefield','p2');
    await h.add('Llanowar Elves','graveyard','p1');await h.add('Serra Angel','graveyard','p2');await h.add('Plains','graveyard','p2');
    const id=await h.add('Magister of Worth','hand','p1');
    await h.js(`const l=locate('${id}');openCheck(l.e.card,'p1','cast',null,0,'${id}');render();doStack();pushPending();0`);
    let g=0;
    while(g++<12&&(await h.js(`S.stack.length||S.pending.length||!!pick`))){
      if(await h.js(`!!pick`)){const k=await h.js(`pick.qs[pick.i].key`);const pid=k.split(':').pop();await h.js(`answer('${votes[pid]}')`);}
      else await h.js(`pushPending();resolveTop();0`);
    }
    h.log(label,'champ',await names('bf'));
    h.log(label,'cimetières',await names('gy'));
  }
  await run('A grâce 2-0',{p1:'0',p2:'0'});
  await run('B égalité 1-1',{p1:'0',p2:'1'});
  await run('C condamnation 0-2',{p1:'1',p2:'1'});
};
