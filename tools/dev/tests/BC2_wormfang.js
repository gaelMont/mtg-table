// Wormfang Drake : sacrifié sauf exil d'une autre créature, rendue quand il quitte le champ de bataille (sans mot-clé champion)
module.exports=async(W,h)=>{
  h.js(`pick=null;S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='main1';S.turn=5;for(const p of S.players){Z(p.id,'graveyard').length=0;Z(p.id,'exile').length=0;}0`);
  const run=(uid,i,ans)=>h.js(`(()=>{const so={name:'Wormfang Drake',controller:'p1',srcUid:'${uid}',params:{},remembered:[]};const c={abilities:cardByName('Wormfang Drake').abilities.filter(x=>x.kind==='triggered')};const A=${ans};let k=0;const q=[];try{const m=runActions(c.abilities[${i}-1].do,so,compute(S).X,[],A,'z'+(S.nextTs++));return m.join(' ')}catch(e){return 'err '+e.message}})()`);
  const st=()=>h.js(`'champ '+S.perms.map(p=>p.card.name).join()+' / exil '+Z('p1','exile').map(e=>e.card.name).join()+' / cim '+Z('p1','graveyard').map(e=>e.card.name).join()`);
  let d=await h.add('Wormfang Drake','battlefield','p1');
  h.log(run(d,1,'{}'));h.log(st());
  const b=await h.add('Grizzly Bears','battlefield','p1');d=await h.add('Wormfang Drake','battlefield','p1');
  const key=h.js(`(()=>{const so={name:'Wormfang Drake',controller:'p1',srcUid:'${d}',params:{},remembered:[]};S.perms.forEach(()=>0);const A=new Proxy({}, {get:(t,k)=>typeof k==='string'&&k.startsWith('ch:')?['${b}']:undefined});window.__m=runActions(cardByName('Wormfang Drake').abilities.find(x=>x.kind==='triggered').do,so,compute(S).X,[],A,'x1');return __m.join(' ')})()`);
  h.log(key);h.log(st());
  h.js(`removePerm('${d}','gy',compute(S).X);0`);
  h.log(run(d,2,'{}'));h.log(st());
  // ruling : parti avant la résolution de l'arrivée, la créature exilée le reste
  h.js(`S.perms=[];for(const p of S.players){Z(p.id,'graveyard').length=0;Z(p.id,'exile').length=0;}0`);
  const b2=await h.add('Grizzly Bears','battlefield','p1');d=await h.add('Wormfang Drake','battlefield','p1');
  h.js(`removePerm('${d}','gy',compute(S).X);0`);h.log(run(d,2,'{}'));
  h.log(h.js(`(()=>{const so={name:'Wormfang Drake',controller:'p1',srcUid:'${d}',params:{},remembered:[]};const A=new Proxy({},{get:(t,k)=>typeof k==='string'&&k.startsWith('ch:')?['${b2}']:undefined});return runActions(cardByName('Wormfang Drake').abilities.find(x=>x.kind==='triggered').do,so,compute(S).X,[],A,'x2').join(' ')})()`));h.log(st());
};
