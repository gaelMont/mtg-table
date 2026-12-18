// Vraska, Golgari Queen : +2 « sacrifie un AUTRE permanent, si tu le fais, gagne 1 PV et pioche » (coût Sac avec Other), -3 destruction (MV <= 3).
module.exports=async(W,h)=>{
  const run=(v,i)=>{h.js(`openCheck(null,null,'ability','${v}',${i});pick.sel={};render();doStack();0`);h.js(`resolveTop();0`);
    while(h.js(`!!pick`)){const q=h.js(`pick.qs[pick.i]`);h.js(q.key.startsWith('u:')?`answer('${run.pay}')`:`answer(${JSON.stringify(q.opts?[q.opts[0][0]]:'yes')})`);}};
  const st=()=>h.js(`'PV '+S.players.find(p=>p.id==='p1').life+' main '+Z('p1','hand').length+' perms '+S.perms.filter(q=>q.controller==='p1').map(q=>q.card.name).sort().join(',')`);
  h.js(`S.perms=[];S.stack=[];S.active='p1';S.phase='main1';0`);
  const v=await h.add('Vraska, Golgari Queen','battlefield','p1');
  await h.add('Plains','library','p1');await h.add('Plains','library','p1');
  h.log('A seule : payer est impossible');run.pay='paid';run(v,0);h.log(' ',st());
  h.js(`S.perms.find(p=>p.uid==='${v}').pwUsed=0;0`);
  await h.add('Grizzly Bears','battlefield','p1');
  h.log('B refus de sacrifier');run.pay='notpaid';run(v,0);h.log(' ',st());
  h.js(`S.perms.find(p=>p.uid==='${v}').pwUsed=0;0`);
  h.log('C sacrifie Bears (jamais Vraska)');run.pay='paid';run(v,0);h.log(' ',st());
};
