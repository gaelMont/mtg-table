// Cleaver Skaab : deux jetons copies de la créature sacrifiée en coût (707.2, 608.2h).
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='main1';0`);
  const sk=await h.add('Cleaver Skaab'),z=await h.add('Diregraf Ghoul');
  for(let i=0;i<3;i++)await h.add('Island');
  h.js(`S.perms.forEach(p=>{p.enteredTurn=0;p.tapped=false});render();openCheck(S.perms.find(p=>p.uid==='${sk}').card,'p1','ability','${sk}',0);pick.xs={0:['${z}']};render();doStack();0`);
  h.log('pile',h.js('S.stack.length'),'ghoul',h.js(`S.perms.some(p=>p.uid==='${z}')`));
  h.js(`resolveTop();0`);
  h.log(h.js(`S.perms.filter(p=>p.card.name==='Diregraf Ghoul').map(p=>(p.card.token?'jeton ':'carte ')+compute(S).X.objs[p.uid].p+'/'+compute(S).X.objs[p.uid].t).join(', ')`));
};
