// Mystic Reflection, Mysterio, Myr Superion, Multiversal Passage
module.exports=async(W,h)=>{
  const drain=()=>{for(let n=0;n<40;n++){if(h.js(`!!pick`)){const q=h.js(`pick.qs[pick.i]`);h.js(`answer(${JSON.stringify(q.opts?[q.opts[0][0]]:q.a?q.a[0][0]:'')})`);}else if(h.js(`(S.pending||[]).length`))h.js(`pushPending();0`);else if(h.js(`S.stack.length`))h.js(`resolveTop();0`);else break;}h.js(`pick=null;0`);};
  const spell=async(n,t)=>{const id=await h.add(n,'hand','p1');h.js(`openCheck(Z('p1','hand').find(e=>e.id==='${id}').card,'p1','cast',null,null,'${id}');${t?`pick.sel={'0':['${t}']};`:''}render();doStack();0`);drain();};
  const reset=()=>h.js(`S.perms=[];S.stack=[];S.pending=[];S.delayed=[];S.entCopy=[];S.mpool={};S.active='p1';S.phase='main1';pick=null;0`);
  const names=()=>h.js(`render();S.perms.map(p=>R.X.objs[p.uid].name+(p.card.token?'(j)':'')+(p.tapped?'(T)':'')+' '+(R.X.objs[p.uid].types.includes('Creature')?R.X.objs[p.uid].p+'/'+R.X.objs[p.uid].t:'')).join(', ')`);
  reset();
  // Mystic Reflection
  const bear=await h.add('Grizzly Bears','battlefield','p2');
  await spell('Mystic Reflection',bear);
  h.log('effet en attente',h.js(`(S.entCopy||[]).length`));
  const d=await h.add('Colossal Dreadmaw');h.log('arrive :',names());
  await h.add('Colossal Dreadmaw');h.log('suivante normale :',names());
  h.js(`removePerm('${d}','gy',compute(S).X);render();0`);h.log('au cimetière :',h.js(`Z('p1','graveyard').map(e=>e.card.name+' '+e.card.abilities.filter(a=>a.copyEtb).length).join()`));
  // lot simultané et créature partie avant
  reset();const b2=await h.add('Grizzly Bears','battlefield','p2');
  await spell('Mystic Reflection',b2);
  h.js(`removePerm('${b2}','gy',compute(S).X);0`);await spell('Raise the Alarm');h.log('deux jetons à la fois :',names());
  // Mysterio
  reset();await h.jsa(`await dbCard('Mysterio, Master of Illusion');return 0`);
  const m=await h.jsa(`const c=await dbCard('Mysterio, Master of Illusion');const p=addPerm(clone(c),'p1');emit({type:'etb',uid:p.uid});render();return p.uid`);
  h.js(`pushPending();0`);drain();h.log('Mysterio :',names());
  h.js(`removePerm('${m}','gy',compute(S).X);pushPending();0`);drain();h.log('Mysterio parti :',names()||'rien');
  reset();const m2=await h.jsa(`const c=await dbCard('Mysterio, Master of Illusion');const p=addPerm(clone(c),'p1');emit({type:'etb',uid:p.uid});render();return p.uid`);
  h.js(`pushPending();removePerm('${m2}','gy',compute(S).X);0`);drain();h.log('parti avant résolution : jetons',h.js(`S.perms.length`),'différés',h.js(`S.delayed.length`));
  // Myr Superion
  reset();await h.jsa(`await dbCard('Myr Superion');return 0`);
  const pay=()=>h.js(`(()=>{const X=compute(S).X;PAYCTX={card:cardByName('Myr Superion'),ability:false};const r=payable('p1','{2}',0,X);PAYCTX=null;return r.ok})()`);
  await h.add('Sol Ring');h.log('Sol Ring seul :',pay());
  h.js(`poolAdd('p1','C','',2);0`);h.log('réserve sans origine :',pay());h.js(`S.mpool={};poolAdd('p1','C','',2,false,true);0`);h.log('réserve de créature :',pay());
  h.js(`S.mpool={};S.perms=[];0`);await h.add('Llanowar Elves');await h.add('Llanowar Elves');h.js(`S.perms.forEach(p=>p.sick=false);S.turn+=2;0`);h.log('deux Elfes :',pay());
  reset();const e=await h.add('Llanowar Elves');h.js(`S.turn+=2;doManaAb('${e}',manaAbs(compute(S).X.objs['${e}'])[0].i);0`);h.log('réserve après Elfe :',h.js(`poolText('p1')`));
  // Multiversal Passage
  for(const rep of ['y','n']){reset();h.js(`P_('p1').life=20;0`);
    await h.jsa(`const c=await dbCard('Multiversal Passage');const e=putCard('p1','hand',clone(c));cardToBattlefield(takeCard(e.id).e,'p1');render();return 0`);
    h.js(`answer('Island');0`);h.js(`answer('${rep}');0`);
    h.log(rep,'PV',h.js(`P_('p1').life`),h.js(`render();(()=>{const p=S.perms[0],o=R.X.objs[p.uid];return o.sub.join()+' engagé='+p.tapped+' '+manaAbs(o).map(x=>x.a.text).join('/')})()`));}
};
