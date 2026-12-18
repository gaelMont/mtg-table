// Summary Dismissal : exile tous les autres sorts (sans les contrer) et contre toutes les capacités (701.6a, 113.1c).
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];pick=null;S.active='p1';S.phase='main1';0`);
  const pilec=()=>h.js(`S.stack.map(x=>x.kind+':'+x.name).join(' | ')||'vide'`);
  const exl=()=>h.js(`Z('p2','exile').map(e=>e.card.name).join(',')||'-'`);
  const gyl=()=>h.js(`Z('p2','graveyard').map(e=>e.card.name).join(',')||'-'`);
  await h.jsa(`const b=clone(await dbCard('Lightning Bolt'));S.stack.push({uid:'sb',kind:'spell',name:b.name,text:b.oracle,card:b,controller:'p2',owner:'p2',perm:null,units:[{...unitOf(b.spell,''),targets:[]}],params:{},forced:false});
    S.stack.push({uid:'ab1',kind:'ability',name:'Capacite test',text:'test',card:b,controller:'p2',srcUid:null,perm:null,units:[],params:{}});
    const c=clone(await dbCard('Summary Dismissal'));S.stack.push({uid:'sd',kind:'spell',name:c.name,text:c.oracle,card:c,controller:'p1',owner:'p1',perm:null,units:[{...unitOf(c.spell,''),targets:[]}],params:{},forced:false});return 1`);
  h.log(' avant :',await pilec());
  h.js(`resolveTop();0`);
  h.js(`for(let i=0;i<4&&pick;i++)answer([]);0`);
  h.log(' apres :',await pilec());
  h.log(' exil p2 :',await exl());
  h.log(' cimetiere p2 :',await gyl());
};
