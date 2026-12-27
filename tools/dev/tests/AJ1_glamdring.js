// Glamdring : initiative, +1/+0 par éphémère ou rituel au cimetière ; blessures de combat à un joueur, sort de valeur de mana inférieure ou égale depuis la main sans payer (608.2g).
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.loop=null;S.active='p1';S.phase='main1';for(const p of S.players){Z(p.id,'library').length=0;Z(p.id,'hand').length=0;Z(p.id,'graveyard').length=0;}0`);
  const b=await h.add('Grizzly Bears','battlefield','p1');const g=await h.add('Glamdring','battlefield','p1');
  h.js(`S.perms.find(p=>p.uid==='${g}').attachedTo='${b}';render();0`);
  await h.add('Lightning Bolt','graveyard','p1');await h.add('Divination','graveyard','p1');await h.add('Grizzly Bears','graveyard','p1');
  h.log(h.js(`(()=>{const o=compute(S).X.objs['${b}'];return o.p+'/'+o.t+' '+(o.abilities||[]).filter(a=>a.kind==='keyword').map(a=>a.name).join()})()`));
  for(const n of ['Lightning Bolt','Divination','Wrath of God','Hill Giant'])await h.add(n,'hand','p1');
  h.js(`emit({type:'damage',uid:'${b}',src:compute(S).X.objs['${b}'],target:'P:p2',toPlayer:'p2',n:3,combat:true},compute(S).X);pushPending();0`);
  h.log('pile',h.js(`S.stack.length`));h.js(`resolveTop();0`);
  h.log('loop',h.js(`JSON.stringify(S.loop&&{s:S.loop.stage,m:S.loop.mvMax,z:S.loop.zone})`));h.log('lançables',h.js(`(S.loop?.castable||[]).map(id=>locate(id).e.card.name).join()`),'gratuit',h.js(`!!S.loop?.castFree`));
};
