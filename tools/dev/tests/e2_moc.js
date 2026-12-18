// Master of Cruelties : non bloqué, le joueur attaqué passe à 1 PV et la carte n'assigne aucun dégât de combat (119.5, 510.1) ; bloqué : rien ; ne peut attaquer qu'avec lui seul (506.1)
module.exports=async(W,h)=>{
  const mk=async()=>{h.js(`S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='attack';S.combat=null;P_('p1').life=20;P_('p2').life=20;0`);
    const m=await h.add('Master of Cruelties','battlefield','p1');await h.add('Grizzly Bears','battlefield','p1');return m;};
  const life=()=>h.js(`P_('p2').life`);
  const run=async(blk)=>{const m=await mk();const bears=h.js(`S.perms.find(p=>p.controller==='p1'&&p.card.name==='Grizzly Bears').uid`);
    h.js(`for(const p of S.perms)p.sick=false;atkSel={'${m}':'p2'};declareAttackers(true);0`);
    h.js(`pushPending();for(let i=0;i<5&&S.stack.length;i++)resolveTop();0`);
    if(blk){const b=await h.add('Grizzly Bears','battlefield','p2');h.js(`S.phase='block';blkSel={'${b}':'${m}'};declareBlockers(true);0`);}
    else h.js(`S.phase='block';blkSel={};declareBlockers(true);0`);
    h.js(`pushPending();for(let i=0;i<5&&S.stack.length;i++)resolveTop();0`);
    h.log(blk?'bloqué : PV p2':'non bloqué : PV p2',life());
    h.js(`S.phase='damage';dealDamage(true);0`);
    h.js(`pushPending();for(let i=0;i<5&&S.stack.length;i++)resolveTop();0`);
    h.log(' après les dégâts de combat : PV p2',life());
  };
  await run(false);
  await run(true);
  // attaquer seul
  const m=await mk();const bears=h.js(`S.perms.find(p=>p.card.name==='Grizzly Bears').uid`);
  h.js(`for(const p of S.perms)p.sick=false;0`);
  h.log('attaque à deux autorisée ?',h.js(`(()=>{try{atkSel={'${m}':'p2','${bears}':'p2'};return (attackIssues(compute(S).X)||[]).length?'non':'oui';}catch(e){return 'err '+e.message}})()`));
};
