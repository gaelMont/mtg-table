// « You may ... Do this only once each turn » (Ancient Cornucopia, G'raha Tia) : la limite ne compte que les effets acceptés (603.2, 603.5)
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.emblems=[];S.active='p1';S.phase='main1';0`);
  await h.add('Ancient Cornucopia','battlefield','p1');
  await h.add('Grizzly Bears','hand','p1');
  const vie=()=>h.js(`P_('p1').life`);
  const cast=()=>h.js(`const e=Z('p1','hand')[0];emit({type:'cast',player:'p1',card:e.card,stackUid:'zz'+(S.nextId++)});pushPending();0`);
  const res=(rep)=>h.js(`let n=0;while(S.stack.length&&n++<5){resolveTop();let g=0;while(pick&&g++<4){const q=pick.qs[pick.i];answer(q.a&&q.a.some(x=>x[0]==='yes')?'${rep}':(q.opts?[q.opts[0][0]]:'${rep}'));}pushPending();}0`);
  h.log('départ',await vie());
  cast();h.log('pile',h.js(`S.stack.length+S.pending.length`));res('no');h.log('refusé :',await vie());
  cast();res('yes');h.log('accepté :',await vie());
  cast();h.log('limite atteinte, déclenchements :',h.js(`S.stack.length+S.pending.length`));res('yes');h.log('PV',await vie());
  h.js(`S.turn++;0`);
  cast();res('yes');h.log('tour suivant :',await vie());
  // deux déclenchements en même temps : un seul effet accepté
  h.js(`S.turn++;0`);
  cast();cast();h.log('deux sur la pile :',h.js(`S.stack.length+S.pending.length`));res('yes');h.log('PV',await vie());
  // Irreverent Gremlin : défausser puis piocher, une seule fois par tour une fois accepté
  h.js(`S.perms=[];S.stack=[];S.pending=[];for(const p of S.players)for(const z of Object.keys(p.zones))p.zones[z]=[];S.turn++;0`);
  await h.add('Irreverent Gremlin','battlefield','p1');
  for(let i=0;i<4;i++){await h.add('Plains','library','p1');await h.add('Island','hand','p1');}
  const bear=await h.add('Grizzly Bears','battlefield','p1');
  const etb=()=>h.js(`emit({type:'etb',uid:'${bear}',obj:compute(S).X.objs['${bear}']},compute(S).X);pushPending();0`);
  const mh=()=>h.js(`Z('p1','hand').length+'/'+Z('p1','graveyard').length`);
  h.log('Gremlin main/cimetière',mh());
  etb();res('no');h.log('refusé :',mh());
  etb();res('yes');h.log('accepté :',mh());
  etb();h.log('limite atteinte, déclenchements :',h.js(`S.stack.length+S.pending.length`));
};
