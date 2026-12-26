// Déclenchement pendant le nettoyage : priorité, puis nouvelle étape de nettoyage (514.3a).
module.exports=async(W,h)=>{
  const clr=()=>h.js(`S.perms=[];S.stack=[];S.pending=[];S.players.forEach(p=>{for(const z of ['hand','graveyard','library','exile'])Z(p.id,z).length=0});0`);
  const run=`for(let i=0;i<8&&(S.stack.length||S.pending.length);i++){pushPending();if(S.stack.length)resolveTop();}`;
  clr();await h.add('Rielle, the Everwise');for(let i=0;i<20;i++)await h.add('Forest','library');for(let i=0;i<9;i++)await h.add('Forest','hand');
  const st=()=>h.js(`'tour '+S.turn+' '+S.phase+' main='+Z('p1','hand').length`);
  h.js(`S.turn=3;S.ts={lifeGained:{},attackers:0,drawn:{},spells:{}};S.active='p1';enterStep('cleanup');pick.done({hs:Z('p1','hand').slice(0,2).map(e=>e.id)});pick=null;${run};0`);
  h.log('après déclenchement :',st());
  h.js('nextStep(false);0');h.log('nouveau nettoyage :',st(),'choix='+h.js('!!pick'));
  h.js("if(pick){pick.done({hs:Z('p1','hand').slice(0,pick.qs[0].pickN).map(e=>e.id)});pick=null;}"+run+";0");h.log('résolu :',st());
  h.js('nextStep(false);0');if(h.js('S.turn')===3){h.js('nextStep(false);0');}h.log('ensuite :',h.js("'tour '+S.turn+' '+S.phase"));
};
