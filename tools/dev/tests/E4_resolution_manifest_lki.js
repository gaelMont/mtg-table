// Rebond/rachat/aventure seulement si le sort se résout (608.2b), manifestation directement face cachée (708.3), copie d'après la dernière information connue (608.2h)
module.exports=async(W,h)=>{
  const reset=()=>h.js(`pick=null;S.perms=[];S.stack=[];S.pending=[];S.delayed=[];S.effects=[];S.active='p1';S.phase='main1';S.turn=3;S.ts={drawn:{},spells:{},lifeGained:{}};for(const p of S.players){p.life=40;for(const z in p.zones)p.zones[z]=[];}render();0`);
  for(const [label,flag,legal] of [['rebond contré','c.rebound=true',0],['rebond résolu','c.rebound=true',1],['rachat contré','so.buyback=true',0],['rachat résolu','so.buyback=true',1],['aventure contrée','so.adventure=true',0]]){
    reset();const bear=await h.add('Grizzly Bears','battlefield','p1');
    await h.jsa(`const c=clone(await dbCard('Giant Growth'));const so={uid:'s'+(S.nextId++),kind:'spell',name:c.name,text:c.oracle,card:c,controller:'p1',owner:'p1',src:srcOfCard(c,'p1'),srcUid:null,perm:null,units:[{...unitOf(c.spell,''),targets:['${bear}'],targets2:[]}],params:{},fromZone:'hand',fromHand:true};${flag};S.stack.push(so);if(!${legal})S.perms=[];resolveTop();return 0`);
    h.log(label,':',h.js(`['hand','graveyard','exile'].filter(z=>Z('p1',z).length).join()`));
  }
  // manifester : ni déclencheur d'arrivée ni choix « en arrivant » de la vraie carte
  for(const name of ['Elvish Visionary','Clone','Diregraf Ghoul']){
    reset();await h.add('Grizzly Bears','battlefield','p1');await h.add(name,'library','p1');
    h.js(`runActions([{do:'manifest'}],{uid:'x',name:'Test',controller:'p1',params:{}},compute(S).X,[],{},'t');render();0`);
    h.log(name,': face cachée',h.js(`S.perms.filter(p=>p.faceDown).length`),'; déclencheurs',h.js(`S.pending.length`),'; choix',h.js(`!!pick`),'; engagée',h.js(`!!S.perms.find(p=>p.faceDown)?.tapped`));
  }
  // Dollhouse : la carte quitte l'exil avant la résolution
  reset();const dh=await h.add('Dollhouse of Horrors','battlefield','p1');const g=await h.add('Grizzly Bears','graveyard','p1');
  h.js(`openCheck(null,null,'ability','${dh}',0);pick.xs=[['${g}']];render();doStack();0`);
  h.js(`for(const e of Z('p1','exile').slice())moveEntry(takeCard(e.id),'hand');resolveTop();render();0`);
  h.log('Dollhouse :',h.js(`S.perms.filter(p=>p.card.token).map(p=>{const o=R.X.objs[p.uid];return o.name+' '+o.p+'/'+o.t+' '+o.sub.join(' ')}).join()||'aucun'`));
};
