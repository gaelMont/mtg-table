// Feather et rebond sur le même sort : le contrôleur choisit (616.1)
module.exports=async(W,h)=>{
  for(const ch of ['r','f']){
    h.js(`S.perms=[];S.stack=[];S.pending=[];S.delayed=[];S.active='p1';S.phase='main1';S.turn=3;S.ts={drawn:{},spells:{},lifeGained:{}};for(const p of S.players)for(const z in p.zones)p.zones[z]=[];0`);
    const bear=await h.add('Grizzly Bears','battlefield','p1');
    await h.jsa(`const c=clone(await dbCard('Giant Growth'));c.rebound=true;const so={uid:'s'+(S.nextId++),kind:'spell',name:c.name,text:c.oracle,card:c,controller:'p1',owner:'p1',src:srcOfCard(c,'p1'),srcUid:null,perm:null,units:[{...unitOf(c.spell,''),targets:['${bear}'],targets2:[]}],params:{},fromZone:'hand',fromHand:true,_featherBack:'p1'};S.stack.push(so);resolveTop();return 0`);
    h.log('choix demandé :',h.js(`!!pick`));
    h.js(`if(pick)answer('${ch}');0`);
    h.log(ch,':',h.js(`Z('p1','exile').map(e=>e.card.name+(e.rebound?' (rebond)':e.featherTok?' (Feather)':'')).join()`),'; différées',h.js(`S.delayed.length`));
  }
};
