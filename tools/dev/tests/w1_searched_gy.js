// Liliana's Scorn (bibliothèque et/ou cimetière) : la part bibliothèque reste une recherche (701.23) : « searched » émis, cantSearch respecté (Stranglehold)
module.exports=async(W,h)=>{
  const run=async(zone,block)=>{
    h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.emblems=[];for(const p of S.players)for(const z of Object.keys(p.zones))p.zones[z]=[];P_('p2').life=20;S.active='p1';S.phase='main1';window._sh=0;shuffleLib=function(p){window._sh++;};0`);
    await h.add('Archivist of Oghma','battlefield','p2');
    if(block)await h.add('Stranglehold','battlefield','p2');
    await h.add('Plains','library','p2');
    await h.add("Liliana's Scorn",'hand','p1');
    const bear=await h.add('Grizzly Bears','battlefield','p2');
    await h.add('Liliana, Death Mage',zone,'p1');
    h.js(`const e=Z('p1','hand').find(x=>x.card.name==="Liliana's Scorn");S.stack.push({uid:'s'+(S.nextId++),kind:'spell',name:e.card.name,text:e.card.oracle,card:e.card,controller:'p1',src:e,srcUid:null,perm:null,units:[{...unitOf(e.card.spell,''),targets:['${bear}'],targets2:[]}],params:{},forced:false,thisAb:null});resolveTop();0`);
    h.js(`let g=0;while(pick&&g++<5){const q=pick.qs[pick.i];answer(q.pickN?[q.opts[0][0]]:['0']);}pushPending();for(let i=0;i<4&&S.stack.length;i++){resolveTop();let g=0;while(pick&&g++<5){const q=pick.qs[pick.i];answer(q.pickN?[q.opts[0][0]]:['0']);}pushPending();}0`);
    h.log(block?'bloquée':'libre',zone,': main p1',h.js(`Z('p1','hand').map(e=>e.card.name).join(',')||'vide'`),'; PV p2',h.js(`P_('p2').life`),'; mélanges',h.js(`window._sh`));
  };
  await run('library',false);await run('graveyard',false);await run('library',true);await run('graveyard',true);
};
