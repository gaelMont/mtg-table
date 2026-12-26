// Fractured Powerstone : lancer du dé planaire (901.3), sans résultat numérique mais compté comme lancer de dé
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.emblems=[];S.delayed=[];S.active='p1';S.phase='main1';Math.random=()=>0;0`);
  const u=await h.add('Fractured Powerstone','battlefield','p1');
  await h.add('Brazen Dwarf','battlefield','p1');
  await h.add('Grizzly Bears','battlefield','p2');
  h.js(`const c=S.perms.find(p=>p.uid==='${u}').card;const so={uid:'s1',kind:'ability',name:c.name,card:c,controller:'p1',src:srcOfCard(c,'p1'),srcUid:'${u}',units:[],params:{}};logm(runActions(c.activations[0].actions,so,compute(S).X,[],{},'a').join(' '));let g=0;while((S.pending.length||S.stack.length)&&g++<10){if(S.pending.length){pushPending();continue;}resolveTop();}0`);
  h.log('PV p2 après déclenchement du Brazen Dwarf :',h.js(`S.players.find(p=>p.id==='p2').life`));
  h.log(h.js(`JSON.stringify(S.log||[]).match(/[^"]*dé planaire[^"]*/)?.[0]||'journal introuvable'`));
};
