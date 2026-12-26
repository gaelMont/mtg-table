// Quintorius face à Rest in Peace : le contrôleur du sort choisit le remplacement (616.1).
module.exports=async(W,h)=>{
  await h.add('Rest in Peace','battlefield','p2');
  const go=async(ans)=>{h.js(`S.stack=[];for(const z of ['library','exile','graveyard'])Z('p1',z).length=0;0`);
    const id=await h.add('Lightning Bolt','exile');
    h.js(`S.emblems=[];openCheck(Z('p1','exile')[0].card,'p1','cast',null,null,'${id}');pick.sel={'0':['P:p2']};S.players[0].pool={W:0,U:0,B:0,R:2,G:0,C:0};render();doStack();S.stack[0]._gyBottom=true;resolveTop();render();0`);
    h.log('question',h.js(`pick?pick.qs[0].a.map(a=>a[0]).join():'-'`));
    h.js(`if(pick)answer('${ans}');render();0`);
    h.log(ans,'exil',h.js(`Z('p1','exile').length`),'bibliothèque',h.js(`Z('p1','library').length`));};
  await go('q');await go('g');
  // sort contré : même choix
  h.js(`S.stack=[];for(const z of ['library','exile','graveyard'])Z('p1',z).length=0;0`);const id=await h.add('Lightning Bolt','exile');
  h.js(`openCheck(Z('p1','exile')[0].card,'p1','cast',null,null,'${id}');pick.sel={'0':['P:p2']};S.players[0].pool={W:0,U:0,B:0,R:2,G:0,C:0};render();doStack();S.stack[0]._gyBottom=true;topRun(()=>{logm(counterObj(S.stack[0].uid,undefined,'p2'));},{});render();0`);
  h.log('contré, question',h.js(`pick?pick.qs[0].key:'-'`));h.js(`if(pick)answer('g');render();0`);
  h.log(' g exil',h.js(`Z('p1','exile').length`),'bibliothèque',h.js(`Z('p1','library').length`),'pile',h.js(`S.stack.length`));
};
