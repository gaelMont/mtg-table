// Amasser avec un doubleur de jetons : deux jetons Armée créés, puis choix d'une seule pour les marqueurs (701.47a, 614.1a)
module.exports=async(W,h)=>{
  const run=async(rep)=>{
    h.js(`S.perms=[];S.stack=[];S.pending=[];pick=null;S.choice=null;S.active='p1';S.phase='main1';0`);
    for(const l of ['Swamp','Mountain','Mountain','Mountain'])await h.add(l,'battlefield','p1');
    for(const r of rep)await h.add(r,'battlefield','p1');
    const u=await h.add('Widespread Brutality','hand','p1');
    h.js(`openCheck(Z('p1','hand').find(e=>e.id==='${u}').card,'p1','cast',null,null,'${u}');render();doStack();resolveTop();0`);
    const q=[];for(let i=0;i<5&&h.js(`!!pick`);i++){const x=h.js(`pick.qs[pick.i]`);q.push(x.opts?x.opts.length+' Armées proposées':'oui/non');h.js(`answer(${JSON.stringify(x.opts?[x.opts[x.opts.length-1][0]]:x.a[0][0])})`);}
    h.log(rep.join(',')||'sans doubleur','|',q.join(';')||'pas de question','|',h.js(`(()=>{render();return S.perms.filter(p=>p.card.sub?.includes('Army')).map(p=>{const o=R.X.objs[p.uid];return o.name+' '+o.p+'/'+o.t+' +1x'+(p.counters['+1/+1']||0)}).join(' , ')||'aucune Armée'})()`));
  };
  await run([]);
  await run(['Anointed Procession']);
  await run(['Doubling Season']);
};
