// Hammerheim : la créature ciblée perd toutes les traversées de terrain jusqu'à la fin du tour (702.14a).
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.active='p1';S.phase='main1';0`);
  const hm=await h.add('Hammerheim','battlefield','p1');
  const c=await h.add('Bog Wraith','battlefield','p2');
  h.js(`addPerm(Object.assign(clone(S.perms.find(p=>p.uid==='${c}').card),{name:'Spectre test',abilities:['Flying','Nonbasicwalk','Snow swampwalk','Landwalk Land.Legendary'].map(n=>({kind:'keyword',name:n}))}),'p2');render();0`);
  const kws=u=>h.js(`render();R.X.objs['${u}'].abilities.filter(a=>a.kind==='keyword').map(a=>a.name).join(',')`);
  const t=h.js(`S.perms.find(p=>p.card.name==='Spectre test').uid`);
  for(const u of [c,t]){h.log('avant',kws(u));h.js(`S.perms.find(p=>p.uid==='${hm}').tapped=false;openCheck(null,null,'ability','${hm}',0);pick.sel={'0':['${u}']};render();doStack();resolveTop();0`);h.log('après',kws(u));}
};
