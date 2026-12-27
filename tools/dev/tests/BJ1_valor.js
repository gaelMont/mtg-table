// Valor Made Real : la créature ciblée peut bloquer n'importe quel nombre de créatures ce tour-ci (509.1a, 509.1b).
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];['p1','p2'].forEach(p=>{for(const z of ['hand','graveyard','library'])Z(p,z).length=0});S.active='p1';S.phase='main1';0`);
  const a=[];for(let i=0;i<3;i++)a.push(await h.add('Grizzly Bears','battlefield','p1'));
  const d=await h.add('Serra Angel','battlefield','p2');
  await h.add('Valor Made Real','hand','p2');
  const before=()=>h.js(`(()=>{ensureCombat();for(const u of ${JSON.stringify(a)})S.combat.attackers[u]='p2';blkSel={'${d}':'${a[0]}'};blkSel2={'${d}':${JSON.stringify(a.slice(1))}};const X=compute(S).X;R.X=X;const r=blockIssues(X).join(' | ');blkSel={};blkSel2={};S.combat=null;return r})()`);
  h.log('sans le sort :',before());
  h.js(`const e=Z('p2','hand')[0];Z('p2','hand').splice(0,1);S.stack.push({uid:'s'+(S.nextId++),kind:'spell',name:e.card.name,text:e.card.oracle,card:e.card,controller:'p2',src:{...e,controller:'p2'},srcUid:null,perm:null,units:[{...unitOf(e.card.spell,''),targets:['${d}'],targets2:[]}],params:{},forced:false,thisAb:null});resolveTop();0`);
  const iss=()=>h.js(`(()=>{S.phase='attack';ensureCombat();for(const u of ${JSON.stringify(a)})S.combat.attackers[u]='p2';blkSel={'${d}':'${a[0]}'};blkSel2={'${d}':${JSON.stringify(a.slice(1))}};const X=compute(S).X;R.X=X;return blockIssues(X).join(' | ')||'aucun problème'})()`);
  h.log('bloque trois attaquantes :',iss());
  h.js(`S.phase='cleanup';S.effects=S.effects.filter(e=>e.duration!=='eot');0`);
  h.log('blockExtra après la fin du tour :',h.js(`compute(S).X.objs['${d}'].blockExtra||0`));
};
