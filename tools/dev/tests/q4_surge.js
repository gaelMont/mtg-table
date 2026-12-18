// Surge Engine : perd Défenseur et devient injouable à bloquer (permanent), devient bleu 5/4 seulement sans Défenseur, pioche 3 une fois si bleu.
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.active='p1';S.phase='main1';0`);
  const u=await h.add('Surge Engine','battlefield','p1');
  const st=()=>h.js(`(()=>{const o=compute(S).X.objs['${u}'];return o.p+'/'+o.t+' couleurs='+(o.colors||[]).join('')+' défenseur='+(o.abilities.some(a=>a.kind==='keyword'&&a.name==='Defender'))+' injouable='+(o.abilities.some(a=>a.rule&&a.rule.type==='cantBlockBy'))})()`);
  h.log('départ :',st());
  const act=(i)=>{h.js(`S.stack=[];S.pending=[];openCheck(null,null,'ability','${u}',${i});doStack();0`);for(let k=0;k<6&&h.js(`!!pick`);k++){const q=h.js(`pick.qs[pick.i]`);h.js(`answer(${JSON.stringify(q.opts?[q.opts[0][0]]:'yes')})`);}h.js(`for(let i=0;i<5&&S.stack.length;i++)resolveTop();0`);};
  const ok=i=>h.js(`(()=>{const a=S.perms.find(p=>p.uid==='${u}').card.activations[${i}];return !a.cond||cond(a.cond,compute(S).X,{src:'${u}',controller:'p1'})})()`);
  h.log('{2}{U} activable avec Défenseur :',ok(1),'; {4}{U}{U} activable (non bleu) :',ok(2));
  act(0);h.log('après {U} :',st(),'; {2}{U} activable :',ok(1));
  act(1);h.log('après {2}{U} :',st(),'; {4}{U}{U} activable (bleu) :',ok(2));
};
