// Zagras : blessures de combat d'une de tes créatures sur un planeswalker, détruis-le ; hors combat, rien.
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.emblems=[];0`);
  await h.add('Zagras, Thief of Heartbeats','battlefield','p1');
  const g=await h.add('Grizzly Bears','battlefield','p1');
  const w=await h.add('Jace Beleren','battlefield','p2');
  const res=()=>h.js(`for(let i=0;i<8&&(S.stack.length||S.pending.length);i++){pushPending();if(S.stack.length)resolveTop();}0`);
  const hit=(c)=>h.js(`dealDmg(S.perms.find(p=>p.uid==='${g}'),'${w}',1,${c},compute(S).X);pushPending();0`);
  const has=()=>h.js(`S.perms.some(p=>p.uid==='${w}')`);
  await hit(false);await res();h.log('hors combat, planeswalker présent :',has());
  await hit(true);await res();h.log('au combat, planeswalker présent :',has());
};
