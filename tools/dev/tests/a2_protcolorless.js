// Giver of Runes : protection contre l'incolore ou contre la couleur choisie (702.16), choix fait à la résolution.
module.exports=async(W,h)=>{
  const giver=await h.add('Giver of Runes','battlefield','p1');
  const bear=await h.add('Grizzly Bears','battlefield','p1');
  const run=(col)=>h.jsa(`const g=S.perms.find(p=>p.uid===${JSON.stringify(giver)});const ab=g.card.activations[0];
    S.effects=[];S.stack=[];S.pending=[];
    S.pending.push({uid:'t'+(S.nextId++),srcUid:g.uid,controller:'p1',ab:{kind:'triggered',text:ab.label,target:ab.target,do:ab.actions},ev:{},src:{controller:'p1',colors:['W'],types:['Creature'],name:'Giver of Runes',uid:g.uid,kws:[]},sel:[${JSON.stringify(bear)}]});
    pushPending();resolveTop(new Proxy({},{get:(t,k)=>String(k).startsWith('cp:')?'${col}':undefined}));return 1`);
  const prot=(name)=>h.js(`(()=>{const X=compute(S).X;const o=X.objs[${JSON.stringify(bear)}];const src={name:'${name}'};return protQualities(o).join(',')})()`);
  const hit=(cols,types)=>h.js(`(()=>{const X=compute(S).X;R.X=X;const o=X.objs[${JSON.stringify(bear)}];return protQualities(o).some(q=>protects(q,{colors:${JSON.stringify(cols)},types:${JSON.stringify(types)},name:'x'}))})()`);
  await run('C');
  h.log('qualités après choix incolore', await prot());
  h.log('source incolore (artefact) protégée', await hit([],['Artifact']));
  h.log('source verte non protégée', await hit(['G'],['Creature']));
  await run('R');
  h.log('qualités après choix rouge', await prot());
  h.log('source rouge', await hit(['R'],['Creature']));
  h.log('source incolore après choix rouge', await hit([],['Artifact']));
  h.log('choix proposés', await h.js(`(()=>{const qs=[];const g=S.perms.find(p=>p.uid===${JSON.stringify(giver)});qAct(g.card.activations[0].actions[0],{controller:'p1',srcUid:g.uid,params:{}},compute(S).X,[],'k',qs);return qs.map(q=>q.a.map(x=>x[0]).join('')).join('|')})()`));
};
