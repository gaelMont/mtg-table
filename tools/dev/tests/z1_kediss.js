// Kediss : un commandant à toi blesse au combat un adversaire, il en inflige autant à chaque AUTRE adversaire (120.3)
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='damage';const q=JSON.parse(JSON.stringify(S.players[1]));q.id='p3';q.name='Troisième';q.zones={hand:[],library:[],graveyard:[],exile:[],command:[]};S.players.push(q);for(const p of S.players)p.life=40;0`);
  await h.add('Kediss, Emberclaw Familiar','battlefield','p1');
  const b=await h.add('Grizzly Bears','battlefield','p1');
  const g=await h.add('Hill Giant','battlefield','p1');
  h.js(`const p=S.perms.find(p=>p.uid==='${b}');p.card={...p.card,isCommander:true};0`);
  const hit=(u,to,comb)=>{h.js(`S.pending=[];S.stack=[];emit({type:'damage',uid:'${u}',target:'P:${to}',toPlayer:'${to}',combat:${comb},n:3,srcCtl:'p1'},compute(S).X);0`);const n=h.js(`S.pending.length`);let k=0;while((h.js(`S.pending.length`)||h.js(`S.stack.length`))&&k++<4){h.js(`pushPending();0`);h.js(`resolveTop();0`);}return n;};
  const pv=()=>h.js(`['p1','p2','p3'].map(p=>P_(p).life).join('/')`);
  h.log('non commandant : déclencheurs',hit(g,'p2',true),'PV',pv());
  h.log('commandant, hors combat : déclencheurs',hit(b,'p2',false),'PV',pv());
  h.log('commandant au combat sur p2 : déclencheurs',hit(b,'p2',true),'PV',pv());
  h.log('commandant au combat sur soi : déclencheurs',hit(b,'p1',true),'PV',pv());
};
