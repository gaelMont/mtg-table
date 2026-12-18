// The Legend of Yangchen : « permanents que contrôlent tes adversaires » se calcule par rapport au contrôleur de la saga, pas au joueur itéré (filtre oppOfSrcCtl).
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.active='p1';S.phase='main1';0`);
  const sg=await h.add('The Legend of Yangchen','battlefield','p1');
  await h.add('Colossal Dreadmaw','battlefield','p1');// VM 6, à l'abri
  await h.add('Serra Angel','battlefield','p2');
  await h.add('Grizzly Bears','battlefield','p2');// VM 2 : non éligible
  h.js(`emit({type:'chapter',uid:${JSON.stringify(sg)},n:1});pushPending();0`);
  h.log(' pile',h.js(`S.stack.length`));
  h.js(`resolveTop();0`);
  while(h.js(`!!pick`)){h.log(' choix',h.js(`pick.qs[pick.i].key+' : '+pick.qs[pick.i].opts.map(o=>o[1]).join('/')`));h.js(`answer([pick.qs[pick.i].opts[0][0]])`);}
  const l=p=>h.js(`S.perms.filter(q=>q.controller==='${p}').map(q=>q.card.name).sort().join(',')`);
  h.log(' p1',l('p1'));h.log(' p2',l('p2'));
  h.log(' exil p1',h.js(`Z('p1','exile').map(e=>e.card.name).join(',')`),'exil p2',h.js(`Z('p2','exile').map(e=>e.card.name).join(',')`));
};
