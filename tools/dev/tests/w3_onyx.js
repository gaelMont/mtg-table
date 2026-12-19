// Professor Onyx : -3 (sacrifice de la créature de plus grande force), -8 (défausse facultative, sinon perd 3 PV, 7 fois).
module.exports=async(W,h)=>{
  const ab=(u,i,ans)=>{h.js(`openCheck(null,null,'ability','${u}',${i});pick.sel={};render();doStack();0`);h.js(`resolveTop();0`);let k=0;
    while(h.js(`!!pick`)){const q=h.js(`pick.qs[pick.i]`);const a=ans?ans[k++]:undefined;h.js(`answer(${JSON.stringify(a!==undefined?a:(q.opts?[q.opts[0][0]]:'yes'))})`);}};
  h.js(`S.perms=[];S.stack=[];S.active='p1';S.phase='main1';0`);
  const o=await h.add('Professor Onyx','battlefield','p1');
  h.js(`S.perms.find(p=>p.uid==='${o}').counters.loyalty=12;0`);
  const b=await h.add('Grizzly Bears','battlefield','p2');await h.add('Colossal Dreadmaw','battlefield','p2');
  ab(o,1);
  h.log('-3 : p2 contrôle',h.js(`S.perms.filter(p=>p.controller==='p2').map(p=>p.card.name).join(',')`));
  h.js(`S.perms.find(p=>p.uid==='${o}').pwUsed=0;0`);
  for(let i=0;i<3;i++)await h.add('Swamp','hand','p2');
  const l0=h.js(`P_('p2').life`);
  // 7 répétitions : la main de 3 cartes est défaussée 3 fois, puis 4 refus (ou main vide)
  ab(o,2,[[h.js(`Z('p2','hand')[0].id`)]]);
  h.log('-8 : main p2',h.js(`Z('p2','hand').length`),'PV perdus',l0-h.js(`P_('p2').life`),'loyauté',h.js(`S.perms.find(p=>p.uid==='${o}').counters.loyalty`));
};
