// Mirror March : un jeton copie par tirage gagné avant le premier perdu, avec célérité, exilé à la prochaine étape de fin.
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.delayed=[];pick=null;S.active='p1';S.phase='main1';0`);
  await h.add('Mirror March','battlefield','p1');
  h.log(await h.jsa(`return (await dbCard('Mirror March')).cov;`));
  for(const seq of ['[true,true,false]','[false]']){
    await h.jsa(`const gb=await dbCard('Grizzly Bears');(()=>{S.perms=S.perms.filter(p=>p.card.name==='Mirror March');S.pending=[];S.stack=[];S.delayed=[];const q=${seq};let i=0;coin=()=>i<q.length?q[i++]:false;const p=addPerm(clone(gb),'p1',{enteredTurn:S.turn});emit({type:'etb',uid:p.uid});for(let n=0;n<6&&(S.pending.length||S.stack.length);n++){if(S.pending.length)pushPending();else resolveTop();}})();0`);
    h.log(await h.js(`(()=>{const X=compute(S).X;return S.perms.map(p=>{const o=X.objs[p.uid];return o.name+(p.card.token?' (jeton'+(o.abilities.some(a=>a.name==='Haste')?', célérité':'')+')':'')}).join(', ')+' | différés '+(S.delayed||[]).map(d=>d.step+':'+(d.remembered||[]).length).join(',')})()`));
  }
};
