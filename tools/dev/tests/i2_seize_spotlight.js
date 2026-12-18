// Seize the Spotlight : chaque adversaire choisit gloire ou fortune ; gloire = contrôle d'une de ses créatures (choisie par le lanceur), dégagée et hâtive ; fortune = pioche et Trésor.
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.delayed=[];S.active='p1';S.phase='main1';0`);
  const a=await h.add('Grizzly Bears','battlefield','p2');
  const b=await h.add('Hill Giant','battlefield','p2');
  h.js(`S.perms.forEach(p=>p.tapped=true);0`);
  const lib0=h.js(`Z('p1','hand').length`);
  const run=async(pickIdx,creat)=>{
    await h.add('Seize the Spotlight','hand','p1');
    h.js(`render();const e=Z('p1','hand').find(x=>x.card.name==="Seize the Spotlight");const uid='s'+(S.nextId++);S.stack.push({uid,kind:'spell',name:e.card.name,text:e.card.oracle,card:e.card,controller:'p1',src:{...e,controller:'p1',colors:e.card.colors||[],types:e.card.types||[],kws:[]},srcUid:null,perm:null,units:[{...unitOf(e.card.spell,''),targets:[],targets2:[]}],params:{},forced:false,thisAb:null});emit({type:'cast',player:'p1',card:e.card,stackUid:uid});pushPending();resolveTop();0`);
    let g=0;while(h.js(`!!pick`)&&g++<6){const q=h.js(`pick.qs[pick.i]`);h.log('question :',q.q.slice(0,60));const o=(q.a||q.opts);const v=q.a?o[pickIdx][0]:creat;h.js(`answer(${JSON.stringify(q.a?v:[v])})`);}
  };
  const st=()=>h.js(`S.perms.map(p=>{const o=compute(S).X.objs[p.uid];return p.card.name+' ctl:'+o.controller+(p.tapped?' engagé':' dégagé')+((o.kws||[]).includes('haste')||o.abilities.some(x=>x.name==='Haste')?' hâte':'')}).sort().join(' | ')`);
  const hand=()=>h.js(`Z('p1','hand').map(x=>x.card.name).length`);
  await run(0,b);
  h.log('gloire :',st());
  await h.add('Plains','library','p1');const hand1=hand();
  await run(1);
  h.log('fortune : variation de la main (sort lancé, pioche)',hand()-hand1,'permanents',h.js(`S.perms.filter(p=>p.controller==='p1').map(p=>p.card.name).sort().join(',')`));
};
