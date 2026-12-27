// Knights of the Black Rose : un adversaire devient le monarque alors que tu l'étais au début du tour (« becameMonarch »)
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.emblems=[];S.active='p1';S.phase='main1';S.monarch=null;S.monarchStart=null;while(S.players.length<3){const q=clone(S.players[1]);q.id='p'+(S.players.length+1);q.name='Joueur '+(S.players.length+1);S.players.push(q);}0`);
  const k=await h.add('Knights of the Black Rose');
  const pv=()=>h.js(`S.players.map(p=>p.life??40).join('/')`);
  const flush=()=>{const n=h.js(`S.pending.length`);if(n)h.js(`pushPending();while(S.stack.length)resolveTop();0`);return n;};
  h.js(`R.X=compute(S).X;emit({type:'etb',uid:'${k}'});0`);flush();h.log('arrivée, monarque',h.js(`S.monarch`));
  const give=p=>h.js(`R.X=compute(S).X;setMonarch('${p}');0`);
  give('p2');h.log('sans avoir été monarque au début du tour : déclencheurs',flush(),pv());
  h.js(`S.monarch='p1';newTurn();S.pending=[];0`);
  give('p2');h.log('monarque au début du tour, p2 prend la couronne',flush(),pv());
  give('p3');h.log('p3 la reprend à p2',flush(),pv());
  give('p3');h.log('p3 déjà monarque',flush());
  give('p1');h.log('toi',flush(),pv());
  h.js(`S.monarch='p1';S.monarchStart='p1';S.monarch='p2';R.X=compute(S).X;loseGame('p2','test',R.X);0`);h.log('p2 quitte, monarque',h.js(`S.monarch`));
};
