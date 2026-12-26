// Triton Tactics : +0/+3, dégagement, puis à la prochaine fin du combat de ce tour les créatures bloquées sont engagées et restent engagées.
module.exports=async(W,h)=>{
  const reset=()=>h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.delayed=[];S.combat=null;['p1','p2'].forEach(p=>{for(const z of ['hand','graveyard','library'])Z(p,z).length=0});S.active='p2';S.phase='main1';S.ts={lifeGained:{},attackers:0,drawn:{},spells:{}};0`);
  const cast=async(t)=>{await h.add('Triton Tactics','hand','p1');h.js(`const e=Z('p1','hand')[0];takeCard(e.id);S.stack.push({uid:'s'+(S.nextId++),kind:'spell',name:e.card.name,text:e.card.oracle,card:e.card,controller:'p1',src:{...e,controller:'p1'},srcUid:null,perm:null,units:[{...unitOf(e.card.spell,''),targets:${JSON.stringify(t)},targets2:[]}],params:{},forced:false,thisAb:null});resolveTop();0`);};
  const st=u=>h.js(`(()=>{const p=S.perms.find(x=>x.uid==='${u}'),o=compute(S).X.objs['${u}'];return o.p+'/'+o.t+(p.tapped?' engagée':' dégagée')+(p.noUntapNext?' bloquée au dégagement':'')})()`);
  reset();
  const a=await h.add('Grizzly Bears','battlefield','p2'),a2=await h.add('Grizzly Bears','battlefield','p2'),b=await h.add('Grizzly Bears','battlefield','p1');
  h.js(`for(const p of S.perms)p.sick=false;S.phase='attack';atkSel={'${a}':'p1','${a2}':'p1'};declareAttackers(true);pushPending();S.phase='block';blkSel={'${b}':'${a}'};declareBlockers(true);S.perms.find(x=>x.uid==='${b}').tapped=true;0`);
  await cast([b]);
  h.log('bloqueur :',st(b));
  h.js(`S.phase='damage';dealDamage(true);enterStep('ecombat');pushPending();resolveTop();0`);
  h.log('bloquée :',st(a),'; non bloquée :',st(a2));
  // lancé après le combat : la capacité différée expire avec le tour
  reset();await cast([]);
  h.js(`S.turn=(S.turn||1)+1;enterStep('ecombat');0`);
  h.log('au tour suivant, déclenchées :',h.js(`S.pending.length`),'; différées restantes :',h.js(`S.delayed.length`));
};
