// Thawing Glaciers : cherche un terrain de base engagé, puis revient en main au début de la prochaine étape de nettoyage (603.7, 514)
module.exports=async(W,h)=>{
  for(let i=0;i<3;i++)await h.add('Forest','library','p1');
  const g=await h.add('Thawing Glaciers','battlefield','p1');
  h.js(`S.active='p1';S.phase='main1';S.perms.find(x=>x.uid==='${g}').tapped=false;0`);
  const st=()=>h.js(`'champ: '+S.perms.filter(x=>x.controller==='p1'&&['Thawing Glaciers','Forest'].includes(x.card.name)).map(x=>x.card.name+(x.tapped?'(T)':'')).sort().join(', ')+' | main: '+Z('p1','hand').map(e=>e.card.name).join(',')+' | diff: '+S.delayed.length`);
  h.log('départ',await st());
  h.js(`const p=S.perms.find(x=>x.uid==='${g}');const e=p.card.activations[0];p.tapped=true;S.stack.push({uid:'s'+(S.nextId++),kind:'ability',name:'Thawing Glaciers',text:e.label,card:p.card,controller:'p1',src:p,srcUid:p.uid,perm:null,units:[{...unitOf(e,''),targets:[],targets2:[]}],params:{},forced:false,thisAb:e});resolveTop();if(pick&&pick.mode==='choice'){const A={};for(const q of pick.qs)A[q.key]=q.opts.slice(0,q.pickN).map(o=>o[0]);pick=null;resolveTop(A);}0`);
  h.log('après activation',await st());
  h.js(`enterStep('end');pushPending();while(S.stack.length)resolveTop();0`);
  h.log('étape de fin',await st());
  h.js(`enterStep('cleanup');pushPending();while(S.stack.length)resolveTop();0`);
  h.log('nettoyage',await st());
};
