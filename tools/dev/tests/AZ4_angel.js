// Angel of Suffering avec un doubleur de blessures : le joueur affecté choisit l'ordre (616.1).
module.exports=async(W,h)=>{
  await h.add('Angel of Suffering','battlefield','p1');await h.add('Furnace of Rath','battlefield','p2');const g=await h.add('Grizzly Bears','battlefield','p2');
  for(let i=0;i<12;i++)await h.add('Swamp','library','p1');
  for(const v of ['2','4']){
    const n0=h.js(`Z('p1','graveyard').length`);
    h.js(`window.__f=()=>{const X=compute(S).X;logm(dealDmg(X.objs['${g}'],'P:p1',2,false,X));};topRun(window.__f);0`);
    h.log('choix',h.js(`pick.qs[pick.i].a.map(x=>x[1]).join(' | ')`));h.js(`answer('${v}');0`);
    h.log('  répondu',v,': meulées',h.js(`Z('p1','graveyard').length`)-n0,'| PV',h.js(`P_('p1').life`));
  }
};
