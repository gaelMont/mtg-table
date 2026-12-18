// Whip of Erebos : retour avec célérité, exil à la prochaine étape de fin, exil à la place si le permanent quitte le champ de bataille (614.1a)
module.exports=async(W,h)=>{
  const whip=await h.add('Whip of Erebos','battlefield','p1');
  const bear=await h.add('Grizzly Bears','graveyard','p1');
  h.js(`const p=S.perms.find(x=>x.uid==='${whip}');const e=p.card.activations[0];S.stack.push({uid:'s'+(S.nextId++),kind:'ability',name:'Whip of Erebos',text:e.label,card:p.card,controller:'p1',src:p,srcUid:p.uid,perm:null,units:[{...unitOf(e,''),targets:['Z:${bear}'],targets2:[]}],params:{},forced:false,thisAb:e});resolveTop();0`);
  const info=()=>h.js(`(()=>{const p=S.perms.find(x=>x.card.name==='Grizzly Bears');const X=compute(S).X;const o=p&&X.objs[p.uid];return p?('champ de bataille, célérité '+(o.kw||o.abilities||[]).map(a=>a.name||a).includes('Haste')+', exil si part '+!!p.exileOnLeave):'absent ; cimetière '+Z('p1','graveyard').length+' exil '+Z('p1','exile').length})()`);
  h.log('après activation',await info());
  h.log('délayés',h.js(`S.delayed.length`));
  h.js(`S.active='p1';enterStep('end');pushPending();0`);h.log('pile à l\'étape de fin',h.js(`S.stack.length`));
  h.js(`while(S.stack.length)resolveTop();0`);h.log('après étape de fin',await info());
  // seconde copie : mort avant l'étape de fin
  const b2=await h.add('Grizzly Bears','graveyard','p1');
  h.js(`const p=S.perms.find(x=>x.card.name==='Whip of Erebos');p.tapped=false;const e=p.card.activations[0];S.stack.push({uid:'s'+(S.nextId++),kind:'ability',name:'Whip of Erebos',text:e.label,card:p.card,controller:'p1',src:p,srcUid:p.uid,perm:null,units:[{...unitOf(e,''),targets:['Z:${b2}'],targets2:[]}],params:{},forced:false,thisAb:e});resolveTop();0`);
  h.js(`const p=S.perms.find(x=>x.card.name==='Grizzly Bears');removePerm0(p.uid,'gy',compute(S).X);0`);
  h.log('après mort',await info());
};
