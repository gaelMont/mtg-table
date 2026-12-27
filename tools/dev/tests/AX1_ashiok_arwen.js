// Ashiok, Nightmare Muse (jeton, -3, -7), Ashiok's Erasure (même nom interdit), Arwen, Mortal Queen (retrait de marqueur indestructible).
module.exports=async(W,h)=>{
  const reset=()=>h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.emblems=[];S.loop=null;pick=null;S.active='p1';S.phase='main1';S.players.forEach(p=>{for(const z of ['library','graveyard','exile','hand'])Z(p.id,z).length=0});render();0`);
  const drain=()=>h.js(`let g=0;const ans=()=>{let n=0;while(pick&&n++<9){const q=pick.qs[pick.i];answer(q.opts?q.opts.slice(0,q.pickN||1).map(o=>o[0]):'yes');}};ans();pushPending();ans();while(S.stack.length&&g++<6){resolveTop();ans();pushPending();ans();}render();0`);
  const ab=(u,i,tg)=>{h.js(`openCheck(null,null,'ability','${u}',${i});pick.sel=${JSON.stringify(tg?{'0':[tg]}:{})};render();doStack();0`);drain();};
  const z=(p,n)=>h.js(`Z('${p}','${n}').map(e=>e.card.name).join(',')||'-'`);
  const bf=()=>h.js(`S.perms.map(p=>p.card.name+'('+p.controller+')').join(',')||'-'`);
  const fresh=u=>h.js(`S.perms.find(p=>p.uid==='${u}').pwUsed=0;0`);
  reset();
  let a=await h.add('Ashiok, Nightmare Muse','battlefield','p1');h.js(`S.perms[0].counters.loyalty=20;0`);
  ab(a,0);h.log('+1 :',bf());
  for(const n of ['Island','Lightning Bolt','Forest'])await h.add(n,'library','p2');
  h.js(`emit({type:'attacks',uid:S.perms.find(p=>p.card.token).uid,player:'p2'},R.X);0`);drain();h.log('jeton attaque : exil p2',z('p2','exile'),'| biblio',z('p2','library'));
  fresh(a);const g=await h.add('Grizzly Bears','battlefield','p2');await h.add('Divination','hand','p2');
  ab(a,1,g);h.log('-3 : main p2',z('p2','hand'),'| exil p2',z('p2','exile'));
  fresh(a);const t=h.js(`S.perms.find(p=>p.card.token).uid`);await h.add('Island','hand','p1');ab(a,1,t);h.log('-3 sur jeton : bf',bf(),'| exil p1',z('p1','exile'));
  // Arwen volée : le propriétaire exile, pas le contrôleur
  fresh(a);const st=await h.add('Grizzly Bears','battlefield','p2');h.js(`S.perms.find(p=>p.uid==='${st}').owner='p1';0`);await h.add('Forest','hand','p1');await h.add('Plains','hand','p2');
  ab(a,1,st);h.log('-3 volé : main p1',z('p1','hand'),'| exil p1',z('p1','exile'),'| main p2',z('p2','hand'));
  fresh(a);await h.add('Shock','exile','p1');
  await h.add('Opt','exile','p2');h.js(`Z('p2','exile').find(e=>e.card.name==='Opt').faceDown=true;0`);
  ab(a,2);h.log('-7 : lançables',h.js(`S.loop?S.loop.castable.map(i=>locate(i).e.card.name).sort().join(','):'aucun'`));
  for(let i=0;i<4&&h.js(`!!(S.loop&&S.loop.castable.length)`);i++){h.js(`const id=S.loop.castable[0];openCheck(locate(id).e.card,'p1','cast',null,null,id);if(pick){pick.sel={'0':['P:p2']};doStack();}0`);}
  h.log('pile',h.js(`S.stack.map(x=>x.name+'('+x.controller+')').join(',')||'-'`),'| reste',h.js(`S.loop?S.loop.castable.length:'fini'`));
  // Erasure
  reset();
  await h.add('Lightning Bolt','hand','p2');
  h.js(`S.active='p2';const e=Z('p2','hand')[0];openCheck(e.card,'p2','cast',null,null,e.id);pick.sel={'0':['P:p1']};doStack();0`);
  await h.add("Ashiok's Erasure",'hand','p1');
  h.js(`const f=Z('p1','hand')[0];openCheck(f.card,'p1','cast',null,null,f.id);doStack();resolveTop();0`);drain();
  h.log('Erasure : exil p2',z('p2','exile'),'| pile',h.js(`S.stack.length`));
  const can=async(n,p)=>{const id=await h.add(n,'hand',p);const r=h.js(`(()=>{const e=locate('${id}').e;openCheck(e.card,'${p}','cast',null,null,'${id}');const ok=timing(e.card,'${p}','cast',null,null).ok;pick=null;return ok;})()`);h.js(`takeCard('${id}');0`);return r;};
  h.log(' p2 Bolt',await can('Lightning Bolt','p2'),'| p2 Shock',await can('Shock','p2'),'| p1 Bolt',await can('Lightning Bolt','p1'));
  h.js(`removePerm(S.perms.find(p=>p.card.name==="Ashiok's Erasure").uid,'gy',compute(S).X);0`);drain();h.log('exil p2',z('p2','exile'));
  h.log('Erasure part : main p2',z('p2','hand'),'| p2 Bolt',await can('Lightning Bolt','p2'));
  // Arwen
  reset();
  const w=await h.jsa(`const p=addPerm(clone(await dbCard('Arwen, Mortal Queen')),'p1');render();return p.uid;`);
  const b=await h.add('Grizzly Bears','battlefield','p1');
  const c=u=>h.js(`render();(()=>{const o=R.X.objs['${u}'],p=S.perms.find(q=>q.uid==='${u}');return o?o.p+'/'+o.t+' '+JSON.stringify(p.counters)+(hasKw(o,'Indestructible')?' indes':'')+(hasKw(o,'Lifelink')?' lien':''):'mort'})()`);
  h.log('Arwen',c(w));
  h.js(`S.players[0].pool&&0;0`);for(let i=0;i<2;i++)await h.add('Forest','battlefield','p1');
  ab(w,0,b);h.log(' après : Arwen',c(w),'| ours',c(b));
};
