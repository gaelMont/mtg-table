// Stick Together : chaque joueur choisit un groupe (700.8) puis sacrifie le reste
module.exports=async(W,h)=>{
  h.js(`pick=null;S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='main1';0`);
  const names=p=>h.js(`S.perms.filter(x=>x.controller==='${p}').map(x=>x.card.name).sort().join(', ')||'rien'`);
  for(const n of ['Youthful Knight','Grizzly Bears','Raging Goblin','Fugitive Wizard','Ravenous Rats','Zulaport Cutthroat'])await h.add(n,'battlefield','p1');
  for(const n of ['Fugitive Wizard','Fugitive Wizard','Woodland Changeling','Sol Ring'])await h.add(n,'battlefield','p2');
  const st=await h.add('Stick Together','hand','p1');
  h.js(`S.players[0].pool={W:5};openCheck(Z('p1','hand').find(e=>e.id==='${st}').card,'p1','cast',null,null,'${st}');render();doStack();resolveTop();render();0`);
  for(let k=0;k<4&&h.js(`!!pick?.qs`);k++){const q=h.js(`pick.qs[pick.i]`);h.log('question :',q.opts.map(o=>o[1]).join(', '),'; proposé',(q.pre||[]).length);
    h.log('deux Sorciers refusés :',h.js(`const q=pick.qs[pick.i];const w=q.opts.filter(o=>o[1]==='Fugitive Wizard').map(o=>o[0]);w.length>1?!catsOk(q,w):'(sans objet)'`));
    h.js(`answer(${JSON.stringify(q.pre)})`);}
  h.log('p1 :',names('p1'));h.log('p2 :',names('p2'));
};
