// Tevesh Szat, -10 : prend le contrôle de tous les commandants et met ceux de la zone de commandement sur le champ de bataille sous ton contrôle
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='main1';['p1','p2'].forEach(p=>{Z(p,'command').length=0});0`);
  const tv=await h.add('Tevesh Szat, Doom of Fools','battlefield','p1');
  const g=await h.add('Hill Giant','battlefield','p2');
  const o=await h.add('Grizzly Bears','battlefield','p2');
  h.js(`S.perms.find(p=>p.uid==='${g}').card.isCommander=true;0`);
  const c1=await h.add('Giant Spider','command','p2');
  const c2=await h.add('Llanowar Elves','command','p1');
  h.js(`Z('p2','command').concat(Z('p1','command')).forEach(e=>{e.card.isCommander=true});0`);
  h.js(`const p=S.perms.find(x=>x.uid==='${tv}');p.counters.loyalty=10;const e=p.card.activations[2];S.stack.push({uid:'s'+(S.nextId++),kind:'ability',name:'Tevesh',text:e.label,card:p.card,controller:'p1',src:p,srcUid:p.uid,perm:null,units:[{...unitOf(e,''),targets:[],targets2:[]}],params:{},forced:false,thisAb:null});resolveTop();0`);
  let n=0;while(h.js(`!!pick`)&&n++<8){const q=h.js(`pick.qs[pick.i]`);h.js(q.opts?`answer([pick.qs[pick.i].opts[0][0]])`:`answer('no')`);}
  h.log('champ',h.js(`const X=compute(S).X;S.perms.map(p=>p.card.name+'@'+X.objs[p.uid].controller+'/'+p.owner).sort().join(' | ')`));
  h.log('zones de commandement',h.js(`Z('p1','command').length+','+Z('p2','command').length`));
};
