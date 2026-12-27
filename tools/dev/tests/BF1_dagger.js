// Whispersteel Dagger : après des blessures de combat, un sort de créature lançable depuis le cimetière du joueur blessé, avec du mana de n'importe quelle couleur.
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.emblems=[];S.active='p1';S.phase='main1';S.players.forEach(p=>{for(const z of ['hand','library','graveyard'])Z(p.id,z).length=0;});0`);
  const d=await h.add('Whispersteel Dagger'),b=await h.add('Grizzly Bears');
  const g=await h.add('Llanowar Elves','graveyard','p2'),g2=await h.add('Grizzly Bears','graveyard','p2');
  const i=await h.add('Lightning Bolt','graveyard','p2'),mine=await h.add('Llanowar Elves','graveyard','p1');
  h.js(`S.perms.find(p=>p.uid==='${d}').attachedTo='${b}';render();0`);
  h.log('force du porteur :',h.js(`R.X.objs['${b}'].p`));
  h.js(`dealDmg(R.X.objs['${b}'],'P:p2',4,true,R.X);pushPending();resolveTop();0`);
  const perm=(id,who='p1')=>h.js(`(()=>{const l=locate('${id}');const r=permission(l.e.card,'${id}','graveyard','${who}');return r?'oui'+(r.anyMana?' (toute couleur)':''):'non'})()`);
  h.log('effets :',h.js(`S.emblems.map(e=>e.name+' '+JSON.stringify(e.remembered)).join(' | ')`));
  h.log('p1 créatures adverses :',perm(g),'/',perm(g2),'; éphémère :',perm(i),'; son cimetière :',perm(mine),'; p2 :',perm(g,'p2'));
  h.js(`(()=>{const l=locate('${g}');openCheck(l.e.card,zCaster(l),'cast',null,null,'${g}');pick.sel={};doStack();})();0`);
  h.log('pile :',h.js(`S.stack.map(t=>t.name+' '+t.controller).join(' | ')||'vide'`),'; second sort :',perm(g2));
  h.js(`resolveTop();render();0`);
  h.log('arrivée :',h.js(`S.perms.filter(p=>p.card.name==='Llanowar Elves').map(p=>p.controller+'/'+p.owner).join()`));
};
