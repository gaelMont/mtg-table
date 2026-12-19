// O-Kagachi : dégâts de combat à un joueur qui t'a attaqué pendant son dernier tour : exile un permanent non-terrain de ce joueur (603.4, 506.3a)
module.exports=async(W,h)=>{
  const run=async(lbl,last)=>{
    h.js(`S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='attack';S.combat=null;S.atkLast=${JSON.stringify(last)};P_('p1').life=20;P_('p2').life=20;0`);
    const k=await h.add('O-Kagachi, Vengeful Kami','battlefield','p1');
    await h.add('Grizzly Bears','battlefield','p2');await h.add('Forest','battlefield','p2');
    h.js(`for(const p of S.perms)p.sick=false;atkSel={'${k}':'p2'};declareAttackers(true);0`);
    h.js(`pushPending();for(let i=0;i<5&&S.stack.length;i++)resolveTop();0`);
    h.js(`S.phase='block';blkSel={};declareBlockers(true);0`);
    h.js(`pushPending();for(let i=0;i<5&&S.stack.length;i++)resolveTop();0`);
    h.js(`S.phase='damage';dealDamage(true);0`);
    h.js(`pushPending();for(let i=0;i<5&&S.stack.length;i++){if(typeof pick!=='undefined'&&pick){}resolveTop();}0`);
    h.log(lbl,': PV p2',h.js(`P_('p2').life`),'| pile',h.js(`S.stack.length`),'| exil p2',h.js(`Z('p2','exile').map(e=>e.card?.name||e.name).join(',')||'-'`),'| champ p2',h.js(`S.perms.filter(p=>p.controller==='p2').map(p=>p.card.name).join(',')`));
  };
  await run('p2 a attaqué p1 son dernier tour',{p2:['p1']});
  await run('p2 n\'a pas attaqué p1',{p2:[]});
  await run('aucun historique',{});
  // enregistrement en fin de tour
  h.js(`S.active='p2';S.ts={attackedPl:{p2:['p1']}};S.atkLast={};newTurn();0`);
  h.log('historique enregistré :',h.js(`JSON.stringify(S.atkLast.p2)`));
};
