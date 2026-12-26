// Volo : le Journal note un type de créature par sort de créature, la capacité pioche une carte par type noté
module.exports=async(W,h)=>{
  const drain=(want)=>h.js(`(()=>{let g=0;const ans=()=>{let n=0;while(pick&&n++<9){const q=pick.qs[pick.i];const o=q.a.find(o=>o[0]==='${want||''}')||q.a[0];answer(o[0]);}};ans();pushPending();ans();while(S.stack.length&&g++<8){resolveTop();ans();pushPending();ans();}return 0})()`);
  const put=(n,pid,o)=>h.jsa(`const c=clone(await dbCard(${JSON.stringify(n)}));const p=addPerm(c,'${pid}',${JSON.stringify(o||{})});return p.uid`);
  const reset=()=>h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];pick=null;S.active='p1';S.phase='main1';0`);
  for(let i=0;i<6;i++)await h.add('Island','library','p1');
  reset();const v=await put('Volo, Itinerant Scholar','p1');h.js(`emit({type:'etb',uid:'${v}'},compute(S).X);0`);await drain();
  const noted=()=>h.js(`const j=S.perms.find(p=>p.card.name==="Volo's Journal");j?(j.notedTypes||[]).join(','):'pas de Journal'`);
  const cast=async(n,want)=>{await h.jsa(`const c=clone(await dbCard(${JSON.stringify(n)}));emit({type:'cast',player:'p1',card:c,stackUid:'x'+(S.nextId++)},compute(S).X);return 0`);await drain(want);h.log('lance',n,': notés',await noted());};
  await cast('Grizzly Bears');await cast('Grizzly Bears');await cast('Llanowar Elves','Druid');await cast('Llanowar Elves');await cast('Llanowar Elves');await cast('Sol Ring');
  const before=await h.js(`Z('p1','hand').length`);
  h.js(`const p=S.perms.find(p=>p.card.name==='Volo, Itinerant Scholar'),j=S.perms.find(p=>p.card.name==="Volo's Journal");const a=p.card.activations[0];S.stack.push({uid:'s'+(S.nextId++),kind:'ability',name:p.card.name,text:a.label,card:p.card,controller:'p1',src:p.card,srcUid:p.uid,perm:null,units:[{...unitOf(a,''),targets:[j.uid],targets2:[]}],params:{},forced:false,thisAb:null});resolveTop();0`);
  h.log('pioche',(await h.js(`Z('p1','hand').length`))-before);
};
