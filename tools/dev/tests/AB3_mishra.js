// Mishra's Command : défausse facultative jusqu'à X puis autant de cartes piochées, X blessures, +X/+0 et célérité.
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];pick=null;S.active='p1';S.phase='main1';for(const p of ['p1','p2'])for(const e of Z(p,'hand').slice())takeCard(e.id);0`);
  for(const n of ['Grizzly Bears','Hill Giant','Shock'])await h.add(n,'hand','p2');
  const a=await h.add('Grizzly Bears','battlefield','p1');
  h.log(await h.jsa(`const c=await dbCard("Mishra's Command");return c.cov+' '+c.spell.modes.length;`));
  h.log(await h.jsa(`const c=await dbCard("Mishra's Command");const so={name:c.name,controller:'p1',params:{X:2},srcUid:null};const X=compute(S).X;const qs=[];qActs(c.spell.modes[0].actions,so,X,['P:p2'],'t',qs);const H=Z('p2','hand').map(e=>e.id);const lib=Z('p2','library').length;const A={"d:0:p2":H.slice(0,2)};const m=runActions(c.spell.modes[0].actions,so,X,['P:p2'],A,'t');return qs.length+' max '+qs[0].pickN+' min '+qs[0].pickMin+' | main '+Z('p2','hand').length+' biblio -'+(lib-Z('p2','library').length)+' cim '+Z('p2','graveyard').length;`));
};
