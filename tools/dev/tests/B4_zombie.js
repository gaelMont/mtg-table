// Retours « Zombie noir en plus de ses autres couleurs et types » (611.2c, 613.1d-e).
module.exports=async(W,h)=>{
  const reset=()=>h.js(`pick=null;S.perms=[];S.stack=[];S.pending=[];S.delayed=[];S.effects=[];S.active='p1';S.phase='main1';S.players.forEach(p=>{Z(p.id,'graveyard').length=0;Z(p.id,'hand').length=0;});0`);
  const show=()=>h.js(`render();S.perms.map(p=>{const o=R.X.objs[p.uid];return o.name+' ['+o.controller+'] '+o.sub.join('/')+' '+o.colors.join('')+' +'+(p.counters['+1/+1']||0)}).sort().join(' ; ')||'vide'`);
  const answer=()=>{for(let g=0;g<6&&h.js(`!!pick?.qs`);g++){const q=h.js(`pick.qs[pick.i]`);const v=q.opts?q.opts.slice(0,q.pickN||1).map(o=>o[0]):(q.a?q.a[0][0]:'y');h.js(`answer(${JSON.stringify(v)})`);}};
  const run=()=>{for(let g=0;g<6&&h.js(`!!(S.pending.length||S.stack.length)`);g++){h.js(`if(S.pending.length)pushPending();if(S.stack.length)resolveTop();render();0`);answer();}};
  const cast=async(name,targets=[])=>{const id=await h.add(name,'hand','p1');
    h.js(`{const e=takeCard('${id}').e;S.stack.push({uid:'s'+(S.nextId++),kind:'spell',name:e.card.name,text:e.card.oracle,card:e.card,controller:'p1',owner:'p1',src:{...e,controller:'p1'},srcUid:null,perm:null,units:[{...unitOf(e.card.spell,''),targets:${JSON.stringify(targets)},targets2:[]}],params:{X:3},forced:false,thisAb:null});resolveTop();render();}0`);answer();};
  for(const [name,own] of [['Rise from the Grave','p2'],['Ever After','p1'],['Necromantic Selection',null]]){
    reset();let t=[];
    if(own)t=['Z:'+await h.add('Grizzly Bears','graveyard',own)];else await h.add('Grizzly Bears','battlefield','p2');
    await cast(name,t);h.log(name,':',show());
  }
  // Grave Betrayal : retour au prochain pas de fin avec un marqueur +1/+1
  reset();await h.add('Grave Betrayal','battlefield','p1');const b=await h.add('Grizzly Bears','battlefield','p2');
  h.js(`{render();removePerm('${b}','gy',R.X);render();}0`);run();
  h.js(`S.phase='end';fireDelayed('end');render();0`);run();h.log('Grave Betrayal :',show());
  // Lim-Dûl : retour depuis le cimetière après la mort (coût payé)
  reset();await h.add("Lim-Dûl the Necromancer",'battlefield','p1');await h.add('Swamp','battlefield','p1');await h.add('Swamp','battlefield','p1');
  const b2=await h.add('Grizzly Bears','battlefield','p2');h.js(`{render();removePerm('${b2}','gy',R.X);render();}0`);run();h.log('Lim-Dûl :',show().split(' ; ').filter(x=>/Bear/.test(x)).join()||'pas revenu');
  // Liliana -3
  reset();const li=await h.add("Liliana, Death's Majesty",'battlefield','p1');const sa=await h.add('Serra Angel','graveyard','p1');
  h.js(`{const p=S.perms.find(p=>p.uid==='${li}');const a=p.card.activations[1];S.stack.push({uid:'s'+(S.nextId++),kind:'ability',name:p.card.name,text:a.label,card:p.card,controller:'p1',src:p.card,srcUid:p.uid,perm:null,units:[{...unitOf(a,''),targets:['Z:${sa}'],targets2:[]}],params:{},forced:false,thisAb:null});resolveTop();render();}0`);answer();h.log('Liliana :',show());
  // Ratadrabik : copie noire en plus de ses couleurs
  reset();await h.add('Ratadrabik of Urborg','battlefield','p1');const is=await h.add('Isamaru, Hound of Konda','battlefield','p1');
  h.js(`{render();removePerm('${is}','gy',R.X);render();}0`);run();h.log('Ratadrabik :',show());
  // Ghouls' Night Out
  reset();await h.add('Grizzly Bears','graveyard','p1');await h.add('Serra Angel','graveyard','p2');
  await cast("Ghouls' Night Out");h.log("Ghouls' Night Out :",show(),h.js(`S.perms.map(p=>R.X.objs[p.uid].abilities.some(a=>a.name==='Decayed')).join()`));
  // Starnheim Unleashed : un jeton, ou X si prévu
  for(const ft of [false,true]){reset();const s=await h.add('Starnheim Unleashed','hand','p1');
    h.js(`{const e=takeCard('${s}').e;S.stack.push({uid:'s'+(S.nextId++),kind:'spell',name:e.card.name,text:e.card.oracle,card:e.card,controller:'p1',owner:'p1',src:{...e,controller:'p1'},srcUid:null,perm:null,units:[{...unitOf(e.card.spell,''),targets:[],targets2:[]}],params:{X:3},wasForetold:${ft},forced:false,thisAb:null});resolveTop();render();}0`);
    h.log(ft?'prévu X=3 :':'normal :',h.js(`S.perms.length`),show().split(' ; ')[0]);}
};
