// The Eternal Wanderer : pas plus d'une créature ne peut l'attaquer par combat ; l'attaque contre le joueur reste libre (508.1c).
module.exports=async(W,h)=>{
  const iss=(sel,v)=>h.js(`(()=>{const X=compute(S).X;${sel}=${v};const r=attackIssues(X);return r.length?r.length+' problème(s)':'légal'})()`);
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.emblems=[];S.active='p1';S.phase='attack';S.turn=3;0`);
  const w=await h.add('The Eternal Wanderer','battlefield','p2');
  const a1=await h.add('Grizzly Bears','battlefield','p1'),a2=await h.add('Grizzly Bears','battlefield','p1');
  h.js(`S.perms.forEach(p=>{p.summoningSick=false;p.enteredTurn=1});0`);
  h.log('2 attaquants contre le planeswalker :',iss('atkSel',`{'${a1}':'${w}','${a2}':'${w}'}`));
  h.log('1 attaquant contre le planeswalker :',iss('atkSel',`{'${a1}':'${w}'}`));
  h.log('2 attaquants contre le joueur :',iss('atkSel',`{'${a1}':'p2','${a2}':'p2'}`));
  h.log('1 contre lui, 1 contre le joueur :',iss('atkSel',`{'${a1}':'${w}','${a2}':'p2'}`));
};
