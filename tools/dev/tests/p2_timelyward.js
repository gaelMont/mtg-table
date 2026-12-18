// Timely Ward : flash seulement si le sort cible un commandant (601.3b) ; hors de son tour, sans cible commandant : interdit
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.delayed=[];S.emblems=[];S.active='p2';S.phase='main1';S.turn=4;0`);
  const a=await h.add('Grizzly Bears','battlefield','p2');
  const b=await h.add('Grizzly Bears','battlefield','p2');
  h.js(`S.perms.find(p=>p.uid==='${a}').card.isCommander=true;0`);
  const t=(sel)=>h.jsa(`R.X=compute(S).X;const c=clone(await dbCard('Timely Ward'));pick={mode:'check',kind:'cast',card:c,player:'p1',fromZone:'hand',sel:${JSON.stringify(sel)}};const t=timing(c,'p1','cast');pick=null;return t.ok?'autorisé':'interdit'`);
  h.log('sans cible :',await t({}));
  h.log('cible non commandant :',await t({0:[b]}));
  h.log('cible commandant :',await t({0:[a]}));
  h.js(`S.active='p1';0`);
  h.log('à son tour, sans cible :',await t({}));
};
