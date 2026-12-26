// Green Mana Battery : {T}, retire X marqueurs charge : X+1 manas verts.
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.active='p1';S.phase='main1';0`);
  const b=await h.add('Green Mana Battery','battlefield','p1');
  h.js(`S.perms.find(p=>p.uid==='${b}').counters.charge=3;render();0`);
  h.js(`doManaAb('${b}',manaAbs(R.X.objs['${b}'])[0].i,null,{x:3});0`);
  h.log('réserve',h.js(`poolText('p1')`),'marqueurs',h.js(`S.perms.find(p=>p.uid==='${b}').counters.charge`));
};
