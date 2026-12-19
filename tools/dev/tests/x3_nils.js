// Nils, Discipline Enforcer : une créature avec des marqueurs ne peut attaquer son contrôleur ou ses planeswalkers que si l'on paie {X}, X = nombre de marqueurs (508.1h)
module.exports=async(W,h)=>{
  const tax=sel=>h.js(`(()=>{const X=compute(S).X;atkSel=${sel};return taxTotal(X).cost||'aucun'})()`);
  await h.js(`S.perms=[];S.stack=[];S.pending=[];S.emblems=[];S.active='p2';S.phase='attack';S.turn=3;S.combat=null;0`);
  await h.add('Nils, Discipline Enforcer','battlefield','p1');
  const pw=await h.add('Jace Beleren','battlefield','p1');
  const a=await h.add('Grizzly Bears','battlefield','p2'),b=await h.add('Hill Giant','battlefield','p2'),c=await h.add('Craw Wurm','battlefield','p2');
  const set=(u,o)=>h.js(`S.perms.find(p=>p.uid==='${u}').counters=${JSON.stringify(o)};0`);
  await set(b,{'+1/+1':2});await set(c,{'+1/+1':1,'shield':1});
  h.log('sans marqueur',await tax(`{'${a}':'p1'}`));
  h.log('2 marqueurs',await tax(`{'${b}':'p1'}`));
  h.log('2 sortes de marqueurs',await tax(`{'${c}':'p1'}`));
  h.log('tous',await tax(`{'${a}':'p1','${b}':'p1','${c}':'p1'}`));
  h.log('planeswalker',await tax(`{'${b}':'W:${pw}'}`));
  h.log('attaque un autre joueur',await tax(`{'${b}':'p3'}`));
};
