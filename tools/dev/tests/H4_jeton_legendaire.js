// Aeve : la copie de déluge est un jeton non légendaire, qui compte les autres limons ; l'original reste légendaire.
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];pick=null;0`);
  await h.jsa(`const c=clone(await dbCard('Aeve, Progenitor Ooze'));const so={uid:'av',kind:'spell',name:c.name,text:c.oracle,card:c,controller:'p1',owner:'p1',perm:true,units:[],params:{},forced:false,fromZone:'hand'};const cp=clone(so);cp.uid='av2';cp.copy=true;S.stack.push(so,cp);resolveTop();render();resolveTop();render();return 1`);
  h.log(h.js(`(()=>{const X=compute(S).X;return S.perms.map(p=>{const o=X.objs[p.uid];return (o.token?'jeton':'carte')+' '+o.p+'/'+o.t+' '+((o.super||[]).includes('Legendary')?'légendaire':'non légendaire')}).join(' | ')})()`));
};
