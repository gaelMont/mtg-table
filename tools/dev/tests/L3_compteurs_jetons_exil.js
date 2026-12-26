// Vivien, Monsters' Advocate / Visions of Phyrexia / Vish Kal : choix de marqueur, « joué depuis l'exil », retrait de tous les marqueurs
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.emblems=[];S.delayed=[];S.active='p1';S.phase='main1';S.ts={lifeGained:{},attackers:0,drawn:{},spells:{}};0`);
  const vv=await h.add("Vivien, Monsters' Advocate");
  h.js(`(()=>{const p=S.perms.find(x=>x.uid==='${vv}');const e=p.card.activations[0];S.stack.push({uid:'s'+(S.nextId++),kind:'ability',name:p.card.name,text:e.label,card:p.card,controller:'p1',src:p,srcUid:p.uid,units:[{...unitOf(e,''),targets:[],targets2:[]}],params:{}});render();resolveTop();})()`);
  h.log('Vivien question',h.js(`pick&&pick.mode==='choice'?pick.qs.map(q=>(q.a||q.opts).map(x=>x[0]).join('/')).join(' ; '):'aucune'`));
  h.js(`(()=>{const A={};for(const q of pick.qs)A[q.key]='Reach';pick=null;resolveTop(A);})()`);
  h.log('Bête',h.js(`S.perms.filter(p=>p.card.name==='Beast').map(p=>JSON.stringify(p.counters)+' portée='+compute(S).X.objs[p.uid].abilities.some(a=>a.name==='Reach')).join(',')`));
  // Vish Kal
  const vk=await h.add('Vish Kal, Blood Arbiter'),bear=await h.add('Grizzly Bears','battlefield','p2'),wurm=await h.add('Craw Wurm','battlefield','p2');
  const act=(tg)=>h.js(`(()=>{const p=S.perms.find(x=>x.uid==='${vk}');const e=p.card.activations[1];const pk={player:'p1',srcUid:p.uid,act:e,xs:[],card:p.card,kind:'act'};const r=payXCosts(pk,compute(S).X);S.stack.push({uid:'s'+(S.nextId++),kind:'ability',name:p.card.name,text:e.label,card:p.card,controller:'p1',src:p,srcUid:p.uid,units:[{...unitOf(e,''),targets:['${tg}'],targets2:[]}],params:{_cost:r.cv}});render();resolveTop();return r.cv.removed;})()`);
  const pt=u=>h.js(`(()=>{const o=compute(S).X.objs['${u}'];return o?o.p+'/'+o.t:'parti'})()`);
  h.js(`S.perms.find(p=>p.uid==='${vk}').counters['+1/+1']=3;render();0`);
  h.log('Vish Kal avant',pt(vk),pt(wurm));
  h.log('retirés',act(wurm),'après',pt(vk),pt(wurm));
  h.log('sans marqueur, retirés',act(bear),pt(bear));
  // Visions of Phyrexia
  await h.add('Visions of Phyrexia');
  const trig=()=>h.js(`(()=>{S.pending=[];const ab=S.perms.find(p=>p.card.name==='Visions of Phyrexia').card.abilities[1];return cond(ab.if,compute(S).X,{controller:'p1'})})()`);
  h.log('rien joué depuis l exil : condition',trig());
  const f=await h.add('Forest','hand');h.js(`S.ts.exileLands={p1:1};0`);h.log('terrain de l exil :',trig());
  h.js(`S.ts.exileLands={};((S.ts.castL??={}).p1??=[]).push({castFrom:'exile',types:[]});0`);h.log('sort de l exil :',trig());
  h.js(`S.ts.castL={p1:[{castFrom:'hand',types:[]}],p2:[{castFrom:'exile',types:[]}]};0`);h.log('sort de la main, adversaire de l exil :',trig());
  const cat=h.js(`textCat(TOKENS?.['tk:c_a_powerstone']?.oracle||"{T}: Add {C}. This mana can't be spent to cast a nonartifact spell.")`);
  h.log('pierre de puissance',cat,h.js(`[catOk('powerstone',{card:{types:['Creature']}}),catOk('powerstone',{card:{types:['Artifact']}}),catOk('powerstone',{ability:1,card:{types:['Creature']}})].join(',')`));
};
const base=module.exports;
module.exports=async(W,h)=>{await base(W,h);
  // terrain réellement joué depuis l'exil, puis déclenchement de fin d'étape
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.ts={lifeGained:{},attackers:0,drawn:{},spells:{}};S.landsPlayed=0;0`);
  const f=await h.add('Forest','exile');
  h.js(`pick={kind:'land',from:'${f}',card:locate('${f}').e.card,player:'p1',valid:true};doStack();0`);
  h.log('terrain joué depuis l exil, compte',h.js(`ev({playedFromExile:1},compute(S).X,{controller:'p1'})`));
  // Vivien -2 : la prochaine créature lancée cherche une créature de valeur de mana inférieure, une seule fois
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.delayed=[];0`);
  const vv=await h.add("Vivien, Monsters' Advocate");
  h.js(`(()=>{const p=S.perms.find(x=>x.uid==='${vv}');const e=p.card.activations[1];S.stack.push({uid:'s'+(S.nextId++),kind:'ability',name:p.card.name,text:e.label,card:p.card,controller:'p1',src:p,srcUid:p.uid,units:[{...unitOf(e,''),targets:[],targets2:[]}],params:{}});render();resolveTop();})()`);
  const cast=()=>h.jsa(`const c=clone(await dbCard('Craw Wurm'));S.pending=[];emit({type:'cast',card:c,player:'p1',spellMv:c.mv},compute(S).X);const n=S.pending.length;S.pending=[];return n;`);
  h.log('créature lancée : déclenchements',await cast(),'puis',await cast());
};
