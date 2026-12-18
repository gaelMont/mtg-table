// Increasing Devotion : « si ce sort a été lancé depuis un cimetière » (condition castFromZone, 601.2, 702.34).
module.exports=async(W,h)=>{
  const humans=()=>h.js(`S.perms.filter(q=>q.card.name==='Human'&&q.controller==='p1').length`);
  const go=async(z)=>{h.js(`S.perms=S.perms.filter(q=>q.card.name!=='Human');S.stack=[];0`);
    await h.jsa(`const c=clone(await dbCard('Increasing Devotion'));S.stack.push({uid:'s'+(S.nextId++),kind:'spell',name:c.name,text:c.oracle,card:c,controller:'p1',owner:'p1',srcUid:null,perm:null,units:[{...unitOf(c.spell,''),targets:[],targets2:[]}],params:{},fromZone:'${z}',fromHand:${z==='hand'}});resolveTop();return 0`);
    return humans();};
  h.log('A depuis la main :',await go('hand'));
  h.log('B depuis le cimetière (flashback) :',await go('graveyard'));
  h.log('C depuis l\'exil :',await go('exile'));
};
