// The Eternal Wanderer : -4 (chaque joueur sacrifie ses créatures non choisies) et +1 (retour à la fin du tour du propriétaire).
module.exports=async(W,h)=>{
  const ab=async(w,i,tg)=>{h.js(`openCheck(null,null,'ability','${w}',${i});pick.sel=${JSON.stringify(tg?{'0':[tg]}:{})};render();doStack();0`);h.js(`resolveTop();0`);
    for(let k=0;k<12&&h.js(`!!pick`);k++){const q=h.js(`pick.qs[pick.i]`);h.js(`answer(${JSON.stringify(q.opts?[q.opts[0][0]]:'yes')})`);}};
  const names=p=>h.js(`S.perms.filter(x=>x.controller==='${p}'&&x.card.types.includes('Creature')).map(x=>x.card.name).sort().join(',')`);
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.delayed=[];S.active='p1';S.phase='main1';0`);
  const w=await h.add('The Eternal Wanderer','battlefield','p1');
  h.js(`S.perms.find(p=>p.uid==='${w}').counters.loyalty=6;0`);
  await h.add('Grizzly Bears','battlefield','p1');await h.add('Runeclaw Bear','battlefield','p1');
  await h.add('Hill Giant','battlefield','p2');await h.add('Grizzly Bears','battlefield','p2');
  await ab(w,2);
  h.log('-4 : loyauté',h.js(`S.perms.find(p=>p.uid==='${w}').counters.loyalty`),'p1 garde',await names('p1'),'; p2 garde',await names('p2'));
  // +1 sur une créature de p2 pendant le tour de p1 : retour au prochain pas de fin de p2
  h.js(`S.perms.find(p=>p.uid==='${w}').pwUsed=0;0`);
  const t=h.js(`S.perms.find(p=>p.controller==='p2'&&p.card.types.includes('Creature')).uid`);
  await ab(w,0,t);
  h.log('+1 : exilée, délai créé',h.js(`S.delayed.length`),'sur le champ',h.js(`S.perms.some(p=>p.uid==='${t}')`));
  h.js(`fireDelayed('end');0`);h.js(`pushPending();for(let i=0;i<5&&S.stack.length;i++)resolveTop();0`);
  h.log(' fin de tour de p1 : retour',h.js(`S.perms.filter(p=>p.controller==='p2'&&p.card.types.includes('Creature')).length`),'créature(s) p2 ; délai restant',h.js(`S.delayed.length`));
  h.js(`S.active='p2';fireDelayed('end');pushPending();for(let i=0;i<5&&S.stack.length;i++)resolveTop();0`);
  h.log(' fin de tour de p2 : créatures p2',h.js(`S.perms.filter(p=>p.controller==='p2'&&p.card.types.includes('Creature')).length`),'délai restant',h.js(`S.delayed.length`));
};
