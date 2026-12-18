// Shatter the Sky : seuls les joueurs contrôlant une créature de force 4 ou plus piochent, puis toutes les créatures sont détruites (who {controls}).
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.active='p1';S.phase='main1';0`);
  await h.add('Colossal Dreadmaw','battlefield','p1');
  await h.add('Grizzly Bears','battlefield','p2');
  const hand=p=>h.js(`Z('${p}','hand').length`);
  const b1=hand('p1'),b2=hand('p2');
  h.js(`const e=Z('p1','hand')[0]||null;0`);
  await h.add('Shatter the Sky','hand','p1');
  h.js(`const e=Z('p1','hand').find(x=>x.card.name==='Shatter the Sky');const uid='s'+(S.nextId++);S.stack.push({uid,kind:'spell',name:e.card.name,text:e.card.oracle,card:e.card,controller:'p1',src:e,srcUid:null,perm:null,units:[{...unitOf(e.card.spell,''),targets:[]}],params:{}});0`);
  h.js(`resolveTop();0`);
  h.log(' p1 pioche',hand('p1')-b1-1,'p2 pioche',hand('p2')-b2,'créatures',h.js(`S.perms.filter(q=>q.card.types.includes('Creature')).length`));
};
