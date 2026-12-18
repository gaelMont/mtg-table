// Master of the Wild Hunt : les loups engagés frappent la cible, qui riposte répartie par son contrôleur (120.3)
module.exports=async(W,h)=>{
  const clr=`for(const q of ['library','graveyard','hand'])for(const p of ['p1','p2'])Z(p,q).splice(0,Z(p,q).length);S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='main1';0`;
  const bf=p=>h.js(`S.perms.filter(q=>q.controller==='${p}').map(q=>q.card.name+(q.tapped?'(T)':'')+(q.damage?'['+q.damage+']':'')).sort().join(', ')`);
  async function run(label,wolves,tgtName,give){
    await h.js(clr);
    const m=await h.add('Master of the Wild Hunt','battlefield','p1');
    for(const w of wolves)await h.add(w,'battlefield','p1');
    const t=await h.add(tgtName,'battlefield','p2');
    await h.js(`S.perms.forEach(p=>p.sick=false);0`);
    await h.js(`openCheck(null,null,'ability','${m}',0);pick.sel={'0':['${t}']};render();doStack();0`);
    await h.js(`resolveTop();0`);
    let g=0;
    while(await h.js(`!!pick`)&&g++<5){
      const q=await h.js(`pick.qs[pick.i].q`);h.log(' question',JSON.stringify(await h.js(`pick.qs[pick.i].key+'|'+pick.qs.length`)),(q.match(/répartit.*/)||[''])[0].slice(0,110));
      const nm=(q.match(/pour (.+?) \(n°/)||[])[1];
      await h.js(`answer('${give[nm]??0}')`);
    }
    h.log(label,'p1',await bf('p1'));h.log(label,'p2',await bf('p2'));
  }
  await run('A deux loups',['Lone Wolf','Watchwolf'],'Hill Giant',{'Lone Wolf':2,'Watchwolf':1});
  await run('B un seul loup',['Lone Wolf'],'Hill Giant',{});
  await run('C aucun loup',[],'Hill Giant',{});
};
