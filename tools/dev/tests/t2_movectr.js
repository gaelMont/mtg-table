// Resourceful Defense : déplace n'importe quel nombre de marqueurs de la première cible sur la seconde (122.5) ; si une cible est illégale, rien ne bouge (608.2b).
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.emblems=[];0`);
  const rd=await h.add('Resourceful Defense','battlefield','p1');
  const a=await h.add('Grizzly Bears','battlefield','p1');
  const b=await h.add('Runeclaw Bear','battlefield','p1');
  h.js(`const p=S.perms.find(x=>x.uid==='${a}');p.counters['+1/+1']=3;p.counters.shield=1;0`);
  const ctr=u=>h.js(`JSON.stringify(Object.entries(S.perms.find(x=>x.uid==='${u}')?.counters||{}).filter(e=>e[1]>0).sort())`);
  const go=(t1,t2)=>h.js(`const g=S.perms.find(x=>x.uid==='${rd}');const e=g.card.activations[0];S.stack.push({uid:'s'+(S.nextId++),kind:'ability',name:'Resourceful Defense',text:e.label,card:g.card,controller:'p1',src:g,srcUid:g.uid,perm:null,units:[{...unitOf(e,''),targets:['${t1}','${t2}'],targets2:[]}],params:{},forced:false,thisAb:null});resolveTop();0`);
  await go(a,b);
  h.log('questions :',h.js(`pick?pick.qs.map(q=>q.opts.length+' choix').join(' | '):'aucune'`));
  h.js(`while(pick){const q=pick.qs[pick.i];answer(q.key.includes('+1/+1')?['2']:['0']);}0`);
  h.log('source :',await ctr(a),'; destination :',await ctr(b));
  await go(b,a);
  h.js(`while(pick){const q=pick.qs[pick.i];answer(['1']);}0`);
  h.log('retour d\'un marqueur : source',await ctr(b),'; destination',await ctr(a));
  h.js(`S.perms=S.perms.filter(x=>x.uid!=='${b}');0`);
  await go(a,b);
  h.log('cible disparue : pick',h.js(`pick?'oui':'non'`),'; source',await ctr(a));
};
