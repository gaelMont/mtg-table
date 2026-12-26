// Urza's Armor : prévient 1 des blessures que toute source t'infligerait (615)
module.exports=async(W,h)=>{
  h.js(`pick=null;S.perms=[];S.stack=[];S.pending=[];render();0`);
  await h.add("Urza's Armor",'battlefield','p1');
  const hit=(pid,n,c)=>{h.js(`P_('${pid}').life=40;dealDmg({name:'Source',controller:'p2',colors:[],types:['Creature'],kws:[]},'P:${pid}',${n},${c},compute(S).X);0`);return 40-h.js(`P_('${pid}').life??40`);};
  h.log('3 à moi :',hit('p1',3,false),'| combat 3 :',hit('p1',3,true),'| 1 à moi :',hit('p1',1,false),'| 3 à l\'adversaire :',hit('p2',3,false));
};
