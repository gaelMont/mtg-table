// Slave of Bolas : contrôle permanent, dégel, célérité, sacrifice à la prochaine étape de fin
module.exports=async(W,h)=>{
  const sl=await h.add('Slave of Bolas','hand','p1');
  const b=await h.add('Grizzly Bears','battlefield','p2');
  h.js(`S.perms.find(x=>x.uid==='${b}').tapped=true;0`);
  h.js(`const e=Z('p1','hand').find(x=>x.card.name==='Slave of Bolas');S.stack.push({uid:'s'+(S.nextId++),kind:'spell',name:e.card.name,text:e.card.oracle,card:e.card,controller:'p1',src:e,srcUid:null,perm:null,units:[{...unitOf(e.card.spell,''),targets:['${b}'],targets2:[]}],params:{},forced:false,thisAb:null});0`);
  const info=()=>h.js(`(()=>{const p=S.perms.find(x=>x.card.name==='Grizzly Bears');if(!p)return 'absent ; cimetière p2 '+Z('p2','graveyard').length;const o=compute(S).X.objs[p.uid];return 'contrôleur '+o.controller+', engagé '+!!p.tapped+', célérité '+(o.kw||o.abilities||[]).map(a=>a.name||a).includes('Haste')})()`);
  h.log('avant',await info());
  h.js(`resolveTop();0`);
  h.log('après sort',await info(),'délayés',h.js(`S.delayed.length`));
  h.js(`S.active='p1';enterStep('end');pushPending();let g=0;while(S.stack.length&&g++<9)resolveTop();0`);
  h.log('après étape de fin',await info());
};
