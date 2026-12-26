// Swans of Bryn Argoll : blessures prévenues, le contrôleur de la source pioche (615.5, 615.12)
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='main1';S.players.forEach(p=>{for(const z of ['library','hand','graveyard'])Z(p.id,z).length=0});0`);
  for(let i=0;i<8;i++){await h.add('Forest','library','p1');await h.add('Island','library','p2');}
  const sw=await h.add('Swans of Bryn Argoll','battlefield','p1');
  const hit=(ctl,n,combat)=>h.js(`{const X=compute(S).X;dmgBatch={};dealDmg({controller:'${ctl}',colors:['R'],types:['Creature'],sub:[],name:'Source',uid:null,kws:[]},'${sw}',${n},${combat},X);flushBatch(X);}0`);
  const info=()=>h.js(`'mains '+Z('p1','hand').length+'/'+Z('p2','hand').length+' | blessures '+(S.perms.find(p=>p.uid==='${sw}')?.damage||0)`);
  hit('p2',3,true);h.log('3 de combat par p2',info());
  hit('p1',2,false);h.log('2 hors combat par p1',info());
  h.js(`S._noPrevNow=1;0`);hit('p2',1,false);h.js(`S._noPrevNow=0;0`);h.log('imprévenables, 1 par p2',info());
};
