// Crackling Doom : 2 dégâts à chaque adversaire, qui sacrifie une créature de plus grande force parmi celles qu'il contrôle (701.21a)
module.exports=async(W,h)=>{
  await h.add('Grizzly Bears','battlefield','p2');
  await h.add('Serra Angel','battlefield','p2');
  await h.add('Llanowar Elves','battlefield','p2');
  await h.add('Hill Giant','battlefield','p1');
  const names=p=>h.js(`Object.values(compute(S).X.objs).filter(o=>o.controller==='${p}'&&(o.types||[]).includes('Creature')).map(o=>o.name).sort().join(',')`);
  const vie=p=>h.js(`S.players.find(x=>x.id==='${p}').life`);
  const cast=async()=>{await h.add('Crackling Doom','hand','p1');h.js(`const e=Z('p1','hand').find(x=>x.card.name==='Crackling Doom');takeCard(e.id);S.stack.push({uid:'s'+(S.nextId++),kind:'spell',name:e.card.name,text:e.card.oracle,card:e.card,controller:'p1',src:e,srcUid:null,perm:null,units:[{...unitOf(e.card.spell,''),targets:[],targets2:[]}],params:{},forced:false,thisAb:null});resolveTop();0`);};
  h.log('avant p2',await names('p2'),await vie('p2'));
  await cast();
  h.log('après 1 : seule la plus grande force part',await names('p2'),await vie('p2'));
  h.log('p1 intact',await names('p1'));
  await cast();
  h.log('après 2',await names('p2'),await vie('p2'));
  await cast();
  h.log('après 3',await names('p2'),await vie('p2'));
  await cast();
  h.log('sans créature, seuls les dégâts',await names('p2'),await vie('p2'));
};
