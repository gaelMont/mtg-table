// Folie refusée puis Shadow of the Grave : la carte reste « défaussée ce tour-ci » (ruling)
module.exports=async(W,h)=>{
  const d=await h.add('Fiery Temper','hand','p1');
  h.js(`discardMove(takeCard('${d}'),'p1');render()`);
  const id=h.js(`Z('p1','exile')[0].id`);
  h.log('exil',h.js(`Z('p1','exile').length`));
  h.js(`S.pending=[];Z('p1','exile')[0].madnessOpen=true;render()`);
  h.js(`(()=>{const b=document.createElement('button');b.dataset.act='madno';b.dataset.c='${id}';document.body.appendChild(b);b.click();b.remove()})()`);
  h.log('cimetière',h.js(`Z('p1','graveyard').map(e=>e.card.name).join()`));
  await h.jsa(`const c=clone(await dbCard('Shadow of the Grave'));S.stack.push({uid:'s'+(S.nextId++),kind:'spell',name:c.name,text:c.oracle,card:c,controller:'p1',owner:'p1',src:srcOfCard(c,'p1'),srcUid:null,perm:null,units:[{...unitOf(c.spell,''),targets:[],targets2:[]}],params:{},fromZone:'hand',fromHand:true});resolveTop();return 0`);
  h.log('main',h.js(`Z('p1','hand').map(e=>e.card.name).join()`));
};
