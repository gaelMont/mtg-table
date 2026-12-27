// Débordement sur les flancs (702.25a) : la créature bloqueuse sans cette capacité reçoit -1/-1.
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];pick=null;S.active='p1';S.phase='block';0`);
  const k=await h.add('Knight of the Holy Nimbus');const b=await h.add('Grizzly Bears','battlefield','p2');
  h.js(`const C=ensureCombat();C.attackers['${k}']='P:p2';C.blockers['${b}']='${k}';C.blocked['${k}']=true;emit({type:'blocks',uid:'${b}',attacker:'${k}',blocked:'${k}'},compute(S).X);0`);
  h.log('déclenchées :',h.js(`S.pending.map(t=>t.srcName+' '+t.ab.text.slice(0,40)).join(' ; ')||'aucune'`));
};
