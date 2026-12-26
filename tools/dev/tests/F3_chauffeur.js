// Boss's Chauffeur : un plus le nombre d'autres créatures contrôlées (614.12), alliance, mort
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.emblems=[];S.delayed=[];S.active='p1';S.phase='main1';S.turn=3;for(const p of S.players)for(const z of ['hand','library','graveyard'])p.zones[z]=[];0`);
  // résout la pile ; f(question) renvoie la réponse
  const run=f=>{h.js(`let g=0;while(S.pending.length&&g++<9)pushPending();if(S.stack.length)resolveTop();0`);for(let g=0;g<12&&h.js(`!!(pick&&pick.mode==='choice')`);g++){const q=h.js(`pick.qs[pick.i]`);const a=f(q);h.log(' ? '+q.q.split('.')[0],'['+(q.opts||q.a||[]).map(o=>o[1]).join(', ')+']');h.js(`answer(${JSON.stringify(a)})`);}};
  const names=(p,z)=>h.js(`Z('${p}','${z}').map(e=>e.card.name).sort().join(', ')`)||'-';
  const bf=p=>h.js(`S.perms.filter(x=>x.controller==='${p}').map(x=>x.card.name+(x.tapped?' (engagé)':'')).sort().join(', ')`)||'-';
  await h.add('Grizzly Bears');await h.add('Grizzly Bears');await h.add('Grizzly Bears','battlefield','p2');
  const u=await h.add("Boss's Chauffeur");
  const n=()=>h.js(`S.perms.find(p=>p.uid==='${u}')?.counters['+1/+1']`);
  h.log('arrive avec',n());
  h.js(`S.pending=[];0`);const b=await h.add('Grizzly Bears');h.js(`emit({type:'etb',uid:'${b}'},compute(S).X);0`);run(()=>[]);
  h.log('après alliance',n());
  h.js(`S.perms.find(p=>p.uid==='${u}').damage=20;applySBA();0`);run(()=>[]);
  h.log('jetons Citizen',h.js(`S.perms.filter(p=>p.card.name.includes('Citizen')&&p.card.token).length`));
};
