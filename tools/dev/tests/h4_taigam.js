// Taigam, Ojutai Master : seuls les éphémères, rituels et sorts de Dragon de son contrôleur ne peuvent pas être contrés (101.2).
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='main1';0`);
  await h.add('Taigam, Ojutai Master','battlefield','p1');
  const t=(n,pid)=>h.jsa(`S.stack=[];const c=clone(await dbCard(${JSON.stringify(n)}));const uid='s'+(S.nextId++);S.stack.push({uid,kind:'spell',name:c.name,card:c,controller:'${pid}',owner:'${pid}',params:{}});const r=counterObj0(uid,'graveyard','x');return (S.stack.length?'protégé':'contré')+' | '+String(r).slice(0,70)`);
  for(const [n,p] of [['Lightning Bolt','p1'],['Wrath of God','p1'],['Shivan Dragon','p1'],['Grizzly Bears','p1'],['Lightning Bolt','p2'],['Shivan Dragon','p2']])h.log(p,n,':',await t(n,p));
};
