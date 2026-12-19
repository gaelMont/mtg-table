// Myriad Construct : kické, arrive avec un marqueur +1/+1 par terrain non basique adverse (614.1c, 702.33).
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.active='p1';S.phase='main1';0`);
  await h.add('Command Tower','battlefield','p2');await h.add('Mana Confluence','battlefield','p2');await h.add('Forest','battlefield','p2');await h.add('Command Tower','battlefield','p1');
  const go=k=>h.jsa(`const c=clone(await dbCard('Myriad Construct'));const p=addPerm(c,'p1',{kicked:${k},fromZone:'hand',castBy:'p1'});render();const o=compute(S).X.objs[p.uid];return o.p+'/'+o.t`);
  h.log('couverture', await h.jsa(`return (await dbCard('Myriad Construct')).cov`));
  h.log('non kické',await go(false));
  h.log('kické (2 terrains non basiques adverses)',await go(true));
};
