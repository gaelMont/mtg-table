// Frontier Warmonger : déclenchement par adversaire ou planeswalker adverse attaqué (508.1m), menace aux attaquants concernés
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.emblems=[];S.delayed=[];S.active='p1';S.phase='attack';S.turn=3;0`);
  await h.add('Frontier Warmonger','battlefield','p1');
  const a1=await h.add('Grizzly Bears','battlefield','p1');
  const a2=await h.add('Grizzly Bears','battlefield','p2');
  const mine=await h.add('Jace Beleren','battlefield','p1');
  const theirs=await h.add('Jace Beleren','battlefield','p2');
  const menace=u=>h.js(`hasKw(compute(S).X.objs['${u}'],'Menace')?'oui':'non'`);
  const atk=(label,who,def,u)=>{h.js(`S.effects=[];emit({type:'attackedOne',player:'${who}',defender:'${def}',attackers:['${u}']},compute(S).X);let g=0;while((S.pending.length||S.stack.length)&&g++<10){if(S.pending.length){pushPending();continue;}resolveTop();}0`);h.log(label,': menace',menace(u));};
  atk('p1 attaque p2','p1','p2',a1);
  atk('p1 attaque le planeswalker de p2','p1','W:'+theirs,a1);
  atk('p2 attaque p1','p2','p1',a2);
  atk('p2 attaque le planeswalker de p1','p2','W:'+mine,a2);
};
