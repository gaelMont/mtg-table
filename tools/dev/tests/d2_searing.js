// Searing Blaze : 1 blessure, ou 3 si une terre est arrivée sous ton contrôle ce tour (landfall) ; cible 2 = créature du joueur ciblé ou du contrôleur du planeswalker (115.3).
module.exports=async(W,h)=>{
  const cast=(tg,tg2)=>h.js(`const e=Z('p1','hand').find(x=>x.card.name==='Searing Blaze');const uid='s'+(S.nextId++);S.stack.push({uid,kind:'spell',name:e.card.name,text:e.card.oracle,card:e.card,controller:'p1',src:{...e,controller:'p1'},srcUid:null,perm:null,units:[{...unitOf(e.card.spell,''),targets:${JSON.stringify(tg)},targets2:${JSON.stringify(tg2)}}],params:{},forced:false,thisAb:null});emit({type:'cast',player:'p1',card:e.card,stackUid:uid});pushPending();resolveTop();0`);
  const st=b=>h.js(`'PV p2 '+S.players.find(p=>p.id==='p2').life+' | dégâts ours '+(S.perms.find(x=>x.uid==='${b}')?.damage||0)`);
  h.js(`S.perms=[];S.stack=[];S.active='p1';S.phase='main1';0`);
  const b=await h.add('Hill Giant','battlefield','p2');
  await h.add('Searing Blaze','hand','p1');await h.add('Searing Blaze','hand','p1');
  h.log('A sans landfall',h.js(`tcWhy({ctlOfParent:1},['${b}'],[],['P:p2'],compute(S).X)||'cible valide'`),h.js(`tcWhy({ctlOfParent:1},['${b}'],[],['P:p1'],compute(S).X)||'cible valide'`));
  cast(['P:p2'],[b]);h.log(' ',await st(b));
  h.js(`S.ts=S.ts||{};0`);await h.add('Forest','battlefield','p1');
  h.js(`emit({type:'etb',uid:S.perms.find(q=>q.card.name==='Forest').uid},compute(S).X);0`);
  h.log('B landfall');cast(['P:p2'],[b]);h.log(' ',await st(b));
};
