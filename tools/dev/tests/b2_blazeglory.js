// Blaze of Glory : combat avant les blocages ; la créature d'un joueur qui se défend peut bloquer n'importe quel nombre de créatures et bloque chaque attaquante si possible (509.1a, 509.1c).
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];['p1','p2'].forEach(p=>{for(const z of ['hand','graveyard','library'])Z(p,z).length=0});0`);
  const a1=await h.add('Grizzly Bears','battlefield','p1');
  const a2=await h.add('Hill Giant','battlefield','p1');
  const d1=await h.add('Serra Angel','battlefield','p2');
  const d2=await h.add('Runeclaw Bear','battlefield','p2');
  await h.add('Blaze of Glory','hand','p1');
  const can=ph=>h.jsa(`const c=clone(await dbCard('Blaze of Glory'));S.active='p1';S.phase='${ph}';S.stack=[];pick={mode:'check',card:c,player:'p1',fromZone:'hand'};const t=timing(c,'p1','cast');pick=null;return t.ok?'autorisé':'interdit'`);
  for(const ph of ['main1','bcombat','attack','block','end'])h.log('lancer en',ph,await can(ph));
  h.js(`S.active='p1';S.phase='attack';ensureCombat();S.combat.attackers['${a1}']='p2';S.combat.attackers['${a2}']='p2';0`);
  const legal=u=>h.js(`legalAny('${u}',{types:['Creature'],ctlDefendingAny:1},{controller:'p1'},compute(S).X).ok`);
  h.log('cible : créature attaquante de p1',legal(a1));
  h.log('cible : créature de p2',legal(d1));
  h.js(`const e=Z('p1','hand').find(x=>x.card.name==='Blaze of Glory');Z('p1','hand').splice(Z('p1','hand').indexOf(e),1);const uid='s'+(S.nextId++);S.stack.push({uid,kind:'spell',name:e.card.name,text:e.card.oracle,card:e.card,controller:'p1',src:{...e,controller:'p1'},srcUid:null,perm:null,units:[{...unitOf(e.card.spell,''),targets:['${d1}'],targets2:[]}],params:{},forced:false,thisAb:null});emit({type:'cast',player:'p1',card:e.card,stackUid:uid});pushPending();resolveTop();0`);
  const X=()=>h.js(`(()=>{const X=compute(S).X;R.X=X;return 1})()`);X();
  h.log('blockExtra de la cible',h.js(`compute(S).X.objs['${d1}'].blockExtra`),'de l\'autre',h.js(`compute(S).X.objs['${d2}'].blockExtra||0`));
  const iss=(sel,sel2)=>h.js(`(()=>{blkSel=${JSON.stringify(sel)};blkSel2=${JSON.stringify(sel2)};const X=compute(S).X;R.X=X;return blockIssues(X).join(' | ')||'aucun'})()`);
  h.log('aucun bloc :',await iss({},{}));
  h.log('bloque une seule :',await iss({[d1]:a1},{}));
  h.log('bloque les deux :',await iss({[d1]:a1},{[d1]:[a2]}));
  h.log('l\'autre créature n\'est pas obligée :',await iss({[d1]:a1},{[d1]:[a2]}));
};
