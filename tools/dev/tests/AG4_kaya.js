// Kaya, Spirits' Justice : regard en arrière (603.10a), jeton exilé par redirection, -2 et +2. Meule puis choix à la résolution (608.2c).
module.exports=async(W,h)=>{
  const reset=()=>h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.emblems=[];S.ts={};S.mpool={};S.combat=null;S._exLk=null;for(const p of S.players){for(const z of Object.keys(p.zones))p.zones[z]=[];p.life=40;}pick=null;toast='';S.active='p1';S.phase='main1';0`);
  const names=()=>h.js(`S.pending.map(t=>t.srcName+' ['+(t.ev?.list||[]).length+']').join(', ')||'aucun'`);
  const act=(kaya,i,tg,tg2)=>h.js(`(()=>{const a=S.perms.find(x=>x.uid==='${kaya}').card.activations[${i}];S.pending=[{uid:'k'+S.nextId++,srcUid:'${kaya}',srcName:'Kaya',controller:'p1',ab:{kind:'triggered',text:a.label,do:a.actions,target:a.target,target2:a.target2,maxTargets2:a.maxTargets2,minTargets2:a.minTargets2}}];pushPending();0})()`);
  const flow=()=>{const Q=[];for(let g=0;g<20&&h.js(`!!pick&&pick.mode==='choice'`);g++){const q=h.js(`pick.qs[pick.i]`);Q.push(q.opts?q.opts.map(o=>o[1]).join('/'):q.q.slice(0,40));h.js(`answer(${JSON.stringify(q.pickN?q.opts.slice(-1).map(o=>o[0]):[q.a[0][0]])})`);}return Q;};
  // Kaya exilée avant la créature, dans le même événement
  reset();const k=await h.add("Kaya, Spirits' Justice"),b=await h.add('Grizzly Bears');
  h.js(`R=compute(S);S._zb=(S._zb||0)+1;removePerm('${k}','exile',compute(S).X);removePerm('${b}','exile',compute(S).X);0`);
  h.log('Kaya puis ours, en même temps :',names());
  reset();const k1=await h.add("Kaya, Spirits' Justice"),b1=await h.add('Grizzly Bears');
  h.js(`R=compute(S);S._zb=(S._zb||0)+1;removePerm('${k1}','exile',compute(S).X);S._zb++;removePerm('${b1}','exile',compute(S).X);0`);
  h.log('Kaya déjà partie :',names());
  // jeton mourant sous Rest in Peace
  reset();await h.add("Kaya, Spirits' Justice");await h.add('Rest in Peace','battlefield','p2');
  h.js(`R=compute(S);doActs?0:0`.replace('doActs?0:0','0'));
  const t=await h.add('Grizzly Bears');h.js(`S.perms.find(p=>p.uid==='${t}').card.token=true;R=compute(S);removePerm('${t}','gy',compute(S).X);0`);
  h.log('jeton sous Rest in Peace :',names());
  // -2
  reset();const k2=await h.add("Kaya, Spirits' Justice"),m=await h.add('Grizzly Bears'),g=await h.add('Hill Giant','battlefield','p2');
  h.js(`R=compute(S);openCheck(null,null,'ability','${k2}',2);pick.sel={'0':['${m}'],'0b':['${g}']};render();doStack();0`);
  h.log('-2 pile :',h.js(`S.stack.length+' '+JSON.stringify(S.stack[0]?.units.map(u=>[u.targets.length,(u.targets2||[]).length]))`));
  h.js(`resolveTop();0`);h.log('-2 exil :',h.js(`S.players.map(p=>p.id+':'+Z(p.id,'exile').map(e=>e.card.name).join('/')).join(' ')`),'| déclencheur',names());
  // +2 : les cartes surveillées sont proposées à l'exil
  reset();const k3=await h.add("Kaya, Spirits' Justice");for(const n of ['Forest','Air Elemental'])await h.add(n,'library');await h.add('Hill Giant','graveyard','p2');
  h.js(`R=compute(S);openCheck(null,null,'ability','${k3}',0);render();doStack();resolveTop();0`);
  const Q=[];for(let g2=0;g2<8&&h.js(`!!pick&&pick.mode==='choice'`);g2++){const q=h.js(`pick.qs[pick.i]`);Q.push(q.opts.map(o=>o[1]).join('/'));const want=q.key.startsWith('y:')?q.opts.map(o=>o[0]):[(q.opts.find(o=>/Air/.test(o[1]))||q.opts[0])[0]];h.js(`answer(${JSON.stringify(want)})`);}
  h.log('+2 choix :',Q.join(' | '));
  h.log('+2 exil :',h.js(`Z('p1','exile').map(e=>e.card.name).join('/')`),'| déclencheur',names());
  // meule puis choix (option late)
  reset();for(const n of ['Serra Angel','Island','Air Elemental'])await h.add(n,'library');
  const cc=await h.add('Corpse Churn','hand');
  h.js(`R=compute(S);const c=Z('p1','hand')[0].card;takeCard('${cc}');S.stack=[{uid:'s3',kind:'spell',name:c.name,controller:'p1',owner:'p1',card:c,src:{controller:'p1',colors:['B'],types:['Instant'],kws:[],name:c.name},units:[{actions:c.spell.actions,targets:[],parts:[]}]}];resolveTop();0`);
  h.log('Corpse Churn propose :',flow().join(' | '));
  h.log('main :',h.js(`Z('p1','hand').map(e=>e.card.name).join('/')`));
};
