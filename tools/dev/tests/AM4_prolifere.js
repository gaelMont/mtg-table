// Proliférer sur un joueur : tous les types de marqueurs (701.34a)
module.exports=async(W,h)=>{
  h.js(`S.perms.length=0;for(const k of ['poison','energy','experience','rad','ticket'])P_('p2')[k]=1;0`);
  h.js(`runActions([{do:'proliferate'}],{controller:'p1',srcUid:null,name:'t',params:{}},compute(S).X,[],{},'x');0`);
  h.log(h.js(`['poison','energy','experience','rad','ticket'].map(k=>k+'='+P_('p2')[k]).join(' ')`));
};
