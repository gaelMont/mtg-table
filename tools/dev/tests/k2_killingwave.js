// Killing Wave : chaque contrôleur garde ses créatures en payant X PV chacune, les autres sont sacrifiées (119.4, 701.21a)
module.exports=async(W,h)=>{
  h.js(`S.perms=[];0`);
  const own=(n,p)=>h.add(n,'battlefield',p);
  const a=await own('Grizzly Bears','p1'),b=await own('Llanowar Elves','p1'),c=await own('Grizzly Bears','p2'),d=await own('Llanowar Elves','p2');
  await own('Plains','p1');
  h.js(`S.players[0].life=10;S.players[1].life=5;0`);
  await h.add('Killing Wave','hand','p1');
  const names=()=>h.js(`'p1 '+S.players[0].life+' PV : '+S.perms.filter(p=>p.controller==='p1'&&p.card.types.includes('Creature')).map(p=>p.card.name).sort().join(',')+' ; p2 '+S.players[1].life+' PV : '+S.perms.filter(p=>p.controller==='p2'&&p.card.types.includes('Creature')).map(p=>p.card.name).sort().join(',')`);
  h.log('avant',await names());
  h.js(`const e=Z('p1','hand').find(x=>x.card.name==='Killing Wave');takeCard(e.id);const uid='s'+(S.nextId++);S.stack.push({uid,kind:'spell',name:e.card.name,text:e.card.oracle,card:e.card,controller:'p1',src:e,srcUid:null,perm:null,units:[{...unitOf(e.card.spell,''),targets:[],targets2:[]}],params:{X:4},forced:false,thisAb:null});0`);
  h.js(`globalThis.__A={};resolveTop();0`);
  for(let i=0;i<4&&h.js(`!!pick`);i++){
    const ks=h.js(`pick.qs.map(q=>q.key).join('|')`).split('|');
    const opts=h.js(`JSON.stringify(pick.qs.map(q=>({k:q.key,max:q.pickN,o:q.opts.map(x=>x[0])})))`);
    h.log(' questions :',ks.map(k=>k.split(':').pop()).join(','),'maximum',JSON.parse(opts).map(q=>q.max).join(','));
    // p1 garde les deux (X=4, 10 PV : 2 au plus), p2 garde une seule (5 PV : 1 au plus)
    h.js(`for(const q of pick.qs){__A[q.key]=q.key.endsWith('p1')?q.opts.map(o=>o[0]):[q.opts[0][0]];}pick=null;resolveTop(__A);0`);
  }
  h.log('après X=4',await names());
};
