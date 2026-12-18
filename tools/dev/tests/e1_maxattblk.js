// Mirri : attaquants limités à un seul contre toi tant qu'elle est engagée (508.1c) ; ses adversaires ne bloquent qu'avec une créature ce combat (509.1b). Silent Arbiter : même mécanisme au total.
module.exports=async(W,h)=>{
  const iss=(fn,sel,v)=>h.js(`(()=>{const X=compute(S).X;${sel}=${v};const r=${fn}(X);return r.length?r.length+' problème(s)':'légal'})()`);
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.emblems=[];S.active='p1';S.phase='attack';S.turn=3;0`);
  const m=await h.add('Mirri, Weatherlight Duelist','battlefield','p2');
  const a1=await h.add('Grizzly Bears','battlefield','p1'),a2=await h.add('Grizzly Bears','battlefield','p1');
  h.js(`S.perms.forEach(p=>{p.summoningSick=false;p.enteredTurn=1});0`);
  h.log('Mirri dégagée, 2 attaquants contre p2 :',iss('attackIssues','atkSel',`{'${a1}':'p2','${a2}':'p2'}`));
  h.js(`S.perms.find(p=>p.uid==='${m}').tapped=true;0`);
  h.log('Mirri engagée, 2 attaquants contre p2 :',iss('attackIssues','atkSel',`{'${a1}':'p2','${a2}':'p2'}`));
  h.log('Mirri engagée, 1 attaquant contre p2 :',iss('attackIssues','atkSel',`{'${a1}':'p2'}`));
  // Mirri attaque : l'adversaire ne bloque qu'avec une créature
  h.js(`S.perms.find(p=>p.uid==='${m}').tapped=false;S.active='p2';0`);
  const b1=await h.add('Grizzly Bears','battlefield','p1'),b2=await h.add('Grizzly Bears','battlefield','p1');
  h.js(`atkSel={'${m}':'p1'};declareAttackers(true);pushPending();for(let i=0;i<5&&S.stack.length;i++)resolveTop();0`);
  h.log('effets actifs :',h.js(`S.emblems.length`));
  h.log('2 bloqueurs adverses :',iss('blockIssues','blkSel',`{'${b1}':'${m}','${b2}':'${m}'}`));
  h.log('1 bloqueur adverse :',iss('blockIssues','blkSel',`{'${b1}':'${m}'}`));
  // Silent Arbiter : total
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.emblems=[];S.active='p1';0`);
  await h.add('Silent Arbiter','battlefield','p2');
  const c1=await h.add('Grizzly Bears','battlefield','p1'),c2=await h.add('Grizzly Bears','battlefield','p1'),d1=await h.add('Grizzly Bears','battlefield','p2'),d2=await h.add('Grizzly Bears','battlefield','p2');
  h.log('Arbiter : 2 attaquants :',iss('attackIssues','atkSel',`{'${c1}':'p2','${c2}':'p2'}`),'; 1 attaquant :',iss('attackIssues','atkSel',`{'${c1}':'p2'}`));
  h.log('Arbiter : 2 bloqueurs :',iss('blockIssues','blkSel',`{'${d1}':'${c1}','${d2}':'${c2}'}`),'; 1 bloqueur :',iss('blockIssues','blkSel',`{'${d1}':'${c1}'}`));
};
