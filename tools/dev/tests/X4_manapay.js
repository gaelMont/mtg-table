// Paiement automatique : capacités déclenchées de mana et doublement (605.4a, 106.12b).
module.exports=async(W,h)=>{
  const pay=c=>h.js(`(()=>{const r=payable('p1','${c}',0,compute(S).X);return r.ok?'oui, '+r.sources.length+' source(s), reste '+(r.floatOut||[]).map(f=>f.ch).join(''):'non';})()`);
  const reset=()=>h.js(`S.perms=[];S.mpool={};render()`);
  await h.add('Forest');await h.add('Forest');
  h.log('2 forêts {G}{G}{G}{G}',pay('{G}{G}{G}{G}'));
  const m=await h.add("Mirari's Wake");
  h.log('Wake {G}{G}{G}{G}',pay('{G}{G}{G}{G}'));
  h.log('Wake {2}',pay('{2}'));h.log('Wake {1}',pay('{1}'));
  h.js(`autoPay('p1',payable('p1','{1}',0,compute(S).X),compute(S).X);render()`);
  h.log('réserve',h.js(`poolText('p1')`),'engagés',h.js(`S.perms.filter(p=>p.tapped).length`));
  reset();await h.add('Forest');await h.add('Mana Reflection');
  h.log('Reflection {G}{G}',pay('{G}{G}'),'| {G}{G}{G}',pay('{G}{G}{G}'));
  reset();await h.add('Forest');await h.add('Regal Behemoth');
  h.log('Behemoth sans monarque {G}{W}',pay('{G}{W}'));
  h.js(`S.monarch='p1';render()`);h.log('monarque {G}{W}',pay('{G}{W}'));
  reset();await h.add('Forest');await h.add('Zendikar Resurgent');
  h.log('Resurgent {G}{G}',pay('{G}{G}'),'| {G}{W}',pay('{G}{W}'));
  reset();await h.add('Temple Garden');await h.add("Mirari's Wake");h.js('S.perms.forEach(p=>p.tapped=false);render()');
  h.log('bicolore {G}{G}',pay('{G}{G}'),'| {W}{W}',pay('{W}{W}'),'| {G}{W}',pay('{G}{W}'));
};
