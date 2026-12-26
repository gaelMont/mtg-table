// Consuming Blob et son jeton : F/E = types de cartes dans TON cimetière (+1)
module.exports=async(W,h)=>{
  const u=await h.add('Consuming Blob','battlefield','p1');
  await h.add('Grizzly Bears','graveyard','p1');await h.add('Forest','graveyard','p1');await h.add('Sol Ring','graveyard','p2');await h.add('Lightning Bolt','graveyard','p2');
  const pt=id=>h.js(`(()=>{const o=compute(S).X.objs['${id}'];return o.p+'/'+o.t})()`);
  h.log('blob',pt(u));
  h.js(`S.active='p1';emit({type:'step',step:'end',player:'p1'});runActions([{do:'token',name:'tk:g_x_y_ooze_types_graveyard',n:1}],{controller:'p1',params:{},remembered:[],name:'t'},compute(S).X,[],{},'t');0`);
  const t=h.js(`S.perms.find(p=>p.card.token).uid`);h.log('jeton',pt(t));
  await h.add('Lightning Bolt','graveyard','p1');h.log('apres',pt(u),pt(t));
};
