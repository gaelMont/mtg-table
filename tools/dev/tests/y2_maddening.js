// Maddening Cacophony : 8 cartes, ou la moitié de la bibliothèque arrondie au-dessus si kické (701.17a, 702.33)
module.exports=async(W,h)=>{
  const run=k=>h.jsa(`const c=clone(await dbCard('Maddening Cacophony'));Z('p2','library').length=Math.min(Z('p2','library').length,${k?21:30});while(Z('p2','library').length<${k?21:30})putCard('p2','library',clone(await dbCard('Island')));const b=Z('p2','library').length;
  const so={kicked:${k},kickN:${k?1:0},controller:'p1',name:c.name,text:'',srcUid:null,params:{}};
  S._resolving=so;runActions(c.spell.actions,so,compute(S).X,[],{},'t');S._resolving=null;return b+' -> '+Z('p2','library').length`);
  h.log('sans kicker',await run(false));
  h.log('avec kicker',await run(true));
};
