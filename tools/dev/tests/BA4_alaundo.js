// Alaundo : le lancement gratuit se fait pendant la résolution de la capacité déclenchée (608.2g), rien ne reste disponible ensuite.
module.exports=async(W,h)=>{
  for(const lancer of [true,false]){
    h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.loop=null;S.active='p1';S.phase='main1';for(const z of ['hand','exile','library'])Z('p1',z).length=0;0`);
    await h.add('Llanowar Elves','exile','p1');
    h.js(`const e=Z('p1','exile')[0];e.time=1;e.lastTimeCast=1;e.time=0;susLost({e,pid:'p1'},1,compute(S).X);pushPending();resolveTop();render();0`);
    const id=h.js(`Z('p1','exile')[0].id`);
    h.log('pendant : processus',h.js(`!!S.loop`),'capacité sur la pile',h.js(`S.stack.length`));
    if(lancer)h.js(`document.body.insertAdjacentHTML('beforeend','<button id="zz" data-act="zcast" data-c="${id}"></button>');openCheck(Z('p1','exile')[0].card,'p1','cast',null,null,'${id}');doStack();0`);
    else h.js(`loopStep('loopstop',{});0`);
    h.log(lancer?'lancé':'refusé','pile',h.js(`S.stack.map(x=>x.name).join(',')`),'| processus',h.js(`!!S.loop`),'| exil',h.js(`Z('p1','exile').map(e=>e.card.name+(e.freeCast||e.freeSrc?' (marque)':'')).join(',')`));
    if(lancer){h.js(`loopStep('loopstop',{});0`);h.log('fin du processus, pile',h.js(`S.stack.map(x=>x.name).join(',')`));h.js(`resolveTop();render();0`);h.log('champ',h.js(`S.perms.map(p=>p.card.name+(JSON.stringify(compute(S).X.objs[p.uid]).includes('Haste')?' (célérité)':'')).join(', ')`));}
  }
};
