// Death by Dragons : chaque joueur autre que le joueur ciblé crée un Dragon 5/5 volant (608.2c).
module.exports=async(W,h)=>{
  for(const t of ['p2','p1']){
    h.js(`S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='main1';0`);
    const c=await h.add('Death by Dragons','hand','p1');
    h.js(`const c=Z('p1','hand').find(e=>e.id==='${c}').card;openCheck(c,'p1','cast',null,null,'${c}');pick.sel={'0':['P:${t}']};render();doStack();resolveTop();0`);
    h.log('cible',t,h.js(`S.players.map(q=>q.id+':'+S.perms.filter(p=>p.controller===q.id).length).join(' ')`));
  }
};
