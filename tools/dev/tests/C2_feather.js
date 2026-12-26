// Feather : le sort qui cible ta créature est exilé à sa résolution puis revient à la prochaine étape de fin ; contrecarré ou sans cible légale, il va au cimetière
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.delayed=[];S.active='p1';S.phase='main1';S.turn=3;S.ts={drawn:{},spells:{},lifeGained:{}};for(const p of S.players)for(const z in p.zones)p.zones[z]=[];0`);
  await h.add('Feather, the Redeemed','battlefield','p1');
  const bear=await h.add('Grizzly Bears','battlefield','p1');
  const zones=()=>h.js(`['hand','graveyard','exile'].map(z=>z+'='+Z('p1',z).map(e=>e.card.name).join(',')).join(' ; ')`);
  const cast=async(n,tg,before)=>{await h.jsa(`const c=clone(await dbCard(${JSON.stringify(n)}));const so={uid:'s'+(S.nextId++),kind:'spell',name:c.name,text:c.oracle,card:c,controller:'p1',owner:'p1',src:srcOfCard(c,'p1'),srcUid:null,perm:null,units:[{...unitOf(c.spell,''),targets:${JSON.stringify(tg)},targets2:[]}],params:{},fromZone:'hand',fromHand:true};S.stack.push(so);emit({type:'cast',player:'p1',card:c,stackUid:so.uid,fromZone:'hand'});pushPending();return 0`);
    h.log(n,': déclenchements',h.js(`S.stack.length-1`));
    h.js(`if(S.stack.length>1)resolveTop();0`);if(before)h.js(before);h.js(`resolveTop();0`);};
  await cast('Lightning Strike',[bear.length?bear:''].map(()=>'P:p2'));
  h.log(' ne cible pas ta créature :',zones());
  await cast('Giant Growth',[bear]);
  h.log(' résolu :',zones(),'; différées',h.js(`S.delayed.length`));
  h.js(`enterStep('end');pushPending();for(let i=0;i<4&&S.stack.length;i++)resolveTop();0`);
  h.log(' étape de fin :',zones());
  h.js(`S.phase='main1';0`);
  await cast('Giant Growth',[bear],`removePerm('${bear}','graveyard',compute(S).X);0`);
  h.log(' cible partie :',zones(),'; différées',h.js(`S.delayed.length`));
};
