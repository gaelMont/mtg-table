// Crafty Cutpurse : les jetons des adversaires sont créés sous ton contrôle ce tour-ci, avant les doubleurs (616.1b) ; armée et fin du tour.
module.exports=async(W,h)=>{
  h.js(`pick=null;S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.emblems=[];S.active='p2';S.phase='main1';render();0`);
  const run=()=>{for(let i=0;i<8&&h.js(`!!(S.pending.length||S.stack.length)`);i++)h.js(`if(S.pending.length)pushPending();else resolveTop();render();0`);};
  const etb=async(n,pid)=>{const u=await h.add(n,'battlefield',pid);h.js(`S.pending=[];emit({type:'etb',uid:'${u}'},compute(S).X);render();0`);run();};
  const toks=()=>h.js(`S.perms.filter(p=>p.card.token).map(p=>p.card.name+' '+p.controller+'/'+p.owner+(p.counters['+1/+1']?' +'+p.counters['+1/+1']:'')).sort().join(' | ')||'aucun'`);
  await h.add('Anointed Procession','battlefield','p2');
  await etb('Crafty Cutpurse','p1');
  await etb('Attended Knight','p2');
  h.log('doubleur adverse ignoré :',toks());
  await h.add('Anointed Procession','battlefield','p1');
  h.js(`S.perms=S.perms.filter(p=>!p.card.token);0`);
  await etb('Attended Knight','p2');
  h.log('ton doubleur s\'applique :',toks());
  h.js(`S.perms=S.perms.filter(p=>!p.card.token&&p.card.name!=='Anointed Procession');0`);
  await etb('Gleaming Overseer','p2');
  h.log('amasser :',toks());
  h.log('journal amasser :',h.js(`JSON.stringify(S).includes('aucun marqueur n')`));
  h.js(`S.perms=S.perms.filter(p=>!p.card.token);S.emblems=S.emblems.filter(e=>e.duration!=='eot');0`);
  await etb('Attended Knight','p2');
  h.log('tour suivant :',toks());
};
