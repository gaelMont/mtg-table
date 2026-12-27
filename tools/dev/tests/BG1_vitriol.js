// Wave of Vitriol : sacrifice global, une recherche par joueur (autant de terrains de base que de terrains sacrifiés), mélange des seuls chercheurs.
module.exports=async(W,h)=>{
  h.js(`S.perms=[];for(const p of S.players)for(const z of ['hand','graveyard','library'])Z(p.id,z).length=0;S.log=[];render();0`);
  for(let i=0;i<4;i++){await h.add('Forest','library','p1');await h.add('Island','library','p2');}
  for(const n of ['Sol Ring','Command Tower','Reliquary Tower','Mountain'])await h.add(n,'battlefield','p1');
  for(const n of ['Command Tower','Reliquary Tower','Glorious Anthem','Grizzly Bears'])await h.add(n,'battlefield','p2');
  await h.jsa(`const c=await dbCard('Wave of Vitriol');S.stack.push({uid:'s'+(S.nextId++),kind:'spell',name:c.name,text:c.oracle,card:c,controller:'p1',owner:'p1',src:srcOfCard(c,'p1'),srcUid:null,perm:null,units:[{...unitOf(c.spell,''),targets:[],targets2:[]}],params:{},forced:false,thisAb:null});return 1`);
  h.js(`resolveTop();0`);let k=0;
  while(h.js(`!!pick`)&&k++<8){const q=h.js(`pick.qs[pick.i]`);h.log('?',q.q.replace(/\s+/g,' ').slice(0,70),'| choix',(q.opts||[]).length,'max',q.pickN,'min',q.pickMin);
    h.js(`answer(pick.qs[pick.i].opts.map(o=>o[0]).filter(v=>v!=='__nosearch').slice(0,pick.qs[pick.i].pickN||1))`);}
  h.log('champ p1',h.js(`S.perms.filter(p=>compute(S).X.objs[p.uid].controller==='p1').map(p=>p.card.name+(p.tapped?' (T)':'')).join()`));
  h.log('champ p2',h.js(`S.perms.filter(p=>compute(S).X.objs[p.uid].controller==='p2').map(p=>p.card.name+(p.tapped?' (T)':'')).join()`));
  h.log('biblios',h.js(`Z('p1','library').length`),h.js(`Z('p2','library').length`));
  h.log(h.js(`(S.log||[]).map(l=>l.t||l.m||l).filter(t=>/mélange|sacrifiés/.test(t)).join(' / ')`).slice(0,400));
};
