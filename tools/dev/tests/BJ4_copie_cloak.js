// Copie d'un permanent camouflé (cloak) : créature 2/2 sans nom avec la garde {2}, sans rien de la carte cachée (707.2, 701.58a) ; retournement par mue.
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.active='p1';S.phase='main1';for(const p of S.players)for(const z in p.zones)p.zones[z]=[];0`);
  await h.add('Willbender','hand','p1');
  h.js(`runActions([{do:'manifest',from:'hand',cloak:1}],{controller:'p1',srcUid:null,name:'t',params:{}},compute(S).X,[],{},'m');render();0`);
  const u=h.js(`S.perms[0]?.uid||null`);
  if(!u){h.log('pas camouflée',h.js(`JSON.stringify(S.pending)`));return;}
  const st=x=>h.js(`(()=>{const o=compute(S).X.objs['${x}'];return JSON.stringify([o.name,o.p,o.t,o.abilities.map(a=>a.name).join(),o.types.join(),o.sub.join()])})()`);
  h.log('camouflée',st(u),'coût',h.js(`JSON.stringify([S.perms[0].turnUp.mana,S.perms[0].turnUp.k,S.perms[0].turnUp.alt])`));
  h.js(`const c=copyCardOf('${u}',compute(S).X);c.token=true;addPerm(c,'p1');render();0`);
  const v=h.js(`S.perms[1].uid`);
  h.log('jeton copie',st(v),'face cachée',h.js(`!!S.perms[1].faceDown`),'restes',h.js(`JSON.stringify([!!S.perms[1].card.ways,S.perms[1].card._oracle||'',S.perms[1].card.abilities.length])`));
  h.js(`const p=S.perms[0];p.faceDown=false;asTurnedUp(p);render();0`);
  h.log('retournée',st(u),'; copie inchangée',st(v));
};
