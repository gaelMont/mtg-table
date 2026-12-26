// Quintorius, Loremaster : exil lié + Esprit à l'étape de fin, lancement gratuit, sort mis au-dessous de la bibliothèque (résolu ou contré).
module.exports=async(W,h)=>{
  const fresh=()=>h.js(`S.perms=[];S.stack=[];S.pending=[];S.emblems=[];S.active='p1';S.phase='main1';for(const p of S.players){Z(p.id,'graveyard').length=0;Z(p.id,'exile').length=0;Z(p.id,'hand').length=0;p.life=40;}0`);
  const run=()=>h.js(`for(let i=0;i<8;i++){pushPending();if(S.pending.length&&!pick){const t=S.pending[0];}if(pick){answer([pick.qs[pick.i].opts[0][0]]);continue;}if(S.stack.length)resolveTop();}0`);
  const zones=()=>h.js(`['graveyard','exile'].map(z=>z+':'+Z('p1',z).map(e=>e.card.name).join(',')).join(' ')+' | dessous:'+(Z('p1','library').slice(-1)[0]?.card.name||'-')`);
  const go=async(name)=>{fresh();const q=await h.add('Quintorius, Loremaster');const c=await h.add(name,'graveyard');
    h.js(`S.turn=(S.turn||1)+1;S.phase='main2';enterStep('end');pushPending();0`);
    h.js(`if(S.pending[0]){S.pending[0].sel=['Z:${c}'];pushPending();}resolveTop();render();0`);
    h.log('étape de fin',zones(),'Esprits',h.js(`S.perms.filter(p=>p.card.name.includes('Spirit')).length`));
    const ex=h.js(`Z('p1','exile')[0].id`);h.js(`S.phase='main1';S.pending=[];0`);
    const sp=h.js(`S.perms.find(p=>p.card.name.includes('Spirit')).uid`);
    h.js(`S.players.find(p=>p.id==='p1').pool={W:2,U:0,B:0,R:2,G:0,C:0};openCheck(null,null,'ability','${q}',0);pick.sel={'0':['Z:${ex}']};pick.xs=[['${sp}']];render();doStack();0`);
    h.js(`resolveTop();render();0`);
    h.log(' activée : Esprits',h.js(`S.perms.filter(p=>p.card.name.includes('Spirit')).length`),'permission gratuite',h.js(`permission(Z('p1','exile')[0].card,'${ex}','exile','p1')?.free`));
    return ex;};
  const cast=(ex,tg)=>h.js(`openCheck(Z('p1','exile').find(e=>e.id==='${ex}').card,'p1','cast',null,null,'${ex}');pick.sel=${JSON.stringify(tg?{'0':[tg]}:{})};S.players.find(p=>p.id==='p1').pool={W:0,U:0,B:0,R:0,G:0,C:0};render();doStack();0`);
  let ex=await go('Lightning Bolt');cast(ex,'P:p2');h.js(`resolveTop();render();0`);h.log('éphémère résolu',zones(),'PV p2',h.js(`S.players[1].life`));
  ex=await go('Sol Ring');cast(ex);h.js(`logm(counterObj(S.stack[S.stack.length-1].uid,undefined,'p2'));0`);h.log('artefact contré',zones());
  ex=await go('Sol Ring');cast(ex);h.js(`resolveTop();render();0`);h.log('artefact résolu',zones(),'sur le champ',h.js(`S.perms.some(p=>p.card.name==='Sol Ring')`));
};
