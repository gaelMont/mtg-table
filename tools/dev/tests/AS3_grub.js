// Carrion Grub : +X/+0, X = plus grande force parmi les cartes de créature de ton cimetière (613.4c, 604.3) ; meule quatre en arrivant.
module.exports=async(W,h)=>{
  for(const n of ['Craw Wurm','Forest','Grizzly Bears','Forest','Forest'])await h.add(n,'library','p1');
  const g=await h.add('Carrion Grub','battlefield','p1');
  const pt=()=>h.js(`(()=>{const o=compute(S).X.objs['${g}'];return o.p+'/'+o.t})()`);
  h.log('cimetière vide',pt());
  h.js(`emit({type:'etb',uid:'${g}'});pushPending();resolveTop();0`);
  h.log('meule',h.js(`Z('p1','graveyard').map(e=>e.card.name).join()`),pt());
  await h.add('Tarmogoyf','graveyard','p2');h.log('cimetière adverse ignoré',pt());
  await h.add('Ghalta, Primal Hunger','graveyard','p1');h.log('Ghalta',pt());
  await h.add('Carrion Grub','graveyard','p1');h.log('autre Grub au cimetière (0)',pt());
};
