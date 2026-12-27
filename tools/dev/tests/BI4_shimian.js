// Recherche par nom : des copies peuvent rester en main et en bibliothèque, pas au cimetière (701.23b)
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='main1';S.players.forEach(p=>['hand','library','graveyard','exile'].forEach(z=>Z(p.id,z).splice(0)));0`);
  const run=async(nom,cible)=>{
    h.js(`['hand','library','graveyard','exile'].forEach(z=>Z('p2',z).splice(0));S.stack=[];0`);
    for(const z of ['graveyard','hand','hand','library','library'])await h.add('Grizzly Bears',z,'p2');
    await h.add('Forest','library','p2');
    const id=await h.add(nom,'hand','p1');
    h.js(`const l=locate('${id}');openCheck(l.e.card,'p1','cast',null,null,'${id}');${cible}doStack();resolveTop({});
      let n=0;while(pick&&pick.done&&n++<8){const A=Object.assign({},pick.A);for(const q of pick.qs){const o=(q.opts||[]).map(x=>x[0]).filter(x=>x!=='__nosearch');A[q.key]=q.pickN?(q.pickMin?o.slice(0,q.pickN):[]):(q.a?q.a[0][0]:o[0]);}const d=pick.done;pick=null;d(A);}render();0`);
    const c=z=>h.js(`Z('p2','${z}').filter(e=>e.card.name==='Grizzly Bears').length`);
    h.log(nom,': exil',c('exile'),'main',c('hand'),'bibliothèque',c('library'),'cimetière',c('graveyard'));
  };
  const bear=await h.add('Grizzly Bears','battlefield','p2');
  await run('Eradicate',`pick.sel={'0':['${bear}']};`);
  // Shimian Specter : déclencheur de dégâts de combat, même action zoneAll
  h.js(`['hand','library','graveyard','exile'].forEach(z=>Z('p2',z).splice(0));S.stack=[];0`);
  for(const z of ['graveyard','hand','library'])await h.add('Grizzly Bears',z,'p2');
  const sp=await h.add('Shimian Specter','battlefield','p1');
  h.js(`window.__q=[];S.pending=[];pick=null;emit({type:'damage',uid:'${sp}',src:'${sp}',target:'P:p2',toPlayer:'p2',combat:true,amount:2,n:2});pushPending();resolveTop({});
    let n=0;while(pick&&pick.done&&n++<8){const A=Object.assign({},pick.A);for(const q of pick.qs){const o=(q.opts||[]).map(x=>x[0]);const zn=String(q.key).startsWith('zn:');if(zn)window.__q.push('min '+q.pickMin+' choix '+o.length);A[q.key]=zn?[]:(q.pickN?o.slice(0,q.pickN):(q.a?q.a[0][0]:o[0]));}const d=pick.done;pick=null;d(A);}render();0`);
  h.log('Shimian questions :',h.js(`window.__q.join(' | ')`),'; exil :',h.js(`Z('p2','exile').length`),'; main :',h.js(`Z('p2','hand').length`),'; bibliothèque :',h.js(`Z('p2','library').filter(e=>e.card.name==='Grizzly Bears').length`));
};
