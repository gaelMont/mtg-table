// Terrain joué pendant une résolution (freeHand) : arrivée engagée, verso terrain modal (712.8, 614.1), remplacement d'un autre permanent.
module.exports=async(W,h)=>{
  const go=async(n,extra)=>{
    h.js(`S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='main1';S.landsPlayed=0;S.loop=null;pick=null;S.players.forEach(p=>{Z(p.id,'hand').length=0});0`);
    if(extra)await h.add(extra,'battlefield','p2');
    const a=await h.add(n,'hand');
    h.js(`S.loop={kind:'freeHand',pid:'p1',src:'Test',n:1,zone:'hand',lands:['${a}'],names:[],order:['p1'],idx:0};loopStep('looplandplay',{id:'${a}'});render();0`);
    h.log(n,extra||'',h.js(`JSON.stringify([S.perms.filter(p=>p.owner==='p1').map(p=>[compute(S).X.objs[p.uid].name,!!p.tapped]),S.landsPlayed])`),h.js(`pick&&pick.qs?pick.qs[0].q:''`));
  };
  await go('Bala Ged Recovery');
  await go('Sea Gate Restoration');
  await go('Tranquil Cove');
  await go('Forest','Blind Obedience');
  await go('Forest','Kismet');
};
