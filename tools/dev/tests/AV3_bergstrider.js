// Berg Strider : engage la cible ; elle ne se dégage pas seulement si du mana {S} a payé le sort (400.7d).
module.exports=async(W,h)=>{
  const run=async(snow,cast)=>{
    h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];pick=null;S.active='p1';S.phase='main1';0`);
    await h.add('Hill Giant','battlefield','p2');
    if(cast)await h.jsa(`const c=clone(await dbCard('Berg Strider'));S.stack.push({uid:'s'+(S.nextId++),kind:'spell',name:c.name,text:c.oracle,card:c,controller:'p1',owner:'p1',perm:c,units:[],params:{},forced:false,snowSpentN:${snow}});resolveTop();return 1`);
    else await h.jsa(`cardToBattlefield({id:'c'+(S.nextId++),card:clone(await dbCard('Berg Strider'))},'p1');return 1`);
    h.js(`pushPending();0`);
    let n=0;while(h.js(`!!pick`)&&n++<4){const q=h.js(`pick.qs?pick.qs[pick.i||0]:null`);if(!q)break;h.js(`answer(${JSON.stringify(q.pickN?[q.opts[0][0]]:q.opts[0][0])})`);}
    h.js(`if(pick&&!pick.qs){const g=S.perms.find(p=>p.card.name==='Hill Giant').uid;pick.tg=[[g]];doStack();}0`);
    h.js(`if(S.stack.length)resolveTop();0`);
    h.log(cast?'lancé, {S} '+snow:'arrivé sans être lancé',':',h.js(`(p=>'engagé '+!!p.tapped+', bloqué au dégagement '+!!p.noUntapNext)(S.perms.find(p=>p.card.name==='Hill Giant'))`));
  };
  await run(2,true);await run(0,true);await run(0,false);
};
