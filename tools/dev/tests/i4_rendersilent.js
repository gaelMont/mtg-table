// Render Silent : contre le sort ciblé ; son contrôleur ne peut plus lancer de sorts ce tour-ci (101.2, 701.6).
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];pick=null;S.active='p2';S.phase='main1';S.turn=5;0`);
  const can=pid=>h.jsa(`const c=clone(await dbCard('Lightning Bolt'));pick={mode:'check',card:c,player:'${pid}',fromZone:'hand'};const t=timing(c,'${pid}','cast');pick=null;return t.ok?'autorisé':'interdit'`);
  h.log('avant, p2 :',await can('p2'));
  const bolt=await h.add('Lightning Bolt','hand','p2');const rs=await h.add('Render Silent','hand','p1');
  await h.jsa(`const mk=(id,pl,tg)=>{const e=locate(id).e;const uid='s'+(S.nextId++);S.stack.push({uid,kind:'spell',name:e.card.name,text:e.card.oracle,card:e.card,controller:pl,src:e,srcUid:null,perm:null,units:[{...unitOf(e.card.spell,''),targets:tg,targets2:[]}],params:{},forced:false,thisAb:null,manaSpentN:1});return uid;};const u1=mk(${JSON.stringify(bolt)},'p2',['P:p1']);mk(${JSON.stringify(rs)},'p1',['S:'+u1]);return 0`);
  h.js(`resolveTop();0`);
  h.log('pile :',await h.js(`S.stack.length`),' | p2 :',await can('p2'),' | p1 :',await can('p1'));
};
