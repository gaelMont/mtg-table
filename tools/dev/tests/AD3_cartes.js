// Leonin Lightscribe (copie, 707.10), Lena (force LKI), Leaf-Crowned Elder (jeu gratuit), Lavinia (détention de masse)
module.exports=async(W,h)=>{
  const pt=()=>h.js(`(()=>{const X=compute(S).X;return S.perms.map(p=>{const o=X.objs[p.uid];return o.name.split(',')[0]+' '+o.p+'/'+o.t+(o.abilities.some(a=>a.name==='Indestructible')?' indes':'')+(rulesOf(X,['cantAttackBlock']).some(r=>r.r.act&&inRule(r.r.affects,r.src,p.uid,X))?' detenu':'')}).join(' ; ')})()`);
  const run=()=>h.js(`let n=0;while((S.pending.length||S.stack.length)&&n++<20){if(S.pending.length){pushPending();}if(!S.stack.length)break;resolveTop({});if(pick){pick=null;break;}}0`);
  const reset=()=>h.js(`S.perms=[];S.effects=[];S.stack=[];S.pending=[];S.loop=null;0`);
  h.js('S.perms=[];S.effects=[];S.stack=[];S.pending=[];0');
  // Lightscribe : une copie de sort déclenche
  await h.add('Leonin Lightscribe');
  h.js(`emit({type:'spellCopied',player:'p1',card:{name:'Shock',types:['Instant']},stackUid:'zz'},compute(S).X);0`);run();
  h.log('copie',await pt());
  // Lena : sacrifiée, force 3
  reset();const l=await h.add('Lena, Selfless Champion');await h.add('Grizzly Bears');await h.add('Hill Giant');
  h.js(`const p=S.perms.find(x=>x.uid===${JSON.stringify(l)});const c=p.card;const ac=c.activations[0];const X=compute(S).X;removePerm(p.uid,'gy',X,{sac:1});S.stack.push({uid:'sl',kind:'ability',name:c.name,text:ac.label,card:c,controller:'p1',srcUid:${JSON.stringify(l)},perm:null,units:[{...unitOf(ac,''),targets:[],targets2:[]}],params:{},forced:false,thisAb:ac});resolveTop({});0`);
  h.log('Lena',await pt());
  // Lavinia : permanents adverses non-terrains de VM 4 ou moins
  reset();await h.add('Grizzly Bears','battlefield','p2');await h.add('Serra Angel','battlefield','p2');await h.add('Llanowar Elves','battlefield','p2');await h.add('Grizzly Bears');
  const lv=await h.add('Lavinia of the Tenth');
  h.js(`emit({type:'etb',uid:${JSON.stringify(lv)}},compute(S).X);0`);run();
  h.log('Lavinia',await pt());
  // Leaf-Crowned Elder : Treefolk au-dessus, puis terrain non partagé
  for(const top of ['Leaf-Crowned Elder','Forest']){
    reset();await h.add('Leaf-Crowned Elder');await h.add(top,'library');
    h.js(`S.active='p1';emit({type:'step',step:'upkeep',player:'p1'},compute(S).X);pushPending();resolveTop({});if(pick&&pick.qs){const A={};for(const q of pick.qs)A[q.key]=q.opts&&q.opts.some(o=>o[0]==='yes')?['yes']:[];h_q=pick.qs.map(q=>q.q+' '+JSON.stringify(q.opts));pick=null;resolveTop(A);}0`.replace('h_q=','window.__q='));
    h.log(top,h.js(`S.loop?'processus '+S.loop.kind+' castable='+(S.loop.castable||[]).length+' terrains='+(S.loop.lands||[]).length:'aucun processus'`));
  }
};
