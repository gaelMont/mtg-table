// Burn from Within : créature blessée ainsi perd l'indestructible et est exilée ; sans blessures, rien
module.exports=async(W,h)=>{
  const cast=async x=>{const t=await h.add('Darksteel Myr','battlefield','p2');await h.add('Burn from Within','hand','p1');
    h.js(`const e=Z('p1','hand').find(x=>x.card.name==='Burn from Within');takeCard(e.id);const c=e.card;S.stack.push({uid:'s'+(S.nextId++),kind:'spell',name:c.name,text:c.oracle,card:c,controller:'p1',src:e,srcUid:null,perm:null,units:[{...unitOf(c.spell,''),targets:['${t}'],targets2:[]}],x:${x},xPaid:${x},params:{X:${x}},forced:false,thisAb:null});resolveTop({});0`);
    h.js(`render();0`);h.js(`sbas(compute(S).X);0`);h.js(`sbas(compute(S).X);0`);
    h.log('X='+x,'champ',h.js(`S.perms.some(p=>p.uid==='${t}')`),'exil',h.js(`Z('p2','exile').length`),'cimetière',h.js(`Z('p2','graveyard').length`),'indestructible',h.js(`!!(o=>o&&hasKw(o,'Indestructible'))(compute(S).X.objs['${t}'])`));};
  await cast(0);
  await cast(3);
};
