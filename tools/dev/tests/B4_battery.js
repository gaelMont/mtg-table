// Black et Blue Mana Battery : retirer X marqueurs charge, produire X+1 manas (106.1).
module.exports=async(W,h)=>{
  for(const n of ['Black Mana Battery','Blue Mana Battery']){
    h.js(`S.perms=[];S.stack=[];S.active='p1';S.phase='main1';S.players.forEach(p=>{p.pool={};});0`);
    const b=await h.add(n,'battlefield','p1');
    h.js(`S.perms.find(p=>p.uid==='${b}').counters.charge=3;render();0`);
    h.js(`doManaAb('${b}',manaAbs(R.X.objs['${b}'])[0].i,null,{x:2});0`);
    h.log(n,': réserve',h.js(`poolText('p1')`),'marqueurs',h.js(`S.perms.find(p=>p.uid==='${b}').counters.charge`));
  }
};
