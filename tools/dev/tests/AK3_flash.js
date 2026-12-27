// Flash : créature mise sur le champ de bataille, sacrifiée sauf paiement de son coût réduit de {2}
module.exports=async(W,h)=>{
  const run=async(label,crea,mana,ans)=>{
    h.js(`S.perms=[];S.stack=[];S.active='p1';S.phase='main1';S.pending=[];for(const p of S.players){Z(p.id,'hand').length=0;Z(p.id,'graveyard').length=0;}S.pools={};0`);
    const f=await h.add('Flash','hand','p1');await h.add(crea,'hand','p1');
    h.js(`poolAdd('p1','U','',2);openCheck(Z('p1','hand').find(e=>e.id==='${f}').card,'p1','cast',null,null,'${f}');render();doStack();0`);
    for(const [s,n] of mana)h.js(`poolAdd('p1','${s}','',${n});0`);
    const qs=[];h.js(`resolveTop();0`);
    for(let i=0;i<5&&h.js(`!!(pick&&pick.mode==='choice')`);i++){const q=h.js(`JSON.stringify(pick.qs[pick.i])`);const Q=JSON.parse(q);const sum=/payer/.test(Q.q);qs.push(sum?Q.q.replace(/^.*?: /,''):'choix créature');h.js(sum?`answer(['${ans}'])`:`answer([pick.qs[pick.i].opts[0][0]])`);}
    h.log(label,'|',qs.join(' / '),'| BF:',h.js(`S.perms.map(p=>p.card.name).join(',')`),'| cim:',h.js(`Z('p1','graveyard').map(e=>e.card.name).sort().join(',')`));
  };
  await run('paie {G}','Grizzly Bears',[['G',1]],'yes');
  await run('refuse','Grizzly Bears',[['G',1]],'no');
  await run('sans mana','Grizzly Bears',[],'yes');
  await run('générique réduit','Serra Angel',[['W',2],['C',1]],'yes');
  await run('coût {0}','Memnite',[],'yes');
  await run('sans coût de mana','Dryad Arbor',[['G',3]],'yes');
};
