// Shelldock Isle : jouer la carte exilée seulement si une bibliothèque a vingt cartes ou moins.
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='main1';0`);
  const isle=await h.add('Shelldock Isle','battlefield','p1');
  const bear=await h.add('Grizzly Bears','exile','p1');
  h.js(`{const l=locate('${bear}');l.e.exiledWith='${isle}';}0`);
  const run=()=>{h.js(`{const p=S.perms.find(x=>x.uid==='${isle}');p.tapped=false;const e=p.card.activations[0];S.stack.push({uid:'s'+(S.nextId++),kind:'ability',name:'Shelldock Isle',text:e.label,card:p.card,controller:'p1',src:p,srcUid:p.uid,perm:null,units:[{...unitOf(e,''),targets:[],targets2:[]}],params:{},forced:false,thisAb:null});resolveTop();}0`);
    for(let i=0;i<3&&h.js(`!!pick`);i++){h.js(`answer('yes')`);}};
  const sizes=()=>h.js(`S.players.filter(q=>!q.lost).map(q=>Z(q.id,'library').length).join('/')`);
  const where=()=>h.js(`locate('${bear}').e.freeCast?'lancement gratuit permis (608.2g)':'rien'`);
  h.log('bibliothèques (aucune <= 20) :',sizes());
  h.js(`for(const p of S.players){while(Z(p.id,'library').length<21)Z(p.id,'library').push(Z(p.id,'library')[0]||{id:'x'+(S.nextId++),card:dbCard('Forest')});}0`);
  h.log('bibliothèques :',sizes());
  run();h.log('21 cartes partout : carte exilée :',where());
  h.js(`{const L=Z('p2','library');while(L.length>20)L.pop();}0`);
  h.log('bibliothèques :',sizes());
  run();h.log('une bibliothèque à 20 : carte exilée :',where());
};
