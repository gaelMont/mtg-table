// Dying to Serve : « une ou plusieurs cartes » (un jeton par lot), une seule fois par tour (603.2).
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];['p1','p2'].forEach(p=>{for(const z of ['hand','graveyard','library'])Z(p,z).length=0});0`);
  await h.add('Dying to Serve');
  const disc=async pid=>{await h.add('Grizzly Bears','hand',pid);await h.add('Grizzly Bears','hand',pid);
    h.js(`S._zb=(S._zb||0)+1;for(const e of Z('${pid}','hand').slice()){moveEntry(takeCard(e.id),'graveyard');discardEv('${pid}',e.card);}for(let i=0;i<6&&(S.stack.length||S.pending.length);i++){pushPending();if(S.stack.length)resolveTop();}0`);
    return h.js(`S.perms.filter(p=>p.card.name!=='Dying to Serve').map(p=>p.tapped?'engagé':'dégagé').join(',')||'aucun'`);};
  h.log('adversaire :',await disc('p2'));
  h.log('2 cartes :',await disc('p1'));
  h.log('encore, même tour :',await disc('p1'));
  h.js(`S.turn++;0`);h.log('tour suivant :',await disc('p1'));
};
