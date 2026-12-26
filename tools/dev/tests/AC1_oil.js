// Midnight Oil : taille maximale de main égale aux marqueurs heure (402.2), pioche et retrait à l'étape de pioche.
module.exports=async(W,h)=>{
  h.js(`pick=null;S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='upkeep';render();0`);
  const u=await h.add('Midnight Oil');
  const info=()=>h.js(`(S.perms.find(p=>p.uid==='${u}').counters.hour||0)+' marqueurs, max '+playerRule('maxHand','p1')+', autre joueur '+playerRule('maxHand','p2')`);
  h.log(info());
  const lib=await h.add('Grizzly Bears','library','p1');for(let i=0;i<20;i++)await h.add('Forest','library','p1');
  const turn=()=>{h.js(`S.pending=[];emit({type:'step',step:'draw',player:'p1'},compute(S).X);pushPending();resolveTop();render();0`);h.log('pioche',info(),'| main',h.js(`Z('p1','hand').length`),'PV',h.js(`S.players[0].life`));};
  for(let i=0;i<5;i++)turn();
  h.js(`S.pending=[];S.phase='end';enterStep('cleanup');render();0`);
  h.log('nettoyage',h.js(`pick&&pick.qs[0].q`));
  h.js(`const q=pick.qs[0];const d=pick.done;pick=null;d({hs:q.opts.slice(0,q.pickN).map(o=>o[0])});render();0`);
  h.log('déclenchements de défausse',h.js(`S.pending.length`));
  for(let g=0;g<20&&h.js(`!!(S.pending.length||S.stack.length)`);g++)h.js(`if(S.pending.length)pushPending();else resolveTop();render();0`);
  h.log('après : main',h.js(`Z('p1','hand').length`),'PV',h.js(`S.players[0].life`),'nouveau nettoyage',h.js(`!!S.cuAgain`));
};
