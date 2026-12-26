// Coercive Portal : vote carnage ou hommage, égalité = hommage (701.38, 207.2c)
module.exports=async(W,h)=>{
  const clr=`for(const q of ['library','graveyard','hand','exile'])for(const p of ['p1','p2'])Z(p,q).splice(0,Z(p,q).length);S.perms=[];S.stack=[];S.pending=[];S.delayed=[];S.active='p1';S.phase='main1';0`;
  async function run(label,votes){
    await h.js(clr);
    await h.add('Coercive Portal','battlefield','p1');await h.add('Grizzly Bears','battlefield','p2');await h.add('Plains','battlefield','p2');
    await h.add('Forest','library','p1');await h.add('Island','library','p1');
    await h.js(`S.phase='upkeep';emit({type:'step',step:'upkeep',player:'p1'});pushPending();render();0`);
    let g=0;const order=[];
    while(g++<12&&(await h.js(`S.stack.length||S.pending.length||!!pick`))){
      if(await h.js(`!!pick`)){const pid=(await h.js(`pick.qs[pick.i].key`)).split(':').pop();order.push(pid);await h.js(`answer('${votes[pid]}')`);}
      else await h.js(`pushPending();resolveTop();0`);
    }
    h.log(label,'votes',order.join(','),'champ',await h.js(`S.perms.map(q=>q.card.name).sort().join('/')`),'main',await h.js(`Z('p1','hand').length`));
  }
  await run('A carnage 2-0',{p1:'0',p2:'0'});
  await run('B égalité',{p1:'0',p2:'1'});
  await run('C hommage 0-2',{p1:'1',p2:'1'});
};
