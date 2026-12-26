// Codie : les cartes non retenues passent par l'exil. Grafdigger's Cage : manifester depuis la bibliothèque est impossible (ruling du 2019-07-12).
module.exports=async(W,h)=>{
  h.js(`Z('p1','library').length=0`);
  for(const n of ['Shock','Grizzly Bears','Forest'])await h.add(n,'library');
  const codie=await h.add('Codie, Vociferous Codex');
  h.js(`window.__seen=[];const e0=emit;emit=function(ev,X){if(ev.type==='zoneMove')__seen.push(ev.card.name+':'+ev.from+'>'+ev.to);return e0(ev,X)}`);
  h.js(`const c=S.perms.find(p=>p.uid==='${codie}').card;const act=c.abilities[1].rider.delayed.then[0];runActions([act],{controller:'p1',name:'Codie',kind:'ability',params:{},ev:{mv:2,spellMv:2,card:{mv:2}}},compute(S).X,[],{},'t')`);
  h.log('zones :',h.js(`__seen.join(' ; ')`));
  h.log('bibliothèque :',h.js(`Z('p1','library').map(e=>e.card.name).sort().join(', ')`),'| exil :',h.js(`Z('p1','exile').map(e=>e.card.name).join(', ')`));
  await h.add("Grafdigger's Cage");
  for(const n of ['Forest','Grizzly Bears']){
    h.js(`Z('p1','library').length=0;Z('p1','library')`);await h.add(n,'library');
    const r=h.js(`const l=takeCard(Z('p1','library')[0].id);const pp=cardToBattlefield(l.e,'p1',manifestOpts(l.e.card));[!!pp,Z('p1','library').map(e=>e.card.name).join()].join(' ')`);
    h.log('manifester',n,'sous la Cage :',r);
  }
};
