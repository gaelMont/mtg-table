// Jaws of Stone : X = Montagnes au lancement, réparti entre des cibles (601.2d), aucune cible si X = 0.
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];pick=null;S.active='p1';S.phase='main1';S.turn=5;0`);
  const j=await h.add('Jaws of Stone','hand','p1');
  const open=`openCheck(Z('p1','hand').find(e=>e.id==='${j}').card,'p1','cast',null,null,'${j}');`;
  h.js(open+`0`);
  h.log('X=0 : cibles max',h.js(`pickUnits(pick)[0].maxT`));
  h.js(`pick=null;0`);
  for(let i=0;i<3;i++)await h.add('Mountain','battlefield','p1');
  h.js(open+`pick.sel[0]=['P:p2','P:p1'];pick.div={0:{'P:p2':2,'P:p1':1}};pick.force=true;render();0`);
  h.log('cibles max',h.js(`pickUnits(pick)[0].maxT`));
  h.js(`pick.valid=false;doStack();0`);
  await h.add('Mountain','battlefield','p1');
  h.js(`resolveTop();0`);
  h.log('vies',h.js(`S.players.slice(0,2).map(p=>p.life).join(' ')`));
};
