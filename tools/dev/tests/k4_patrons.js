// Capacités des Patrons : Akki (+2/+0 pour les créatures présentes), Moon (jusqu'à deux terrains), Orochi (dégage Forêts et créatures vertes)
module.exports=async(W,h)=>{
  const run=()=>h.js(`let g=0;while((S.pending.length||S.stack.length)&&g++<12){if(S.pending.length)pushPending();else resolveTop();}0`);
  const act=(u,i)=>{h.js(`const p=S.perms.find(x=>x.uid==='${u}');const e=p.card.activations[${i}];if(e.tap)p.tapped=true;S.stack.push({uid:'s'+(S.nextId++),kind:'ability',name:p.card.name,text:e.label,card:p.card,controller:'p1',src:p,srcUid:p.uid,perm:null,units:[{...unitOf(e,''),targets:[],targets2:[]}],params:{},forced:false,thisAb:e});resolveTop();if(pick&&pick.mode==='choice'){const A={};for(const q of pick.qs)A[q.key]=q.opts.slice(0,q.pickN).map(o=>o[0]);pick=null;resolveTop(A);}0`);};
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='attack';0`);
  const ak=await h.add('Patron of the Akki','battlefield','p1');
  const g1=await h.add('Grizzly Bears','battlefield','p1');
  h.js(`const p=S.perms.find(x=>x.uid==='${ak}');p.summoning=false;p.enteredTurn=-9;ensureCombat();S.combat.attackers['${ak}']='p2';emit({type:'attacks',uid:'${ak}',defender:'p2'},compute(S).X);0`);run();
  const g2=await h.add('Hill Giant','battlefield','p1');
  const pw=u=>h.js(`(()=>{const o=compute(S).X.objs['${u}'];return o.p+'/'+o.t})()`);
  h.log('Akki attaque : Akki',await pw(ak),'Grizzly',await pw(g1),'Hill Giant arrivé après',await pw(g2));
  // Moon : 3 terrains en main, jusqu'à deux
  h.js(`S.perms=[];0`);
  const mo=await h.add('Patron of the Moon','battlefield','p1');
  for(let i=0;i<3;i++)await h.add('Island','hand','p1');
  act(mo,0);
  h.log('Moon : terrains en main',h.js(`Z('p1','hand').length`),'sur le champ',h.js(`S.perms.filter(p=>p.card.name==='Island').length+' engagés '+S.perms.filter(p=>p.card.name==='Island'&&p.tapped).length`));
  // Orochi
  h.js(`S.perms=[];0`);
  const or=await h.add('Patron of the Orochi','battlefield','p1');
  const f=await h.add('Forest','battlefield','p1');const gb=await h.add('Grizzly Bears','battlefield','p1');const mt=await h.add('Mountain','battlefield','p1');
  h.js(`for(const p of S.perms)p.tapped=true;S.perms.find(x=>x.uid==='${or}').tapped=false;S.perms.find(x=>x.uid==='${or}').summoning=false;S.perms.find(x=>x.uid==='${or}').enteredTurn=-9;0`);
  act(or,0);
  h.log('Orochi : engagés après',h.js(`S.perms.map(p=>p.card.name+(p.tapped?'(T)':'')).sort().join(', ')`));
};
