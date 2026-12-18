// Jareth, Leonine Titan : +7/+7 quand il bloque, protection contre la couleur choisie pour {W} (702.16)
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.active='p2';0`);
  const j=await h.add('Jareth, Leonine Titan','battlefield','p1');
  const att=await h.add('Grizzly Bears','battlefield','p2');
  const pt=()=>h.js(`(()=>{const o=compute(S).X.objs[${JSON.stringify(j)}];return o.p+'/'+o.t})()`);
  h.log('au repos',await pt());
  h.js(`ensureCombat();S.combat.attackers={${JSON.stringify(att)}:'P:p1'};S.combat.blockers={${JSON.stringify(j)}:${JSON.stringify(att)}};const X=compute(S).X;R.X=X;emit({type:'blocks',uid:${JSON.stringify(j)},attacker:${JSON.stringify(att)}},X);pushPending();resolveTop();0`);
  h.log('après avoir bloqué',await pt());
  const run=(col)=>h.jsa(`const g=S.perms.find(p=>p.uid===${JSON.stringify(j)});const ab=g.card.activations[0];S.effects=S.effects.filter(e=>!e.prot);S.stack=[];S.pending=[];
    S.pending.push({uid:'t'+(S.nextId++),srcUid:g.uid,controller:'p1',ab:{kind:'triggered',text:ab.label,do:ab.actions},ev:{},src:{controller:'p1',colors:['W'],types:['Creature'],name:g.card.name,uid:g.uid,kws:[]},sel:[]});
    pushPending();resolveTop(new Proxy({},{get:(t,k)=>String(k).startsWith('cp:')?'${col}':undefined}));return 1`);
  const prot=()=>h.js(`(()=>{const X=compute(S).X;return protQualities(X.objs[${JSON.stringify(j)}]).join(',')||'aucune'})()`);
  const hit=(cols)=>h.js(`(()=>{const X=compute(S).X;R.X=X;const o=X.objs[${JSON.stringify(j)}];return protQualities(o).some(q=>protects(q,{colors:${JSON.stringify(cols)},types:['Creature'],name:'x'}))})()`);
  h.log('protection avant',await prot());
  await run('G');
  h.log('protection après choix vert',await prot());
  h.log('source verte',await hit(['G']));
  h.log('source rouge',await hit(['R']));
  h.log('coût et ciblage',await h.js(`(()=>{const a=S.perms.find(p=>p.uid===${JSON.stringify(j)}).card.activations[0];return a.mana+' '+!!a.target+' '+a.actions.map(x=>x.do).join(',')})()`));
};
