// Distended Mindbender : une carte non-terrain de VM 3 ou moins et une de VM 4 ou plus, choisies par le lanceur
module.exports=async(W,h)=>{
  const reset=()=>h.js(`pick=null;S.perms=[];S.stack=[];S.pending=[];S.delayed=[];S.effects=[];S.active='p1';S.phase='main1';S.players.forEach(p=>{p.life=40;Z(p.id,'graveyard').length=0;Z(p.id,'hand').length=0;Z(p.id,'exile').length=0;});render();0`);
  const answer=()=>{for(let g=0;g<6&&h.js(`!!pick?.qs`);g++){const q=h.js(`pick.qs[pick.i]`);const v=q.opts?q.opts.slice(0,q.pickN||1).map(o=>o[0]):(q.a?q.a[0][0]:'y');h.js(`answer(${JSON.stringify(v)})`);}};
  const run=()=>{for(let g=0;g<8&&h.js(`!!(S.pending.length||S.stack.length)`);g++){h.js(`if(S.pending.length)pushPending();render();0`);answer();h.js(`if(S.stack.length)resolveTop();render();0`);answer();}};
  const open=(id,extra='')=>h.js(`openCheck(Z('p1','hand').find(e=>e.id==='${id}').card,'p1','cast',null,null,'${id}');${extra};render();doStack();0`);
  for(const hand of [['Forest','Grizzly Bears','Serra Angel','Shivan Dragon'],['Forest','Serra Angel']]){reset();
    for(const n of hand)await h.add(n,'hand','p2');
    const id=await h.add('Distended Mindbender','hand','p1');
    open(id);h.js(`pushPending();render();0`);
    for(let g=0;g<4&&h.js(`!!pick?.qs`);g++){const q=h.js(`pick.qs[pick.i]`);h.js(`answer(${JSON.stringify(q.opts?q.opts.slice(0,q.pickN||1).map(o=>o[0]):q.a[0][0])})`);}
    h.js(`if(S.stack.length>1)resolveTop();render();0`);answer();
    h.log('défaussées :',h.js(`Z('p2','graveyard').map(e=>e.card.name).sort().join(', ')||'aucune'`),'; en main :',h.js(`Z('p2','hand').map(e=>e.card.name).sort().join(', ')`));}
};
