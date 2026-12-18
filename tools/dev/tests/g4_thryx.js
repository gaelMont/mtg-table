// Thryx : sorts de VM 5 ou plus que vous lancez coûtent {1} de moins et ne peuvent pas être contrés (101.2, 601.2f).
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='main1';0`);
  await h.add('Thryx, the Sudden Storm','battlefield','p1');
  const push=(name,ctl)=>h.js(`{const e=Z('${ctl}','hand').find(x=>x.card.name==='${name}');takeCard(e.id);const c=e.card;S.stack.push({uid:'s'+(S.nextId++),kind:'spell',name:c.name,text:c.oracle,card:c,controller:'${ctl}',src:e,srcUid:null,perm:null,units:[],params:{},forced:false,thisAb:null});S.stack[S.stack.length-1].uid}`);
  const ctr=u=>h.js(`counterObj0('${u}','graveyard',null)`);
  for(const [n,ctl] of [['Craterhoof Behemoth','p1'],['Wrath of God','p1'],['Craterhoof Behemoth','p2']]){
    await h.add(n,'hand',ctl);const u=push(n,ctl);
    h.log(n,'lancé par',ctl,':',ctr(u));
  }
  // X sur la pile : Hydroid Krasis, X=1 (VM 3) contrable, X=4 (VM 6) non (202.3e)
  for(const x of [1,4]){await h.add('Hydroid Krasis','hand','p1');
    h.log('Hydroid Krasis X='+x,':',h.js(`{const e=Z('p1','hand').find(q=>q.card.name==='Hydroid Krasis');takeCard(e.id);const c=e.card;S.stack.push({uid:'sx',kind:'spell',name:c.name,text:c.oracle,card:c,controller:'p1',src:e,srcUid:null,perm:null,units:[],params:{X:${x}},forced:false,thisAb:null});counterObj0('sx','graveyard',null)}`));}
};
