// Kwain : chaque joueur peut piocher, puis chaque joueur qui a pioché gagne 1 PV (608.2, 121.1)
module.exports=async(W,h)=>{
  await h.add('Kwain, Itinerant Meddler','battlefield','p1');
  const st=()=>h.js(`'p1 : main '+Z('p1','hand').length+' PV '+S.players[0].life+' ; p2 : main '+Z('p2','hand').length+' PV '+S.players[1].life`);
  const run=(ans)=>{
    h.js(`const p=S.perms.find(x=>x.card.name==='Kwain, Itinerant Meddler');const e=p.card.activations[0];S.stack.push({uid:'sk'+(S.nextId++),kind:'ability',name:'Kwain',text:e.label,card:p.card,controller:'p1',src:p,srcUid:p.uid,perm:null,units:[{...unitOf(e,''),targets:[],targets2:[]}],params:{},forced:false,thisAb:e});0`);
    h.js(`globalThis.__A={};resolveTop();0`);
    for(let i=0;i<6&&h.js(`!!pick`);i++){
      const ks=h.js(`pick.qs.map(q=>q.key).join('|')`).split('|');
      h.log(' question :',ks.map(k=>k.split(':').pop()).join(','));
      h.js(`for(const q of pick.qs){__A[q.key]=(${JSON.stringify(ans)})[q.key.split(':').pop()]||'0';}pick=null;resolveTop(__A);0`);
    }
  };
  for(let i=0;i<4;i++){await h.add('Plains','library','p1');await h.add('Plains','library','p2');}
  h.log('départ',await st());
  run({p1:'1',p2:'1'});h.log('les deux piochent',await st());
  run({p1:'1',p2:'0'});h.log('seul p1 pioche',await st());
  run({p1:'0',p2:'0'});h.log('personne',await st());
  h.js(`Z('p2','library').length=0;0`);
  run({p1:'0',p2:'1'});h.log('p2 veut piocher, bibliothèque vide : pas de gain',await st());
};
