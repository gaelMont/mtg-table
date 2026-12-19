// Misleading Signpost : à l'entrée pendant la déclaration des attaquants, on rechoisit ce que la créature attaquante attaque (506.3, 603.2).
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.emblems=[];pick=null;S.active='p1';S.phase='attack';S.turn=3;0`);
  const a=await h.add('Grizzly Bears','battlefield','p1');
  const w=await h.add('The Eternal Wanderer','battlefield','p2');
  h.js(`S.combat=null;ensureCombat();S.combat.attackers[${JSON.stringify(a)}]='p2';S.combat.declaredA=true;0`);
  const def=()=>{const d=h.js(`String(S.combat.attackers[${JSON.stringify(a)}])`);return d==='W:'+w?'planeswalker':d;};
  const enter=async()=>{await h.jsa(`const c=await dbCard('Misleading Signpost');const p=addPerm(clone(c),'p2',{enteredTurn:S.turn});S.pending=[];S.stack=[];emit({type:'etb',uid:p.uid},compute(S).X);pushPending();return 1`);};
  const resolve=(pickOpt)=>{h.js(`resolveTop();0`);let k=0;while(h.js(`!!pick`)&&k++<6){const q=h.js(`pick.qs[pick.i].key`);const o=h.js(`JSON.stringify((pick.qs[pick.i].opts||pick.qs[pick.i].a||[]).map(x=>x[0]))`);h.log('  question :',q.replace(/\d+/g,'N'),'options :',o.replace(new RegExp(w,'g'),'PW'));
    h.js(q==='may'?`answer('yes')`:q.startsWith('cc:')?`answer(${JSON.stringify(pickOpt)})`:`answer('y')`);}};
  h.log('défenseur initial :',def());
  await enter();h.log('pile :',h.js(`S.stack.length`));
  resolve('W:'+w);
  h.log('après Signpost, défenseur :',def());
  // hors de l'étape de déclaration (principale 2) : rien ne se déclenche
  h.js(`S.phase='main2';S.stack=[];S.pending=[];0`);
  await enter();h.log('en main 2, pile :',h.js(`S.stack.length`));
  // sans planeswalker : un seul défenseur possible, aucune question
  h.js(`S.phase='attack';S.stack=[];S.pending=[];S.perms=S.perms.filter(p=>p.uid!==${JSON.stringify(w)});S.combat.attackers[${JSON.stringify(a)}]='p2';0`);
  await enter();resolve('p2');h.log('sans planeswalker, défenseur :',def());
};
