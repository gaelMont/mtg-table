// Cemetery Prowler : exil depuis n'importe quel cimetière et réduction par types de carte partagés
module.exports=async(W,h)=>{
  const run=()=>{for(let i=0;i<10;i++){h.js(`let g=0;while((S.pending.length||S.stack.length)&&!pick&&g++<8){if(S.pending.length)pushPending();else resolveTop();}0`);
    if(!h.js(`!!pick`))break;h.js(`const q=pick.qs[pick.i];answer([q.opts[0][0]])`);}};
  h.js(`S.perms.length=0;0`);await h.add('Ornithopter','graveyard','p2');
  const c=await h.add('Cemetery Prowler','battlefield','p1');
  h.js(`emit({type:'etb',uid:'${c}'},compute(S).X);0`);run();
  h.log('exil p2',h.js(`Z('p2','exile').map(e=>e.card.name+' '+(e.exiledWith==='${c}')).join()`));
  for(const n of ['Myr Enforcer','Grizzly Bears','Sol Ring','Divination']){const id=await h.add(n,'hand','p1');
    h.log(n,h.js(`(()=>{R.X=compute(S).X;const l=locate('${id}');return costOf({kind:'cast',player:'p1',from:'${id}',fromZone:'hand',card:l.e.card,sel:{}})})()`));}
};
