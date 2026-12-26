// Le mana produit par une source de neige reste du mana de neige une fois dans la réserve (106.3, 107.4h).
module.exports=async(W,h)=>{
  h.js(`S.perms=S.perms.filter(p=>p.controller!=='p1');S.stack=[];S.pending=[];pick=null;S.active='p1';S.phase='main1';S.mpool={};0`);
  for(const n of ['Snow-Covered Plains','Snow-Covered Plains','Plains'])await h.add(n,'battlefield','p1');
  h.js(`for(const p of S.perms.filter(p=>p.controller==='p1')){delete S.manaChoice;doManaAb(p.uid,compute(S).X.objs[p.uid].abilities.findIndex(a=>a.kind==='mana'));}0`);
  h.log('réserve',await h.js(`poolText('p1')`));
  h.log('dépensé pour {2}{W}',await h.js(`(()=>{const r=payable('p1','{2}{W}',0,compute(S).X);return r.ok?'mana de neige '+r.snowN:'impayable'})()`));
  h.log('{S}{S}{S}',await h.js(`payable('p1','{S}{S}{S}',0,compute(S).X).ok`));
  h.log('{S}{S}',await h.js(`payable('p1','{S}{S}',0,compute(S).X).ok`));
};
