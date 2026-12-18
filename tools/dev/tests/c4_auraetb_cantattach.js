// Aura mise sur le champ de bataille par un effet : elle ne peut pas arriver attachée à un objet qu'elle ne peut pas enchanter (Consecrate Land), elle reste au cimetière (303.4g, 303.4i)
module.exports=async(W,h)=>{
  h.js(`S.perms=[];0`);
  const forest=await h.add('Forest','battlefield','p1');
  const plains=await h.add('Plains','battlefield','p1');
  const cl=await h.jsa(`const c=await dbCard('Consecrate Land');const p=addPerm(clone(c),'p1');p.attachedTo=${JSON.stringify(forest)};return p.uid`);
  // Aura de test : « enchant land », revient du cimetière attachée au terrain qui arrive
  await h.jsa(`const c=clone(await dbCard('Dragon Scales'));c.name='Test Land Aura';c.enchant={types:['Land']};c.abilities=[{kind:'other',text:'Enchant Land'},{kind:'triggered',text:'When a land enters, you may return this from your graveyard to the battlefield attached to that land.',zones:['graveyard'],on:{event:'etb',who:{types:['Land']}},do:[{do:'moveSelf',from:['graveyard'],dest:'battlefield',attachRef:'event'}],may:1}];putCard('p1','graveyard',c,'top');return 1`);
  const state=()=>h.js(`(()=>{const a=S.perms.find(p=>p.card.name==='Test Land Aura');return a?('BF > '+(a.attachedTo===${JSON.stringify(forest)}?'Forêt':a.attachedTo===${JSON.stringify(plains)}?'Plaines':String(a.attachedTo))):('GY:'+Z('p1','graveyard').some(e=>e.card.name==='Test Land Aura'))})()`);
  const fire=u=>{h.js(`emit({type:'etb',uid:'${u}'});pushPending();0`);for(let i=0;i<4&&h.js(`S.stack.length`);i++){h.js(`resolveTop();0`);while(h.js(`!!pick`)){const q=h.js(`pick.qs[pick.i].key`);h.js(q==='may'?`answer('yes')`:`answer([pick.qs[pick.i].opts[0][0]])`);}}};
  h.log('départ',await state());
  fire(forest);
  h.log('terrain avec Consecrate Land',await state());
  fire(plains);
  h.log('autre terrain',await state());
};
