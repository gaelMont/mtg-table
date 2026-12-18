// Kindred Dominance : détruit toutes les créatures qui ne sont pas du type choisi ; un changelin est de tous les types (205.3m, 702.73a)
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];0`);
  for(const [n,p] of [['Grizzly Bears','p1'],['Llanowar Elves','p1'],['Hill Giant','p2'],['Elvish Mystic','p2'],['Changeling Outcast','p2']])await h.add(n,'battlefield',p);
  const nm=()=>h.js(`S.perms.map(p=>p.card.name).sort().join(', ')`);
  h.log('avant',nm());
  await h.add('Kindred Dominance','hand','p1');
  h.js(`const e=Z('p1','hand').find(x=>x.card.name==='Kindred Dominance');takeCard(e.id);S.stack.push({uid:'s'+(S.nextId++),kind:'spell',name:e.card.name,text:e.card.oracle,card:e.card,controller:'p1',src:e,srcUid:null,perm:null,units:[{...unitOf(e.card.spell,''),targets:[],targets2:[]}],params:{},forced:false,thisAb:null});resolveTop();0`);
  h.js(`const kq=pick.qs[0].key;pick=null;resolveTop({[kq]:'Elf'});0`);
  h.log('type Elf, après',nm());
};
