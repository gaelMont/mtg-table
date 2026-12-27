// Cho-Manno (prévention), Chef's Kiss (contrôle + copie + cibles au hasard), Chaotic Transformation (exil puis révélations)
module.exports=async(W,h)=>{
  const reset=()=>h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.emblems=[];for(const p of S.players){for(const z of Object.keys(p.zones))p.zones[z]=[];p.life=40;}S.active='p1';S.phase='main1';shuffleLib=function(){};0`);
  const cast=(name,tg,pid)=>h.js(`(()=>{const e=Z('${pid}','hand').find(x=>x.card.name===${JSON.stringify(name)});takeCard(e.id);const sp=e.card.spell;const us=(sp.units||[sp]).map((u,i)=>({...unitOf(u,u.label||''),targets:(${JSON.stringify(tg)}[i]||[]),targets2:[]}));S.stack.push({uid:'s'+(S.nextId++),kind:'spell',name:e.card.name,text:e.card.oracle,card:e.card,controller:'${pid}',owner:'${pid}',src:srcOfCard(e.card,'${pid}'),srcUid:null,perm:null,units:us,params:{},forced:false,thisAb:null});})();0`);
  const top=()=>h.js(`resolveTop();let g=0;while(pick&&g++<9){const q=pick.qs[pick.i];answer(q.pickN?q.opts.slice(0,q.pickN).map(o=>o[0]):[(q.a||q.opts)[0][0]]);}0`);
  reset();const cm=await h.add('Cho-Manno, Revolutionary','battlefield','p1');await h.add('Lightning Bolt','hand','p2');
  cast('Lightning Bolt',[[cm]],'p2');top();
  h.log('cho-manno blessures',h.js(`S.perms.find(p=>p.uid==='${cm}').damage`),'en jeu',h.js(`S.perms.length`));
  reset();const bear=await h.add('Grizzly Bears','battlefield','p1');await h.add('Lightning Bolt','hand','p2');await h.add("Chef's Kiss",'hand','p1');
  cast('Lightning Bolt',[[bear]],'p2');const bolt=h.js(`S.stack[0].uid`);
  h.log('filtre',h.js(`[legalAny('S:${bolt}',{stack:true,kinds:['spell'],singlePP:1},{controller:'p1',colors:[],types:['Instant'],sub:[],kws:[]},compute(S).X,'x').ok].join()`));
  cast("Chef's Kiss",[['S:'+bolt]],'p1');top();
  h.log('pile',h.js(`S.stack.map(s=>s.controller+':'+s.units[0].targets.map(t=>t==='P:p1'?'moi':t==='${bear}'?'mon ours':'adverse').join()).join(' / ')`));
  reset();const b2=await h.add('Grizzly Bears','battlefield','p2');const sol=await h.add('Sol Ring','battlefield','p1');const fo=await h.add('Forest','battlefield','p1');
  for(const n of ['Island','Llanowar Elves','Lightning Bolt','Short Sword'])await h.add(n,'library','p1');
  for(const n of ['Forest','Elvish Mystic','Mountain'])await h.add(n,'library','p2');
  await h.add('Chaotic Transformation','hand','p1');
  cast('Chaotic Transformation',[[sol],[b2],[],[],[fo]],'p1');top();
  h.log('jeu',h.js(`S.perms.map(p=>p.controller+':'+p.card.name).sort().join(', ')`));
  h.log('exil',h.js(`S.players.map(p=>Z(p.id,'exile').map(e=>e.card.name).join()).join(' / ')`),'; biblio',h.js(`S.players.map(p=>Z(p.id,'library').length).join(' / ')`));
  h.js(`S.stack=[];0`);await h.add('Chaotic Transformation','hand','p1');const n0=h.js(`S.perms.length`);cast('Chaotic Transformation',[],'p1');top();
  h.log('sans cible : permanents inchangés',h.js(`S.perms.length`)===n0,'; pile',h.js(`S.stack.length`));
  await h.add('Chaotic Transformation','hand','p1');h.js(`openCheck(Z('p1','hand').find(x=>x.card.name==='Chaotic Transformation').card,'p1','cast',null,null,Z('p1','hand').find(x=>x.card.name==='Chaotic Transformation').id);0`);
  h.log('lancement : emplacements',h.js(`pick&&pick.units.map(u=>(u.tfilter?.types||['-'])[0]+':'+u.minT).join(' ')`));
};
