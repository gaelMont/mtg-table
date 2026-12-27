// Confounding Conundrum (603.4) et Consul's Lieutenant (renommée, 702.112b)
module.exports=async(W,h)=>{
  const reset=()=>h.js(`S.perms=[];S.stack=[];S.pending=[];S.ts={lifeGained:{},attackers:0,drawn:{},spells:{}};S.active='p2';S.phase='main1';pick=null;0`);
  const land=async()=>{const id=await h.add('Forest','hand','p2');h.js(`{const e=Z('p2','hand').splice(Z('p2','hand').findIndex(x=>x.id==='${id}'),1)[0];const p=cardToBattlefield(e,'p2');}render();0`);};
  const solve=()=>{let g=0;while(h.js('!!pick||S.stack.length>0||S.pending.length>0')&&g++<20){if(h.js('!!pick')){const q=h.js('pick.qs?.[pick.i]');if(!q){h.log('pick',h.js('pick.mode'));break;}h.js(`answer(${JSON.stringify(q.opts?[q.opts[0][0]]:q.a[0][0])})`);}else if(h.js('S.stack.length>0'))h.js('resolveTop();render();0');else{h.js('pushPending();render();0');}}};
  const st=()=>h.js(`'terrains p2 : '+S.perms.filter(p=>p.card.name==='Forest').length+', main : '+Z('p2','hand').length`);
  reset();await h.add('Confounding Conundrum');
  await land();h.log('premier terrain, déclenchements :',h.js('S.stack.length+S.pending.length'));solve();h.log(st());
  await land();h.log('second terrain, déclenchements :',h.js('S.stack.length+S.pending.length'));solve();h.log(st());
  await land();h.js(`{const u=S.perms[S.perms.length-1].uid;removePerm(u,'gy',compute(S).X);}render();0`);solve();h.log('terrain parti avant résolution,',st());
  reset();await h.add('Confounding Conundrum');
  for(let i=0;i<2;i++)await h.add('Forest','graveyard','p2');
  await h.add('Splendid Reclamation','hand','p2');
  h.js(`{const e=Z('p2','hand').splice(Z('p2','hand').findIndex(x=>x.card.name==='Splendid Reclamation'),1)[0];S.stack.push({uid:'s'+(S.nextId++),kind:'spell',name:e.card.name,text:e.card.oracle,card:e.card,controller:'p2',units:[{targets:[],parts:[],actions:e.card.spell.actions}]});}resolveTop();render();0`);
  h.log('deux terrains simultanés, déclenchements :',h.js('S.stack.length+S.pending.length'));

  for(const ren of [false,true]){reset();h.js(`S.active='p1';S.effects=[];0`);
    const l=await h.add("Consul's Lieutenant");const b=await h.add('Grizzly Bears');const c=await h.add('Grizzly Bears');
    h.js(`{const p=S.perms.find(x=>x.uid==='${l}');p.renowned=${ren};S.phase='attackers';S.combat={attackers:{'${l}':'p2','${b}':'p2'},blockers:{}};emit({type:'attacks',uid:'${l}',player:'p2'});}render();0`);solve();
    h.log('renommée',ren,':',h.js(`['${l}','${b}','${c}'].map(u=>{const o=compute(S).X.objs[u];return o.p+'/'+o.t}).join(' ')`));}
};
