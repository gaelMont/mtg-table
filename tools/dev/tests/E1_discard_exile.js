// Conspiracy Theorist : une défausse simultanée = un déclenchement, choix parmi les non-terrains, lançable ce tour-ci
module.exports=async(W,h)=>{
  const th=await h.add('Conspiracy Theorist','battlefield','p1');
  for(const n of ['Grizzly Bears','Forest','Lightning Bolt'])await h.add(n,'hand','p1');
  h.js(`S.active='p1';S.phase='main1';runActions([{do:'discard',who:'you',n:3,mode:'all'}],{controller:'p1',params:{},remembered:[],name:'t',srcUid:null},compute(S).X,[],{},'t');0`);
  h.log('declenchements',h.js(`S.pending.length`),'cartes',h.js(`S.pending[0].ev.discarded.length`));
  h.js(`pushPending();resolveTop();0`);
  h.log('choix',h.js(`pick.qs[pick.i].opts.map(o=>o[1]).sort().join(',')`));
  h.js(`const q=pick.qs[pick.i];answer([q.opts.find(o=>o[1]==='Lightning Bolt')[0]]);0`);
  h.log('exil',h.js(`Z('p1','exile').map(e=>e.card.name).join(',')`),'| permission',h.js(`S.emblems.length`));
  h.log('lancable',h.js(`render();const e=Z('p1','exile')[0];permission(e.card,e.id,'exile','p1')?.why`));
  h.js(`S.pending=[];runActions([{do:'discard',who:'you',n:1,mode:'all'}],{controller:'p1',params:{},remembered:[],name:'t'},compute(S).X,[],{},'u');0`);
  h.log('main vide',h.js(`S.pending.length`));
};
