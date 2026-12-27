// Lot AF1 : régénération permanente (614.8), mana réservé aux sorts gardé jusqu'à la fin du tour, permissions sur des cartes mémorisées.
module.exports=async(W,h)=>{
  const reset=()=>h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.emblems=[];S.delayed=[];S.ts={};S.mpool={};S.combat=null;for(const p of S.players){for(const z of Object.keys(p.zones))p.zones[z]=[];p.life=40;}pick=null;toast='';S.active='p1';S.phase='main1';0`);
  const Q=[];const auto=async()=>{for(let g=0;g<40&&h.js(`!!pick&&pick.mode==='choice'`);g++){const q=h.js(`pick.qs[pick.i]`);Q.push(q);h.js(`answer(${JSON.stringify(q.split?Array.from({length:q.total},(_,i)=>q.split[i%q.split.length]):q.pickN?q.opts.slice(0,q.pickN).map(o=>o[0]):[q.a[g%q.a.length][0]])})`);}};
  // chevalier
  reset();const k=await h.add('Knight of the Holy Nimbus');
  h.log(h.js(`destroyPerm('${k}',compute(S).X)`),h.js(`destroyPerm('${k}',compute(S).X)`));
  h.js(`S.perms[0].damage=5;applySBA();0`);h.log('blessures mortelles :',h.js(`S.perms.length+' permanent, '+(S.perms[0]?.damage)+' blessure, engagé '+S.perms[0]?.tapped`));
  h.log('sans régénération possible :',h.js(`destroyPerm('${k}',compute(S).X,1)`));
  reset();const k2=await h.add('Knight of the Holy Nimbus');
  h.js(`S.emblems.push({id:'mx',name:'t',controller:'p2',ts:S.nextTs++,duration:'eot',turn:S.turn,statics:[{kind:'static',rule:{type:'cantRegen',affects:{all:1,remembered:1}}}],remembered:['${k2}'],triggers:[],reps:[],cards:[]});0`);
  h.log('après {2} adverse :',h.js(`destroyPerm('${k2}',compute(S).X)`));
  // Klauth
  reset();const kl=await h.add('Klauth, Unrivaled Ancient');const b=await h.add('Grizzly Bears');
  h.js(`const C=ensureCombat();C.attackers['${kl}']='P:p2';C.attackers['${b}']='P:p2';S.phase='attack';emit({type:'attacks',uid:'${kl}',player:'p2',defender:'P:p2'},compute(S).X);0`);
  h.log('déclenchées :',h.js(`S.pending.length+S.stack.length`));
  h.js(`pushPending();resolveTop();0`);await auto();
  h.log('réserve :',h.js(`poolText('p1')`));
  h.log('sort :',h.js(`catOk('spell',{card:{types:['Instant']}})`),'capacité :',h.js(`catOk('spell',{ability:true,card:{}})`));
  h.js(`poolAdd('p1','G','',1);enterStep('main2');0`);h.log('après changement d\'étape :',h.js(`poolText('p1')`));
  h.js(`(()=>{const P=poolOf('p1');P['W|spell']-=2;poolAdd('p1','W','spell',2);enterStep('end');})()`);h.log('dépensé puis nouveau mana :',h.js(`poolText('p1')`));
  h.js(`enterStep('untap');0`);h.log('tour suivant :',h.js(`poolText('p1')||'vide'`));
  // Narfi
  reset();for(const [n,p] of [['Forest','p1'],['Forest','p1'],['Forest','p1'],['Forest','p1'],['Grizzly Bears','p1'],['Island','p2'],['Island','p2'],['Island','p2'],['Island','p2'],['Hill Giant','p2']])await h.add(n,'library',p);
  const g=await h.add('Air Elemental','graveyard','p2');
  const sg=await h.add("King Narfi's Betrayal");
  const run=i=>h.js(`(()=>{const ab=S.perms.find(x=>x.uid==='${sg}').card.abilities[${i}];S.stack=[];S.pending=[{uid:'n${i}',srcUid:'${sg}',srcName:'Narfi',controller:'p1',ab}];pushPending();resolveTop();render();})()`);
  Q.length=0;run(0);await auto();
  h.log('choix chapitre I :',Q.map(q=>q.opts.map(o=>o[1]).join('/')).join(' | '));
  h.log('cimetières :',h.js(`S.players.map(p=>p.id+':'+Z(p.id,'graveyard').map(e=>e.card.name).join('/')+' biblio '+Z(p.id,'library').map(e=>e.card.name).join('/')).join(' ')`));
  h.log('exil :',h.js(`S.players.map(p=>p.id+':'+Z(p.id,'exile').map(e=>e.card.name+(e.exiledWith?'*':'')).join('/')).join(' ')`));
  run(1);await auto();
  const perm=()=>h.js(`(()=>{R=compute(S);return S.players.flatMap(p=>Z(p.id,'exile').map(e=>{const q=permission(e.card,e.id,'exile','p1');return e.card.name+':'+(q?(q.anyMana?'oui, toute couleur':'oui')+(q.foreign?' (adverse)':''):'non');})).join(' ; ')})()`);
  h.log('permissions :',perm());
  h.js(`S.perms=[];0`);h.log('saga partie :',perm());
  // Kethis
  reset();const ke=await h.add('Kethis, the Hidden Hand');
  for(const n of ['Isamaru, Hound of Konda','Urborg, Tomb of Yawgmoth','Thrun, the Last Troll','Grizzly Bears','Yargle, Glutton of Urborg'])await h.add(n,'graveyard','p1');
  h.log('réduction :',h.js(`(()=>{R=compute(S);const c=Z('p1','graveyard')[0].card;return costDelta({kind:'cast',player:'p1',card:{...c,cost:'{2}{W}'},sel:{}}).d})()`));
  h.js(`(()=>{const c=S.perms[0].card;const a=c.activations[0];S.stack=[];S.pending=[{uid:'kk',srcUid:'${ke}',srcName:'Kethis',controller:'p1',ab:{kind:'triggered',text:a.label,do:a.actions}}];pushPending();resolveTop();render();})()`);await auto();
  const gy=()=>h.js(`(()=>{R=compute(S);return Z('p1','graveyard').map(e=>e.card.name.split(',')[0]+':'+(permission(e.card,e.id,'graveyard','p1')?'oui':'non')).join(' ; ')})()`);
  h.log(gy());
  h.js(`(()=>{const e=Z('p1','graveyard')[0];const l=takeCard(e.id);putCard('p1','graveyard',l.e);})()`);h.log('revenue au cimetière :',gy());
};
