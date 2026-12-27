// Etrata : exil avec marqueur « hit », jeton non compté, troisième carte = défaite, Etrata mélangée dans la bibliothèque
module.exports=async(W,h)=>{
  const clr=`for(const q of ['library','graveyard','hand','exile'])for(const p of ['p1','p2'])Z(p,q).splice(0,Z(p,q).length);S.perms=[];S.stack=[];S.pending=[];S.delayed=[];S.active='p1';S.phase='main1';0`;
  h.js(clr);
  const run=async()=>{const e=await h.add('Etrata, the Silencer','battlefield','p1');const v=await h.add('Grizzly Bears','battlefield','p2');
    h.js(`{const X=compute(S).X;dealDmg(X.objs['${e}'],'P:p2',3,true,X);}pushPending();0`);
    if(h.js(`!!pick`))h.js(`pick.sel={'0':['${v}']};render();doStack();0`);
    let g=0;while(g++<10&&h.js(`S.stack.length||S.pending.length`))h.js(`pushPending();resolveTop();0`);
    return e;};
  const show=l=>h.log(l,h.js(`JSON.stringify([Z('p2','exile').map(x=>(x.counters||{}).hit||0),Z('p1','library').map(x=>x.card.name),!!S.players[1].lost])`));
  await run();show('1re');
  await run();show('2e');
  h.js(`putCard('p2','exile',clone(Z('p2','exile')[0].card));0`);show('sans marqueur ajoutée');
  await run();show('3e');
};
