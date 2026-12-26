// Mirrorweave : chaque autre créature (tous joueurs) devient une copie de la cible jusqu'à la fin du tour ; marqueurs conservés.
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];pick=null;S.active='p1';S.phase='main1';0`);
  const t=await h.add('Hill Giant','battlefield','p1');
  await h.add('Grizzly Bears','battlefield','p1');await h.add('Llanowar Elves','battlefield','p2');await h.add('Sol Ring','battlefield','p2');
  h.js(`S.perms.find(p=>p.card.name==='Llanowar Elves').counters={'+1/+1':1};0`);
  const show=`(()=>{const X=compute(S).X;return S.perms.map(p=>{const o=X.objs[p.uid];return o.name+(o.p!=null?' '+o.p+'/'+o.t:'')}).join(', ')})()`;
  h.log(await h.jsa(`return (await dbCard('Mirrorweave')).cov;`));
  await h.jsa(`const c=await dbCard('Mirrorweave');(()=>{const tg=S.perms.find(p=>p.card.name==='Hill Giant').uid;runActions(c.spell.actions,{name:c.name,controller:'p1',params:{},srcUid:null},compute(S).X,[tg],{},'t');})();0`);
  h.log(await h.js(show));
  h.js(`S.effects=S.effects.filter(e=>e.duration!=='eot');0`);
  h.log(await h.js(show));
};
