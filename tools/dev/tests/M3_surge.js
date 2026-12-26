// Tyrant of Valakut : déferlement payé, 3 blessures à l'arrivée (702.117a, 603.4) ; rien sinon.
module.exports=async(W,h)=>{
  for(const surge of [1,0]){
    h.js(`pick=null;S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='main1';S.ts.spells={p1:1};Z('p1','hand').length=0;P_('p2').life=40;0`);
    const id=await h.add('Tyrant of Valakut','hand','p1');
    h.js(`const l=locate('${id}');openCheck(l.e.card,'p1','cast',null,null,'${id}');${surge?"pick.way=gWays(pick.card).findIndex(w=>w.k==='surge');":''}pick.pay={ok:true};doStack();0`);
    h.js(`resolveTop();0`);h.js(`if(S.pending.length){S.pending[0].sel=['P:p2'];pushPending();resolveTop();}0`);
    h.log(surge?'déferlement :':'coût normal :','PV p2',h.js(`P_('p2').life`));
  }
};
