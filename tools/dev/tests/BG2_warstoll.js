// War's Toll : si une créature d'un adversaire attaque, toutes les siennes attaquent si possible (508.1d).
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.emblems=[];S.active='p2';S.phase='attack';S.turn=3;S.combat=null;0`);
  await h.add("War's Toll",'battlefield','p1');
  const a=await h.add('Grizzly Bears','battlefield','p2'),b=await h.add('Grizzly Bears','battlefield','p2');
  h.js(`S.perms.forEach(p=>p.enteredTurn=0);0`);
  const iss=sel=>h.js(`(()=>{R.X=compute(S).X;atkSel=${sel};const n=attackIssues(R.X).filter(x=>/War/.test(x)).length;atkSel={};return n})()`);
  h.log('aucun attaquant :',await iss(`{}`));
  h.log('un seul des deux :',await iss(`{'${a}':'p1'}`));
  h.log('les deux :',await iss(`{'${a}':'p1','${b}':'p1'}`));
  h.js(`S.perms.find(p=>p.uid==='${b}').tapped=true;0`);
  h.log('autre engagé :',await iss(`{'${a}':'p1'}`));
  h.js(`S.perms.find(p=>p.uid==='${b}').tapped=false;S.active='p1';0`);
  const c=await h.add('Grizzly Bears','battlefield','p1'),d=await h.add('Grizzly Bears','battlefield','p1');
  h.js(`S.perms.forEach(p=>p.enteredTurn=0);0`);
  h.log('tour du contrôleur :',await iss(`{'${c}':'p2'}`));
};
