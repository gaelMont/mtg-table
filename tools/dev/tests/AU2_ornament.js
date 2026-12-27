// Bonder's Ornament : chaque joueur qui en contrôle un pioche une carte, une seule même s'il en a deux.
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.active='p1';S.phase='main1';0`);
  const u=await h.add("Bonder's Ornament",'battlefield','p1');await h.add("Bonder's Ornament",'battlefield','p1');await h.add("Bonder's Ornament",'battlefield','p2');
  const n=()=>h.js(`S.players.map(p=>Z(p.id,'hand').length)`);const b=[...n()];
  h.js(`const c=S.perms.find(q=>q.uid==='${u}').card;S.stack.push({uid:'s'+(S.nextId++),kind:'ability',name:c.name,text:'',card:c,controller:'p1',src:null,srcUid:'${u}',units:[{...unitOf(c.activations[0],''),targets:[]}],params:{}});resolveTop();0`);
  h.log('pioches',[...n()].map((v,i)=>v-b[i]).join(','));
};
