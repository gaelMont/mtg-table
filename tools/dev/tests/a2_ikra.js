// Ikra Shidiqi : une créature qui inflige des blessures de combat à un joueur fait gagner à son contrôleur des PV égaux à son endurance.
module.exports=async(W,h)=>{
  await h.add('Ikra Shidiqi, the Usurper','battlefield','p1');
  const wall=await h.add('Wall of Omens','battlefield','p1');
  const pv=()=>h.js(`P_('p1').life`);
  const hit=(u,combat)=>h.jsa(`const p=S.perms.find(x=>x.uid===${JSON.stringify(u)});const X=compute(S).X;dealDmg({uid:p.uid,name:p.card.name,controller:p.controller,colors:[],types:['Creature'],kws:[]},'P:p2',3,${combat},X);pushPending();let g=0;while(S.stack.length&&g++<5)resolveTop();return 1`);
  const b=await pv();await hit(wall,true);h.log('Wall of Omens (endurance 4), combat',(await pv())-b);
  const b2=await pv();await hit(wall,false);h.log('mêmes blessures hors combat',(await pv())-b2);
};
