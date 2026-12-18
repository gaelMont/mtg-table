// Tazri : coût réduit par le groupe, capacité à quatre symboles hybrides {2/c} (107.4e), regard sur six cartes, jusqu'à deux types de groupe en main.
module.exports=async(W,h)=>{
  const pay=c=>h.js(`(()=>{const r=payable('p1','${c}',0,compute(S).X);return r.ok?'ok':'non ('+r.missing+')'})()`);
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.active='p1';S.phase='main1';Z('p1','library').length=0;Z('p1','hand').length=0;0`);
  for(let i=0;i<7;i++)await h.add('Plains','battlefield','p1');
  h.log('7 terrains, {2/U}{2/B}{2/R}{2/G}',await pay('{2/U}{2/B}{2/R}{2/G}'));
  await h.add('Plains','battlefield','p1');
  h.log('8 terrains',await pay('{2/U}{2/B}{2/R}{2/G}'));
  h.js(`S.perms=[];0`);
  for(const n of ['Island','Swamp','Mountain','Forest'])await h.add(n,'battlefield','p1');
  h.log('4 terrains de couleurs',await pay('{2/U}{2/B}{2/R}{2/G}'));
  const tz=await h.add('Tazri, Beacon of Unity','battlefield','p1');
  for(const n of ['Mardu Hordechief','Grizzly Bears','Mother of Runes','Llanowar Elves','Plains','Forest','Mardu Hordechief'])await h.add(n,'library','p1');
  h.js(`const p=S.perms.find(x=>x.uid==='${tz}');const e=p.card.activations[0];S.stack.push({uid:'s'+(S.nextId++),kind:'ability',name:p.card.name,text:e.label,card:p.card,controller:'p1',src:p,srcUid:p.uid,perm:null,units:[{...unitOf(e,''),targets:[],targets2:[]}],params:{},forced:false,thisAb:e});resolveTop();0`);
  let g=0;while(h.js(`!!pick`)&&g++<10){const q=h.js(`pick.qs?pick.qs[pick.i]:pick`);h.log('choix possibles',q.opts.map(o=>o[1]).join(','));h.js(`answer(${JSON.stringify(q.opts?q.opts.slice(0,2).map(o=>o[0]):'yes')})`);}
  h.log('main',h.js(`Z('p1','hand').map(e=>e.card.name).sort().join(',')`),'bibliothèque',h.js(`Z('p1','library').length`));
};
