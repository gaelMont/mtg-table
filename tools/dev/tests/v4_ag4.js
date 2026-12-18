// Pyromancer Ascension (même nom au cimetière), Whippoorwill (non redirection), entretien cumulatif à coût non mana (702.24a), Keruga
module.exports=async(W,h)=>{
  const reset=(a)=>h.js(`S.perms=[];S.stack=[];S.pending=[];S.loop=null;S.active='p1';S.phase='${a||'main1'}';pick=null;P_('p1').life=20;P_('p2').life=20;for(const p of S.players)for(const z of ['hand','graveyard'])p.zones[z]=[];0`);
  const drain=(first)=>{for(let i=0;i<30&&(h.js(`!!pick`)||h.js(`S.stack.length`));i++){if(h.js(`!!pick`)){h.js(`(()=>{const q=pick.qs[pick.i];if(q.opts){const n=q.pickN||1;answer(q.opts.slice(0,n).map(o=>o[0]));}else answer('${first||'paid'}');pushPending();})()`);}else h.js(`resolveTop();pushPending();0`);}};
  const upkeep=(ans)=>{h.js(`emit({type:'step',step:'upkeep',player:'p1'});pushPending();0`);drain(ans);};
  const cast=(name)=>h.js(`const e=Z('p1','hand').find(x=>x.card.name==='${name}');Z('p1','hand').splice(Z('p1','hand').indexOf(e),1);const uid='s'+(S.nextId++);S.stack.push({uid,kind:'spell',name:e.card.name,text:e.card.oracle,card:e.card,controller:'p1',src:e,srcUid:null,perm:null,units:[{...unitOf(e.card.spell,''),targets:['P:p2'],targets2:[]}],params:{},forced:false,thisAb:null});emit({type:'cast',player:'p1',card:e.card,stackUid:uid});pushPending();0`);
  // Pyromancer Ascension
  reset();
  const pa=await h.add('Pyromancer Ascension','battlefield','p1');
  const q=()=>h.js(`(S.perms.find(x=>x.uid==='${pa}').counters.quest||0)`);
  await h.add('Lightning Bolt','hand','p1');cast('Lightning Bolt');drain('yes');
  h.log('Bolt lancé sans Bolt au cimetière : marqueurs',q());
  h.js(`S.stack=[];pick=null;0`);
  await h.add('Lightning Bolt','hand','p1');
  await h.add('Lightning Bolt','graveyard','p1');
  cast('Lightning Bolt');drain('yes');
  h.log('Bolt lancé avec un Bolt au cimetière : marqueurs',q());
  h.js(`S.stack=[];pick=null;0`);
  await h.add('Shock','hand','p1');await h.add('Lightning Bolt','graveyard','p1');
  cast('Shock');drain('yes');
  h.log('Shock sans Shock au cimetière : marqueurs',q());
  // Whippoorwill : non redirection
  reset();
  const bear=await h.add('Grizzly Bears','battlefield','p2');
  const ww=await h.add('Whippoorwill','battlefield','p1');
  h.js(`S.perms.find(x=>x.uid==='${ww}').summoningSick=false;0`);
  const ab=()=>h.js(`(()=>{const p=S.perms.find(x=>x.uid==='${ww}');const e=p.card.activations[0];S.stack.push({uid:'s'+(S.nextId++),kind:'ability',name:'Whippoorwill',text:e.label,card:p.card,controller:'p1',src:p,srcUid:p.uid,perm:null,units:[{...unitOf(e,''),targets:['${bear}'],targets2:[]}],params:{},forced:false,thisAb:e});resolveTop();return 0})()`);
  // redirection active (Shield-like) d'abord, puis Whippoorwill
  h.js(`S.prevNext=[{prot:{list:['${bear}']},src:'*',name:'toute source',turn:S.turn,mode:'redirect',to:'P:p1',left:null,once:false,by:'Test',ctl:'p1'}];0`);
  const dmg=()=>h.js(`(()=>{const X=compute(S).X;R.X=X;dealDmg({name:'Test',uid:null,controller:'p1',kws:[],types:[],colors:[]},'${bear}',2,false,X);return 'ours '+(S.perms.find(x=>x.uid==='${bear}')?.damage||0)+' | PV p1 '+P_('p1').life})()`);
  h.log('redirection seule :',dmg());
  h.js(`S.perms.find(x=>x.uid==='${bear}').damage=0;P_('p1').life=20;0`);
  ab();
  h.log('après Whippoorwill :',dmg());
  // entretien cumulatif
  reset();
  const ab1=await h.add('Aboroth','battlefield','p1');h.js(`S.stack=[];S.pending=[];pick=null;0`);
  const c=(u,k)=>h.js(`(()=>{const p=S.perms.find(x=>x.uid==='${u}');return p?'âge '+(p.counters.age||0)+' -1/-1 '+(p.counters['-1/-1']||0)+' '+compute(S).X.objs['${u}'].p+'/'+compute(S).X.objs['${u}'].t:'sacrifié'})()`);
  upkeep('paid');h.log('Aboroth, entretien 1 payé :',c(ab1));
  upkeep('paid');h.log('Aboroth, entretien 2 payé :',c(ab1));
  upkeep('notpaid');h.log('Aboroth, entretien 3 refusé :',c(ab1));
  reset();
  const sa=await h.add('Sheltering Ancient','battlefield','p1');const b2=await h.add('Grizzly Bears','battlefield','p2');h.js(`S.stack=[];S.pending=[];pick=null;0`);
  upkeep('paid');upkeep('paid');
  h.log('Sheltering Ancient, 2 entretiens, ours adverse :',h.js(`(S.perms.find(x=>x.uid==='${b2}').counters['+1/+1']||0)`),'|',c(sa).replace(/-1\/-1 \d+ /,''));
  h.js(`S.perms=S.perms.filter(x=>x.uid!=='${b2}');S.stack=[];pick=null;0`);
  upkeep('paid');h.log('sans créature adverse :',c(sa));
  reset();
  const hl=await h.add('Herald of Leshrac','battlefield','p1');await h.add('Forest','battlefield','p2');await h.add('Island','battlefield','p2');h.js(`S.stack=[];S.pending=[];pick=null;0`);
  const lands=()=>h.js(`S.perms.filter(p=>compute(S).X.objs[p.uid].controller==='p1'&&p.card.name!=='Herald of Leshrac').map(p=>p.card.name).sort().join(',')||'aucun'`);
  upkeep('paid');h.log('Herald, entretien 1 payé, terrains pris :',await lands(),'|',c(hl).replace(/-1\/-1 \d+ /,''));
  upkeep('paid');h.log('Herald, entretien 2 (un seul terrain à prendre, 2 requis) :',c(hl),'| terrains de p1 :',await lands());
  h.log('Herald, entretien 3 (plus de terrain) :',c(hl),'| terrains de p2 :',h.js(`S.perms.filter(p=>compute(S).X.objs[p.uid].controller==='p2').map(p=>p.card.name).join(',')`));
  reset();
  const jg=await h.add('Jötun Grunt','battlefield','p1');
  for(let i=0;i<3;i++)await h.add('Forest','graveyard','p1');
  await h.add('Island','graveyard','p2');
  h.js(`S.stack=[];S.pending=[];pick=null;0`);
  const gy=()=>h.js(`Z('p1','graveyard').length+'/'+Z('p2','graveyard').length+' lib p1 '+Z('p1','library').length`);
  const l0=await h.js(`Z('p1','library').length`);
  upkeep('paid');h.log('Jötun Grunt, entretien 1 payé :',c(jg).replace(/-1\/-1 \d+ /,''),'| cimetières',await gy(),'| bibliothèque +'+(h.js(`Z('p1','library').length`)-l0));
  upkeep('paid');h.log('entretien 2 (2 paiements de 2 cartes, 2 cartes restantes) :',c(jg).replace(/-1\/-1 \d+ /,''));
  reset();
  const jg2=await h.add('Jötun Grunt','battlefield','p1');h.js(`S.perms.find(x=>x.uid==='${jg2}').counters.age=1;0`);
  for(let i=0;i<2;i++){await h.add('Forest','graveyard','p1');await h.add('Island','graveyard','p2');}
  h.js(`S.stack=[];S.pending=[];pick=null;0`);
  upkeep('paid');h.log('Jötun Grunt, âge 2, deux cimetières de 2 cartes :',c(jg2).replace(/-1\/-1 \d+ /,''),'| cimetières',await gy());
  // Keruga
  reset();
  const kr=await h.add('Keruga, the Macrosage','hand','p1');
  for(const n of ['Craw Wurm','Grizzly Bears','Forest'])await h.add(n,'battlefield','p1');
  for(let i=0;i<5;i++)await h.add('Island','library','p1');
  h.js(`moveEntry(takeCard('${kr}'),'battlefield','p1');pushPending();0`);drain('yes');
  h.log('Keruga arrive avec Craw Wurm (MV 6), Ours (MV 2), Forêt : cartes piochées',h.js(`Z('p1','hand').length`));
};
