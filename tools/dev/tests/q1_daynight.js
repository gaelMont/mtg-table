// The Celestus : bascule jour/nuit (732.1, 732.2) et déclencheur de changement (gain de 1 PV).
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.dayNight=null;0`);
  const u=await h.add('The Celestus','battlefield','p1');
  const pv=()=>h.js(`S.players.find(p=>p.id==='p1').life`);
  const hand=()=>h.js(`Z('p1','hand').length`);
  const act=to=>h.js(`runActions([{do:'dayNight',to:'${to}'}],{controller:'p1',srcUid:'${u}'},compute(S).X,[],{},'k');pushPending();0`);
  const res=ans=>{for(let i=0;i<6&&h.js(`S.stack.length`);i++){h.js(`resolveTop();0`);for(let j=0;j<6&&h.js(`!!(pick&&pick.qs)`);j++){const k=h.js(`pick.qs[pick.i].key`);const o=h.js(`(pick.qs[pick.i].a||pick.qs[pick.i].opts)[0][0]`);h.js(`answer([${JSON.stringify(k==='u:0.1'?ans:o)}])`);}}};
  const v0=pv();
  act('switch');h.log('1 ni jour ni nuit : nuit',h.js(`S.dayNight`),'pile',h.js(`S.stack.length`),'pv',pv()-v0);
  act('switch');res('notpaid');h.log('2 nuit vers jour',h.js(`S.dayNight`),'pv',pv()-v0);
  act('switch');res('notpaid');h.log('3 jour vers nuit',h.js(`S.dayNight`),'pv',pv()-v0);
  act('night');res('notpaid');h.log('4 deja nuit',h.js(`S.dayNight`),'pv',pv()-v0);
  await h.add('Forest','library','p1');await h.add('Island','library','p1');await h.add('Swamp','hand','p1');
  const h0=hand();act('switch');res('paid');h.log('5 pioche puis defausse : PV',pv()-v0,'main',hand()-h0);
};
