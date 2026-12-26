// Sanctum of All : « les capacités des autres sanctuaires se déclenchent une fois de plus » à partir de six sanctuaires (603.2d) ; recherche bibliothèque et/ou cimetière.
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='upkeep';0`);
  await h.add('Sanctum of All','battlefield','p1');
  for(const n of ['Honden of Seeing Winds','Sanctum of Stone Fangs','Sanctum of Calm Waters','Sanctum of Tranquil Light'])await h.add(n,'battlefield','p1');
  const up=()=>h.js(`S.pending=[];emit({type:'step',step:'upkeep',player:'p1'});S.pending.map(t=>t.srcName).sort().join(' ; ')`);
  h.log('5 sanctuaires :',up());
  await h.add('Sanctum of Fruitful Harvest','battlefield','p1');
  h.log('6 sanctuaires :',up());
  const g=await h.add('Go-Shintai of Hidden Cruelty','battlefield','p1');
  h.log('réflexive :',h.js(`(()=>{S.pending=[];const c=S.perms.find(p=>p.uid==='${g}').card;const r=c.abilities[1].do[0].then;runActions(r,{controller:'p1',srcUid:'${g}',name:c.name,params:{},remembered:[]},compute(S).X,[],{},'rf');return S.pending.length+' capacité(s)';})()`));
};
