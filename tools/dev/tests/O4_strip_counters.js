// Thief of Blood : en arrivant, retire tous les marqueurs des permanents et arrive avec autant de +1/+1 (614.1c).
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];pick=null;S.active='p1';S.phase='main1';0`);
  await h.add('Grizzly Bears','battlefield','p1');await h.add('Grizzly Bears','battlefield','p2');
  h.js(`S.perms[0].counters['+1/+1']=2;S.perms[1].counters.stun=1;S.perms[1].counters['-1/-1']=1;0`);
  await h.jsa(`addPerm(await dbCard('Thief of Blood'),'p1',{});return 1`);
  h.log(await h.js(`S.perms.map(p=>p.card.name+' '+JSON.stringify(Object.fromEntries(Object.entries(p.counters).filter(([,v])=>v>0)))).join(' ; ')`));
};
