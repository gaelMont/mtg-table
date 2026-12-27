// Wave of Vitriol : tous les joueurs choisissent (APNAP) puis les terrains arrivent en même temps (101.4, 603.6a).
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.active='p1';for(const p of S.players)for(const z of ['hand','graveyard','library'])Z(p.id,z).length=0;0`);
  await h.add('Forest','library','p1');await h.add('Island','library','p2');
  await h.add('Command Tower','battlefield','p1');await h.add('Reliquary Tower','battlefield','p2');
  await h.jsa(`const c=await dbCard('Wave of Vitriol');window.__vu=[];const e0=emit;emit=function(ev,X){if(ev.type==='etb'&&!ETBQ)window.__vu.push(S.perms.filter(p=>/^(Forest|Island)$/.test(p.card.name)).length+(new Set(S.perms.map(p=>p._batch)).size>1?' lots distincts':''));return e0(ev,X);};S.stack.push({uid:'s'+(S.nextId++),kind:'spell',name:c.name,text:c.oracle,card:c,controller:'p1',owner:'p1',src:srcOfCard(c,'p1'),srcUid:null,perm:null,units:[{...unitOf(c.spell,''),targets:[],targets2:[]}],params:{},forced:false,thisAb:null});return 1`);
  h.js(`resolveTop();0`);let k=0;
  while(h.js(`!!pick`)&&k++<8){h.log('choix de',h.js(`pick.qs[pick.i].q.split(' : ')[0]`),'terrains déjà là',h.js(`S.perms.filter(p=>/^(Forest|Island)$/.test(p.card.name)).length`));
    h.js(`answer(pick.qs[pick.i].opts.map(o=>o[0]).filter(v=>v!=='__nosearch').slice(0,1))`);}
  h.log('terrains présents à chaque arrivée :',h.js(`__vu.join()`));
  h.log('champ',h.js(`S.perms.map(p=>p.card.name+' '+p.controller+(p.tapped?' (T)':'')).join()`),'biblios',h.js(`Z('p1','library').length+Z('p2','library').length`));
};
