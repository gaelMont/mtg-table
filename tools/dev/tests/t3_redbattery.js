// Red Mana Battery : {T}, retire X marqueurs charge : {R} plus {R} par marqueur retiré (X+1 manas).
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.active='p1';S.phase='main1';0`);
  const b=await h.add('Red Mana Battery','battlefield','p1');
  h.js(`S.perms.find(p=>p.uid==='${b}').counters.charge=3;render();0`);
  const i=h.js(`manaAbs(R.X.objs['${b}'])[0].i`);
  h.js(`doManaAb('${b}',${i});0`);
  h.log('choix de X :',h.js(`pick&&pick.mode+' max '+pick.max`));
  h.js(`pick=null;doManaAb('${b}',${i},null,{x:2});0`);
  h.log('réserve',h.js(`poolText('p1')`),'marqueurs',h.js(`S.perms.find(p=>p.uid==='${b}').counters.charge`),'engagé',h.js(`S.perms.find(p=>p.uid==='${b}').tapped`));
};
