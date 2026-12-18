// Tymna the Weaver : en main 2, payer X PV (X = adversaires blessés au combat ce tour), si payé piocher X (119.4, 510.2).
module.exports=async(W,h)=>{
  const go=(pay)=>{h.js(`S.active='p1';emit({type:'step',step:'main2',player:'p1'});pushPending();0`);
    h.log(' pile',h.js(`S.stack.length`));
    for(let i=0;i<4&&h.js(`S.stack.length`);i++){h.js(`resolveTop();0`);
      while(h.js(`!!pick`)){const q=h.js(`pick.qs[pick.i]`);h.js(q.key.startsWith('u:')?`answer('${pay}')`:`answer(${JSON.stringify(q.opts?[q.opts[0][0]]:'yes')})`);}}
    h.log(' PV',h.js(`S.players.find(p=>p.id==='p1').life`),'main',h.js(`Z('p1','hand').length`));};
  const hurt=(pl)=>h.js(`(S.ts.cdmgFrom??={})['P:${pl}']=['x'];0`);
  h.js(`S.perms=[];S.stack=[];S.phase='main2';0`);
  await h.add('Tymna the Weaver','battlefield','p1');
  for(let i=0;i<4;i++)await h.add('Plains','library','p1');
  h.js(`S.players.push({id:'p3',name:'J3',life:40,zones:{hand:[],library:freshLib(),graveyard:[],exile:[]}});0`);
  h.js(`S.ts=S.ts||{};S.ts.cdmgFrom={};0`);
  h.log('A aucun adversaire blesse : X=0');go('paid');
  hurt('p2');h.log('B un adversaire blesse, paye 1 PV');go('paid');
  hurt('p3');h.log('C deux adversaires blesses, refuse');go('notpaid');
  h.log('D deux adversaires blesses, paye 2 PV');go('paid');
};
