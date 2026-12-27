// Arni Brokenbrow : « tu peux » proposé à la résolution de la vantardise (702.142a, 608.2d).
module.exports=async(W,h)=>{
  for(const rep of ['yes','no']){
    h.js(`S.perms=[];S.stack=[];S.pending=[];pick=null;S.active='p1';S.phase='main1';0`);
    const a=await h.add('Arni Brokenbrow');await h.add('Colossal Dreadmaw');await h.add('Mountain');
    h.js(`S.perms.find(p=>p.uid==='${a}').attackedTurn=S.turn;openCheck(null,null,'ability','${a}',0);pick.autopay=false;render();doStack();0`);
    h.js(`resolveTop();0`);const q=h.js(`pick&&pick.qs?pick.qs[pick.i].key:'aucune question'`);
    if(q==='may')h.js(`answer('${rep}')`);
    h.log('question',q,'| réponse',rep,'| F/E',h.js(`render();R.X.objs['${a}'].p+'/'+R.X.objs['${a}'].t`),'| pile',h.js(`S.stack.length`));
  }
};
