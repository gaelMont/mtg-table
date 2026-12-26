// Profane Transfusion : échange de PV puis Horreur X/X (X = écart après l'échange) ; échange impossible = aucun changement.
module.exports=async(W,h)=>{
  const run=async(label,a,b,lock)=>{
    h.js(`S.perms=[];S.stack=[];S.pending=[];S.emblems=[];S.active='p1';S.phase='main1';S.players[0].life=${a};S.players[1].life=${b};for(const p of ['p1'])Z(p,'hand').length=0;render();0`);
    if(lock)await h.add(lock,'battlefield','p1');
    const c=await h.add('Profane Transfusion','hand','p1');
    h.js(`openCheck(Z('p1','hand').find(e=>e.id==='${c}').card,'p1','cast',null,null,'${c}');pick.sel={'0':['P:p1','P:p2']};render();doStack();resolveTop();render();0`);
    h.log(label,'PV',h.js(`S.players[0].life+'/'+S.players[1].life`),'jetons',h.js(`S.perms.filter(p=>p.card.token).map(p=>{const o=R.X.objs[p.uid];return o.p+'/'+o.t}).join(',')||'aucun'`));
  };
  await run('10 et 27 :',10,27);
  await run('égaux :',15,15);
  await run('p1 gagne (permis) :',10,27,'Erebos, God of the Dead');
  await run('p2 ne peut pas gagner de vie :',27,10,'Erebos, God of the Dead');
};
