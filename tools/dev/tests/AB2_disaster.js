// Molten Disaster : délai partagé seulement s'il est kické (702.61a) ; X blessures aux créatures sans le vol et aux joueurs.
module.exports=async(W,h)=>{
  const reset=()=>h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.combat=null;S.loop=null;pick=null;atkSel={};S.active='p1';S.phase='main1';S.players.forEach(p=>{p.life=40;for(const z of ['hand','graveyard','exile','library'])Z(p.id,z).length=0});render();0`);
  for(const k of [false,true]){reset();await h.add('Grizzly Bears','battlefield','p2');await h.add('Serra Angel','battlefield','p2');
    await h.jsa(`const c=clone(await dbCard('Molten Disaster'));S.stack.push({uid:'md',kind:'spell',name:c.name,text:c.oracle,card:c,src:{name:c.name,controller:'p1',colors:c.colors,types:c.types,kws:[]},controller:'p1',owner:'p1',perm:null,kicked:${k},x:3,units:[{...unitOf(c.spell,''),targets:[]}],params:{X:3},forced:false});render();return 1`);
    const r=await h.jsa(`const b=clone(await dbCard('Lightning Bolt'));pick={player:'p2',card:b,sel:{}};const t=timing(b,'p2','cast');pick=null;return t.ok?'réponse possible':'réponse interdite (split second)'`);
    h.log(k?'kické :':'non kické :',r);
    h.js(`resolveTop();render();0`);h.log('  PV',h.js(`S.players.slice(0,2).map(p=>p.life).join('/')`),'| reste',h.js(`S.perms.map(p=>p.card.name).join()`));}
};
