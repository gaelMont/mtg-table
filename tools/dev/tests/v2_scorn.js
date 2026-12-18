// Liliana's Scorn : cherche « Liliana, Death Mage » dans la bibliothèque et/ou le cimetière ; mélange seulement si prise dans la bibliothèque
module.exports=async(W,h)=>{
  const run=async(zone)=>{
    h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.emblems=[];for(const p of S.players)for(const z of Object.keys(p.zones))p.zones[z]=[];window._sh=0;const o=shuffleLib;shuffleLib=function(p){window._sh++;};0`);
    const sc=await h.add("Liliana's Scorn",'hand','p1');
    const bear=await h.add('Grizzly Bears','battlefield','p2');
    await h.add('Liliana, Death Mage',zone,'p1');
    h.js(`const e=Z('p1','hand').find(x=>x.card.name==="Liliana's Scorn");S.stack.push({uid:'s'+(S.nextId++),kind:'spell',name:e.card.name,text:e.card.oracle,card:e.card,controller:'p1',src:e,srcUid:null,perm:null,units:[{...unitOf(e.card.spell,''),targets:['${bear}'],targets2:[]}],params:{},forced:false,thisAb:null});resolveTop();0`);
    h.js(`let g=0;while(pick&&g++<5){const q=pick.qs[pick.i];answer(q.pickN?[q.opts[0][0]]:['0']);}0`);
    h.log(zone,': main',h.js(`Z('p1','hand').map(e=>e.card.name).join(',')||'vide'`),'; mélanges',h.js(`window._sh`),'; ours',h.js(`S.perms.some(x=>x.uid==='${bear}')?'vivant':'détruit'`));
  };
  await run('library');await run('graveyard');
};
