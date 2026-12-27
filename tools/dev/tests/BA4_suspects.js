// Suspects d'oracle : Arm-Mounted Anchor, Bombur, Cankerous Thirst, Caravan Vigil, Assimilate, Call of the Death-Dweller, Biblioplex.
module.exports=async(W,h)=>{
  const reset=()=>h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.loop=null;S.ts={};pick=null;for(const p of ['p1','p2']){P_(p).enduring=false;for(const z of ['hand','library','graveyard'])Z(p,z).length=0}0`);
  // les questions reçoivent la réponse selon le préfixe de leur clé ; l'action est rejouée depuis l'état initial
  const run=(n,sel,rep)=>h.jsa(`const c=clone(await dbCard(${JSON.stringify(n)}));const acts=(${sel})(c);const A={};const rep=${JSON.stringify(rep)};const snap=JSON.stringify(S);for(let i=0;i<6;i++){try{return runActions(acts,{controller:'p1',name:c.name,card:c,params:{},remCards:[]},compute(S).X,[],A,'t').join(' ');}catch(e){if(!e.__need)throw e;S=JSON.parse(snap);rebuildEnt();const k=e.__need.key;A[k]=rep[k.split(':')[0]];}}`);
  // défausse : un Pirate suffit
  await reset();await h.add('Siren Stormtamer','hand','p1');await h.add('Opt','hand','p1');for(let i=0;i<3;i++)await h.add('Island','library','p1');
  const pid=h.js(`Z('p1','hand')[0].id`);await run('Arm-Mounted Anchor',`c=>c.abilities.find(a=>a.kind==='triggered').do`,{du:'yes',d:[pid]});
  h.log('Anchor cimetière',h.js(`Z('p1','graveyard').map(e=>e.card.name).join(',')`),'main',h.js(`Z('p1','hand').length`));
  // coût d'équipement réduit avec une carte en main ou moins
  for(const n of [1,3]){await reset();for(let i=0;i<n;i++)await h.add('Opt','hand','p1');h.log('Anchor équipement, main',n,await h.jsa(`const c=clone(await dbCard('Arm-Mounted Anchor'));R.X=compute(S).X;const pk={kind:'ability',act:c.activations[0],card:c,player:'p1',u:null};return String(costOf0(pk))`));}
  for(const oui of ['yes','no']){await reset();await h.add('Island','library','p1');await h.add('Grizzly Bears','battlefield','p1');h.js(`S.ts.died=1;0`);const id=h.js(`Z('p1','library')[0].id`);await run('Caravan Vigil',`c=>c.spell.actions`,{my:oui,z:[id]});h.log('Vigil morbide',oui,'champ',h.js(`S.perms.map(p=>p.card.name).join(',')`),'main',h.js(`Z('p1','hand').map(e=>e.card.name).join(',')`));}
  for(const st of [false,true]){await reset();const u=await h.add('Bombur, Gentle Dreamer','battlefield','p1');h.js(`P_('p1').enduring=${st};S.perms[0].tapped=true;S.active='p2';S.phase='cleanup';S.turnOrder;0`);h.log('Bombur histoire',st,'reste engagé',h.js(`String(!!compute(S).X&&(S.perms[0].card.noUntap&&!(S.perms[0].card.noUntapUnless&&cond(S.perms[0].card.noUntapUnless,compute(S).X,{controller:'p1',src:'${u}'}))))`));}
  await reset();const b=await h.add('Grizzly Bears','battlefield','p2');const g=await h.add('Hill Giant','battlefield','p1');
  await h.jsa(`const c=clone(await dbCard('Cankerous Thirst'));S.stack.push({uid:'ct',kind:'spell',name:c.name,text:c.oracle,card:c,controller:'p1',owner:'p1',perm:null,src:{controller:'p1',colors:c.colors,types:c.types,sub:[],name:c.name,isSpell:true,kws:[]},units:[{...unitOf(c.spell,''),targets:['${b}'],targets2:['${g}']}],params:{colorsSpent:['B','G']},forced:false});resolveTop({'my:a.0.0t.0':'yes','my:a.0.1t.0':'yes'});for(let i=0;i<3&&pick;i++){const q=pick.qs[pick.i];answer('yes');}return 0`);
  h.log('Cankerous',h.js(`['${b}','${g}'].map(u=>{const o=compute(S).X.objs[u];return o?o.name+' '+o.p+'/'+o.t:'-'}).join(', ')`));
  await reset();await h.add('Grizzly Bears','graveyard','p1');await h.add('Hill Giant','graveyard','p1');
  h.log('Death-Dweller ours+géant',h.js(`tcWhy({sumMvMax:3},Z('p1','graveyard').map(e=>'Z:'+e.id),[],[],compute(S).X)?'refusé':'permis'`));
  h.log('Assimilate deux cartes du même joueur',h.js(`tcWhy({diffCtl:1},Z('p1','graveyard').map(e=>'Z:'+e.id),[],[],compute(S).X)?'refusé':'permis'`));
  h.log('Tomekeeper',h.jsa?await h.jsa(`const c=await dbCard('Biblioplex Tomekeeper');return c.abilities[0].modes.map(m=>m.actions[0].on).join(',')`):'');
};
