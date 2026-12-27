// Détention (701.35a) : effet sur le permanent, pas une capacité : « perd toutes les capacités » ne la retire pas
module.exports=async(W,h)=>{
  const t=await h.add('Llanowar Elves','battlefield','p2');
  h.js(`S.stack=[];S.pending=[];S.active='p1';0`);
  await h.add('Azorius Arrester','battlefield','p1');
  h.js(`emit({type:'etb',uid:S.perms[S.perms.length-1].uid});pushPending();0`);
  if(h.js(`!!S.pending.length`))h.js(`S.pending[0].sel=['${t}'];0`);
  h.js(`if(S.pending.length&&!S.stack.length)pushPending();0`);
  const st=()=>h.js(`(()=>{const X=compute(S).X,o=X.objs['${t}'];return 'attaque '+(rulesOf(X,['cantAttackBlock']).some(r=>inRule(r.r.affects,r.src,o.uid,X))?'interdite':'permise')+', activation '+(actBlocked(o,'p2',X,true)?'interdite':'permise')+', capacités '+o.abilities.length})()`);
  const has=h.js(`S.stack.length`);if(has){h.js(`if(S.stack[0].units?.length)S.stack[0].units[0].targets=['${t}'];resolveTop();0`);}
  h.log('détenu :',st());
  h.js(`S.effects.push({uid:'eX',name:'Humilité',label:'x',ts:S.nextTs++,parts:[{layer:'6',op:'removeAllAbilities'}],locked:['${t}'],controller:'p1',params:{},duration:'perm'});render()`);
  h.log('après perte des capacités :',st());
};
