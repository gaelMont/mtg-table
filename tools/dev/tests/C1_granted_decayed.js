// Ghouls' Night Out : « decayed » accordé à l'exécution (702.147a) : ne bloque pas, sacrifiée à la fin du combat après avoir attaqué.
module.exports=async(W,h)=>{
  const reset=()=>h.js(`pick=null;S.perms=[];S.stack=[];S.pending=[];S.delayed=[];S.effects=[];S.active='p1';S.phase='main1';S.players.forEach(p=>{Z(p.id,'graveyard').length=0;Z(p.id,'hand').length=0;});0`);
  const show=()=>h.js(`render();S.perms.map(p=>{const o=R.X.objs[p.uid];return o.name+' ['+o.controller+'] '+o.sub.join('/')+' '+o.colors.join('')+' +'+(p.counters['+1/+1']||0)}).sort().join(' ; ')||'vide'`);
  const answer=()=>{for(let g=0;g<6&&h.js(`!!pick?.qs`);g++){const q=h.js(`pick.qs[pick.i]`);const v=q.opts?q.opts.slice(0,q.pickN||1).map(o=>o[0]):(q.a?q.a[0][0]:'y');h.js(`answer(${JSON.stringify(v)})`);}};
  const run=()=>{for(let g=0;g<6&&h.js(`!!(S.pending.length||S.stack.length)`);g++){h.js(`if(S.pending.length)pushPending();if(S.stack.length)resolveTop();render();0`);answer();}};
  const cast=async(name,targets=[])=>{const id=await h.add(name,'hand','p1');
    h.js(`{const e=takeCard('${id}').e;S.stack.push({uid:'s'+(S.nextId++),kind:'spell',name:e.card.name,text:e.card.oracle,card:e.card,controller:'p1',owner:'p1',src:{...e,controller:'p1'},srcUid:null,perm:null,units:[{...unitOf(e.card.spell,''),targets:${JSON.stringify(targets)},targets2:[]}],params:{X:3},forced:false,thisAb:null});resolveTop();render();}0`);answer();};
  reset();await h.add('Grizzly Bears','graveyard','p1');await h.add('Serra Angel','graveyard','p2');const att=await h.add('Hill Giant','battlefield','p2');
  await cast("Ghouls' Night Out");h.log('revenues :',show());
  const u=h.js(`S.perms.find(p=>p.card.name==='Grizzly Bears').uid`);
  h.log('mot-clé / capacités :',h.js(`(()=>{const o=compute(S).X.objs['${u}'];return hasKw(o,'Decayed')+' '+o.abilities.filter(a=>a.hid).map(a=>a.kind).join(',')})()`));
  h.log('peut bloquer :',h.js(`(()=>{const X=compute(S).X;S.active='p2';const r=canBlock(S.perms.find(x=>x.uid==='${u}'),X.objs['${u}'],X.objs['${att}'],X);S.active='p1';return r.length?'non':'oui'})()`));
  h.js(`S.active='p1';S.phase='attack';S.perms.forEach(p=>{p.sick=false;p.enteredTurn=0});atkSel={'${u}':'p2'};declareAttackers(true);pushPending();for(let i=0;i<5&&S.stack.length;i++)resolveTop();0`);
  h.log('présente avant la fin du combat :',h.js(`S.perms.some(p=>p.uid==='${u}')`));
  h.js(`S.stack=[];S.pending=[];S.combat&&(S.combat.fsDone=true);0`);
  for(let i=0;i<4&&h.js(`S.perms.some(p=>p.uid==='${u}')`);i++)h.js(`S.stack=[];S.pending=[];nextStep(true);pushPending();for(let k=0;k<5&&S.stack.length;k++)resolveTop();0`);
  h.log('présente après la fin du combat :',h.js(`S.perms.some(p=>p.uid==='${u}')`),'| Serra Angel reste :',h.js(`S.perms.some(p=>p.card.name==='Serra Angel')`));
};
