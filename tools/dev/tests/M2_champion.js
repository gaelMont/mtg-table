// Undergrowth Champion : blessures prévenues tant qu'elle a un marqueur +1/+1 ; un seul retiré pour des blessures simultanées (615.1, 510.2)
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.combat=null;0`);
  const u=await h.add('Undergrowth Champion','battlefield','p1');
  const hit=(combat)=>h.js(`(()=>{const n=[];const v=damageReps({name:'X',controller:'p2',colors:[],types:['Creature'],uid:null},'${u}',3,${combat},compute(S).X,n);const p=S.perms.find(x=>x.uid==='${u}');return 'blessures '+v+', marqueurs '+(p.counters['+1/+1']||0)})()`);
  h.log('sans marqueur :',hit(false));
  h.js(`S.perms.find(x=>x.uid==='${u}').counters['+1/+1']=2;0`);
  h.log('effet :',hit(false));
  h.log('combat, 1re source :',hit(true));
  h.log('combat, 2e source :',hit(true));
  h.js(`S.turn++;0`);h.log('tour suivant :',hit(false));
};
