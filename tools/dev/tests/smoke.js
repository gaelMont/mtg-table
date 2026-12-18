// Vérifie que le moteur se charge et qu'une créature arrive sur le champ de bataille.
module.exports=async(W,h)=>{
  const u=await h.add('Grizzly Bears','battlefield','p1');
  h.log('perm',h.js(`(S.perms.find(p=>p.uid===${JSON.stringify(u)})||{}).card?.name`));
  h.log('compte p1',h.js(`S.perms.filter(p=>p.controller==='p1').length`));
};
