// Hooded Blightfang : une créature avec contact mortel que tu contrôles blesse un planeswalker, détruis-le (« to: planeswalker »). Sans contact mortel, rien.
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.emblems=[];['p1','p2'].forEach(p=>{for(const z of ['hand','graveyard','library'])Z(p,z).length=0});0`);
  const b=await h.add('Hooded Blightfang','battlefield','p1');
  const g=await h.add('Grizzly Bears','battlefield','p1');
  const w=await h.add('Jace Beleren','battlefield','p2');
  const res=()=>h.js(`for(let i=0;i<8&&(S.stack.length||S.pending.length);i++){pushPending();if(S.stack.length)resolveTop();}0`);
  const hit=(u)=>h.js(`dealDmg(S.perms.find(p=>p.uid==='${u}'),'${w}',1,false,compute(S).X);pushPending();0`);
  const has=()=>h.js(`S.perms.some(p=>p.uid==='${w}')`);
  await hit(g);await res();h.log('sans contact mortel, planeswalker présent :',has());
  await hit(b);await res();h.log('avec contact mortel, planeswalker présent :',has());
};
