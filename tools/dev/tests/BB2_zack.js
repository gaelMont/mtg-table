// Zack Fair : sacrifié, ses marqueurs (dernière information connue) et son Équipement passent sur la cible, indestructible (608.2h).
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.active='p1';S.phase='main1';0`);
  const z=await h.add('Zack Fair','battlefield','p1');const b=await h.add('Grizzly Bears','battlefield','p1');
  const e=await h.add('Bonesplitter','battlefield','p1');await h.add('Short Sword','battlefield','p1');
  h.js(`const q=S.perms.find(p=>p.uid==='${z}');q.counters['+1/+1']=2;q.counters.shield=1;S.perms.find(p=>p.uid==='${e}').attachedTo='${z}';poolAdd('p1','C','',1);R={X:compute(S).X};openCheck(null,null,'ability','${z}',0);pick.sel={0:['${b}']};render();doStack();render();0`);
  h.log('Zack parti :',h.js(`!S.perms.some(p=>p.uid==='${z}')`));
  h.js(`resolveTop();render();0`);
  h.log('ours :',h.js(`const o=compute(S).X.objs['${b}'];o.p+'/'+o.t+' '+JSON.stringify(S.perms.find(p=>p.uid==='${b}').counters)+' indestructible='+o.abilities.some(a=>/Indestructible/i.test(a.name||''))`));
  h.log('attachés à l’ours :',h.js(`S.perms.filter(p=>p.attachedTo==='${b}').map(p=>p.card.name).join(',')`));
};
