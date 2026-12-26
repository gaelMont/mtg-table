// Mirror Box : +1/+1 aux légendaires, +1/+1 par autre créature de même nom (non-jeton seulement), règle des légendes ignorée.
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];pick=null;S.active='p1';S.phase='main1';0`);
  await h.add('Mirror Box','battlefield','p1');
  await h.add('Grizzly Bears','battlefield','p1');await h.add('Grizzly Bears','battlefield','p1');await h.add('Grizzly Bears','battlefield','p2');await h.add('Hill Giant','battlefield','p1');
  await h.jsa(`const g=await dbCard('Grizzly Bears');(()=>{const c=clone(g);c.token=true;addPerm(c,'p1',{});})();0`);
  await h.add('Isamaru, Hound of Konda','battlefield','p1');await h.add('Isamaru, Hound of Konda','battlefield','p1');
  h.log(await h.jsa(`return (await dbCard('Mirror Box')).cov;`));
  h.log(await h.js(`(()=>{const X=compute(S).X;return S.perms.map(p=>{const o=X.objs[p.uid];return o.p==null?o.name:o.name+(p.card.token?' jeton':'')+' '+o.controller+' '+o.p+'/'+o.t}).join(', ')})()`));
};
