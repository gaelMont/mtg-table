// Scroll of Fate, Scourge of the Skyclaves, Scarlet Spider (toile), Scalelord Reckoner
module.exports=async(W,h)=>{
  const reset=()=>h.js(`pick=null;S.perms=[];S.stack=[];S.pending=[];S.delayed=[];S.effects=[];S.active='p1';S.phase='main1';S.players.forEach(p=>{p.life=40;Z(p.id,'graveyard').length=0;Z(p.id,'hand').length=0;Z(p.id,'exile').length=0;});render();0`);
  const answer=()=>{for(let g=0;g<6&&h.js(`!!pick?.qs`);g++){const q=h.js(`pick.qs[pick.i]`);const v=q.opts?q.opts.slice(0,q.pickN||1).map(o=>o[0]):(q.a?q.a[0][0]:'y');h.js(`answer(${JSON.stringify(v)})`);}};
  const run=()=>{for(let g=0;g<8&&h.js(`!!(S.pending.length||S.stack.length)`);g++){h.js(`if(S.pending.length)pushPending();render();0`);answer();h.js(`if(S.stack.length)resolveTop();render();0`);answer();}};
  reset();
  // Scroll of Fate : manifester une carte de la main, puis retournement par mue ou par coût de mana (701.40c)
  const sc=await h.add('Scroll of Fate','battlefield','p1');await h.add('Akroma, Angel of Fury','hand','p1');
  h.js(`openCheck(null,null,'ability','${sc}',0);render();doStack();0`);run();
  h.log('manifeste :',h.js(`S.perms.filter(p=>p.faceDown).map(p=>{const o=compute(S).X.objs[p.uid];return p.card.name+' '+o.p+'/'+o.t+' mue '+p.turnUp?.mana+' mana '+p.turnUp?.alt}).join(',')+' ; main '+Z('p1','hand').length`));
  for(let i=0;i<8;i++)await h.add('Mountain','battlefield','p1');
  h.js(`{const p=S.perms.find(p=>p.faceDown);openCheck(p.card,'p1','special',p.uid,-3,null);}0`);
  h.js(`doStack();render();0`);h.log('retournement par coût de mana :',h.js(`S.perms.filter(p=>p.card.name.startsWith('Akroma')).map(p=>p.card.name+' cachée '+!!p.faceDown).join(',')`));
  // Scourge of the Skyclaves : P/E = 20 - plus haut total ; kické : chacun perd la moitié, arrondie au supérieur
  reset();h.js(`S.players[0].life=31;S.players[1].life=8;render();0`);
  const sid=await h.add('Scourge of the Skyclaves','hand','p1');
  h.js(`openCheck(Z('p1','hand')[0].card,'p1','cast',null,null,'${sid}');pick.kicked=true;render();doStack();0`);run();
  h.log('PV',h.js(`S.players.slice(0,2).map(p=>p.life).join('/')`),'Scourge',h.js(`(()=>{const p=S.perms.find(p=>p.card.name.startsWith('Scourge'));if(!p)return 'absent';const o=compute(S).X.objs[p.uid];return o.p+'/'+o.t})()`),h.js(`S.players.map(p=>p.life).join('/')`));
  // Scarlet Spider : lancé avec la toile en renvoyant un Serra Angel (VM 5)
  reset();
  const an=await h.add('Serra Angel','battlefield','p1');h.js(`S.perms.find(p=>p.uid==='${an}').tapped=true;render();0`);
  const sp=await h.add('Scarlet Spider, Ben Reilly','hand','p1');
  h.js(`openCheck(Z('p1','hand')[0].card,'p1','cast',null,null,'${sp}');pick.way=0;pick.xs=[['${an}']];render();doStack();0`);run();
  h.log('toile',h.js(`S.perms.map(p=>p.card.name+' '+(p.counters.p1p1||p.counters['+1/+1']||0)).join(',')+' ; main '+Z('p1','hand').map(e=>e.card.name)`));
  reset();const sp2=await h.add('Scarlet Spider, Ben Reilly','hand','p1');
  h.js(`openCheck(Z('p1','hand')[0].card,'p1','cast',null,null,'${sp2}');render();doStack();0`);run();
  h.log('normal',h.js(`S.perms.map(p=>p.card.name+' '+JSON.stringify(p.counters)).join(',')`));
  // Scalelord Reckoner : un adversaire cible un Dragon, on détruit un non-terrain de CE joueur seulement
  reset();
  const rk=await h.add('Scalelord Reckoner','battlefield','p1');await h.add('Grizzly Bears','battlefield','p1');
  await h.add('Serra Angel','battlefield','p2');await h.add('Forest','battlefield','p2');await h.add('Hill Giant','battlefield','p3');
  const bolt=await h.add('Lightning Bolt','hand','p2');
  h.js(`S.active='p2';openCheck(Z('p2','hand')[0].card,'p2','cast',null,null,'${bolt}');pick.sel={'0':['${rk}']};render();doStack();pushPending();render();0`);
  h.log('pile',h.js(`JSON.stringify(S.stack.map(x=>[x.name,(x.units?.[0]?.targets||[]).map(t=>tname(t,compute(S).X))]))`));answer();h.js(`resolveTop();render();0`);answer();
  h.log('après',h.js(`S.perms.map(p=>p.controller+':'+p.card.name).sort().join(', ')`));
};
