// Vona's Hunger : un sacrifice par adversaire, ou la moitié arrondie au supérieur avec la bénédiction de la cité (ascension à la résolution, 702.131b).
module.exports=async(W,h)=>{
  const run=async(mine,theirs)=>{
    h.js(`S.perms=[];S.stack=[];S.pending=[];S.emblems=[];pick=null;S.active='p1';S.phase='main1';S.players.forEach(p=>{p.blessing=false;for(const z of ['hand','library','graveyard','exile'])Z(p.id,z).length=0;});0`);
    for(let i=0;i<mine;i++)await h.add('Plains');
    for(let i=0;i<theirs;i++)await h.add('Grizzly Bears','battlefield','p2');
    const id=await h.add("Vona's Hunger",'hand');
    h.js(`(()=>{const l=locate('${id}');openCheck(l.e.card,'p1','cast',null,null,'${id}');pick.sel={};doStack();})();0`);
    h.js(`resolveTop();render();0`);
    const ans=h.js(`(()=>{const seen=[];for(let i=0;i<6&&pick&&pick.mode==='choice';i++){const q=pick.qs[0],d=pick.done;seen.push(q.pickN);const A={...pick.A,[q.key]:q.opts.slice(0,q.pickN).map(o=>o[0])};pick=null;d(A);}return seen.join()})()`);
    h.log(mine+' permanents, '+theirs+' créatures adverses : restent',h.js(`S.perms.filter(p=>p.controller==='p2').length`),'; bénédiction :',h.js(`!!P_('p1').blessing`),'; pile :',h.js(`S.stack.length`),'; taille du choix :',ans||'aucun');
  };
  await run(3,3);await run(10,3);await run(10,1);await run(10,0);
};
