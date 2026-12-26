// Tivit, Seller of Secrets : dilemme du conseil avec vote supplémentaire facultatif (701.38d)
module.exports=async(W,h)=>{
  async function run(label,ans){
    await h.js(`pick=null;S.perms=[];S.stack=[];S.pending=[];S.delayed=[];S.effects=[];S.active='p1';S.phase='main1';0`);
    const id=await h.add('Tivit, Seller of Secrets','hand','p1');
    await h.js(`const l=locate('${id}');const p=addPerm(l.e.card,'p1');takeCard('${id}');emit({type:'etb',uid:p.uid},compute(S).X);pushPending();render();0`);
    const asked=[];let g=0;
    while(g++<12&&(await h.js(`S.stack.length||S.pending.length||!!pick`))){
      if(await h.js(`!!pick`)){const k=(await h.js(`pick.qs[pick.i].key`)).split(':').slice(2).join(':');asked.push(k);await h.js(`answer('${ans[k]}')`);}
      else await h.js(`pushPending();resolveTop();0`);
    }
    h.log(label,'votes',asked.join(','),'Indices',await h.js(`S.perms.filter(q=>q.card.name.match(/Clue|Indice/)).length`),'Trésors',await h.js(`S.perms.filter(q=>q.card.name.match(/Treasure|Trésor/)).length`));
  }
  await run('A p1 deux indices, p2 trésor',{p1:'0','p1:x1':'0',p2:'1'});
  await run('B sans vote en plus',{p1:'1','p1:x1':'no',p2:'1'});
};
