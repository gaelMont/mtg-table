// Fa'adiyah Seer : la carte piochée est révélée ; défaussée si ce n'est pas un terrain
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.ts={drawn:{},spells:{}};for(const p of S.players)for(const z in p.zones)p.zones[z]=[];0`);
  const s=await h.add("Fa'adiyah Seer",'battlefield','p1');
  await h.add('Lightning Strike','hand','p1');
  for(const n of ['Forest','Giant Growth']){
    await h.add(n,'library','p1');
    await h.jsa(`const p=S.perms.find(p=>p.uid==='${s}');const c=p.card;const a=c.activations[0];const so={uid:'s'+(S.nextId++),kind:'ability',name:c.name,text:a.label,controller:'p1',src:srcOfCard(c,'p1'),srcUid:p.uid,units:[{actions:clone(a.actions),parts:[],targets:[],targets2:[],label:''}],params:{}};S.stack.push(so);resolveTop();return 0`);
    h.log(n,': main',h.js(`Z('p1','hand').map(e=>e.card.name).join(',')`),'; cimetière',h.js(`Z('p1','graveyard').map(e=>e.card.name).join(',')`));
  }
};
