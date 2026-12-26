// Tundra Fumarole : {C} par mana de neige dépensé, conservé jusqu'à la fin du tour ; paiement avec la neige d'abord.
module.exports=async(W,h)=>{
  h.js(`S.perms=S.perms.filter(p=>p.controller!=='p1'&&p.controller!=='p2');S.stack=[];S.pending=[];pick=null;S.active='p1';S.phase='main1';0`);
  for(const n of ['Mountain','Mountain','Mountain','Snow-Covered Mountain','Snow-Covered Mountain','Snow-Covered Mountain'])await h.add(n,'battlefield','p1');
  h.log('paiement',await h.js(`(()=>{const c=S.perms.length;const save=PAYCTX;PAYCTX={card:{name:'Tundra Fumarole',types:['Sorcery'],oracle:'Add {C} for each {S} spent to cast this spell.'}};const r=payable('p1','{1}{R}{R}',0,compute(S).X);PAYCTX=save;return 'neige '+r.snowN})()`));
  await h.add('Grizzly Bears','battlefield','p2');
  await h.jsa(`const c=clone(await dbCard('Tundra Fumarole'));const t=S.perms.find(p=>p.card.name==='Grizzly Bears').uid;S.stack.push({uid:'s'+(S.nextId++),kind:'spell',name:c.name,text:c.oracle,card:c,controller:'p1',owner:'p1',perm:null,src:{...cardAsObj(c,'p1'),uid:'t1'},units:[{...unitOf(c.spell,''),targets:[t]}],params:{},forced:false,snowSpentN:3});resolveTop();render();return 1`);
  h.log('cimetière p2',await h.js(`Z('p2','graveyard').map(e=>e.card.name).join(', ')`));
  h.log('réserve',await h.js(`poolText('p1')`));
  h.js(`enterStep('bcombat');0`);
  h.log('après changement d’étape',await h.js(`poolText('p1')||'vide'`));
  h.js(`enterStep('untap');0`);
  h.log('au tour suivant',await h.js(`poolText('p1')||'vide'`));
};
