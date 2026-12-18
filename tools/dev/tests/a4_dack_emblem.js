// Dack Fayden : l'emblème (-6) prend le contrôle des permanents ciblés par les sorts que tu lances (603.2, 613.1b)
module.exports=async(W,h)=>{
  const dk=await h.add('Dack Fayden','battlefield','p1');
  const bear=await h.add('Grizzly Bears','battlefield','p2');
  const gem=await h.add('Sol Ring','battlefield','p2');
  await h.add('Giant Growth','hand','p1');
  const ctl=u=>h.js(`compute(S).X.objs['${u}'].controller`);
  h.log('avant',ctl(bear),ctl(gem));
  // -6 : emblème
  h.js(`const p=S.perms.find(x=>x.uid==='${dk}');p.counters.loyalty=6;const e=p.card.activations[2];S.stack.push({uid:'s'+(S.nextId++),kind:'ability',name:'Dack Fayden : -6',text:e.label,card:p.card,controller:'p1',src:p,srcUid:p.uid,perm:null,units:[{...unitOf(e,''),targets:[],targets2:[]}],params:{},forced:false,thisAb:e});resolveTop();0`);
  h.log('emblèmes',h.js(`S.emblems.map(e=>e.name+' / '+e.controller+' / '+e.triggers.length).join(' ; ')`));
  // sort ciblant un permanent
  const cast=(name,tg)=>h.js(`const e=Z('p1','hand').find(x=>x.card.name==='${name}');const uid='s'+(S.nextId++);S.stack.push({uid,kind:'spell',name:e.card.name,text:e.card.oracle,card:e.card,controller:'p1',src:e,srcUid:null,perm:null,units:[{...unitOf(e.card.spell,''),targets:${JSON.stringify(tg)},targets2:[]}],params:{},forced:false,thisAb:null});emit({type:'cast',player:'p1',card:e.card,stackUid:uid});pushPending();0`);
  cast('Giant Growth',[bear]);
  h.log('pile',h.js(`S.stack.map(t=>t.kind+':'+t.name).join(' | ')`));
  h.js(`resolveTop();0`);
  h.log('après sort ciblant l\'ours',ctl(bear),ctl(gem));
  h.js(`resolveTop();0`);
  h.log('après résolution du sort',ctl(bear));
  // sort qui ne cible qu'un joueur : aucun déclenchement
  await h.add('Lava Spike','hand','p1');
  cast('Lava Spike',['P:p2']);
  h.log('pile (joueur)',h.js(`S.stack.map(t=>t.kind+':'+t.name).join(' | ')`));
  // -2 : prend le contrôle de l'artefact ciblé (définitif)
  const abil=(i,tg)=>h.js(`const p=S.perms.find(x=>x.uid==='${dk}');const e=p.card.activations[${i}];S.stack.push({uid:'s'+(S.nextId++),kind:'ability',name:'Dack Fayden',text:e.label,card:p.card,controller:'p1',src:p,srcUid:p.uid,perm:null,units:[{...unitOf(e,''),targets:${JSON.stringify(tg)},targets2:[]}],params:{},forced:false,thisAb:e});resolveTop();0`);
  const gem2=await h.add('Mana Vault','battlefield','p2');
  abil(1,[gem2]);
  h.log('-2 : Mana Vault',ctl(gem2),h.js(`S.effects.find(e=>e.locked&&e.locked.includes('${gem2}'))?.duration`));
  // +1 : le joueur ciblé pioche deux cartes puis en défausse deux
  for(let i=0;i<4;i++)await h.add('Plains','library','p2');
  const n0=h.js(`Z('p2','hand').length`);
  abil(0,['P:p2']);
  h.log('+1 : bibliothèque',h.js(`Z('p2','library').length`),'cimetière',h.js(`Z('p2','graveyard').length`),'main',n0,h.js(`Z('p2','hand').length`));
};
