// « Distribuez N marqueurs » : répartition entre les cibles (601.2d), à la résolution pour les déclenchements ; retrait au nettoyage (Shambling Swarm).
const RAZ=`S.perms=[];S.stack=[];S.pending=[];S.delayed=[];S.active='p1';S.phase='main1';pick=null;for(const p of S.players){for(const z of ['hand','graveyard','exile','library'])Z(p.id,z).length=0;}`;
module.exports=async(W,h)=>{
  const marks=(k='+1/+1')=>h.js(`S.perms.map(p=>p.card.name.split(' ')[0]+':'+(p.counters['${k}']||0)).join(' ')`);
  const clic=v=>h.js(`answer('${v}');0`);
  const q=()=>h.js(`pick?pick.qs[0].q.split(' : ')[1]:'-'`);
  const sort=(name,units,extra='')=>h.jsa(`const c=await dbCard(${JSON.stringify(name)});const U=${JSON.stringify(units)};S.stack.push({uid:'s'+(S.nextId++),kind:'spell',name:c.name,controller:'p1',owner:'p1',card:clone(c),src:{...cardAsObj(c,'p1'),uid:'t1'},units:[{...unitOf(c.spell,''),...U}],params:{},remembered:[],perm:null});render();resolveTop();return 1;`);
  const etb=(name,sel)=>h.jsa(`const c=await dbCard(${JSON.stringify(name)});const p=addPerm(clone(c),'p1');render();emit({type:'etb',uid:p.uid},compute(S).X);for(const t of S.pending)t.sel=${JSON.stringify(sel)};pushPending();resolveTop();return p.uid;`);
  h.js(RAZ);const a=await h.add('Grizzly Bears'),b=await h.add('Hill Giant');
  await etb('Glint Weaver',[a,b]);h.log('Glint Weaver :',q());clic('2');h.log(' ',marks(),'question',q());
  h.js(RAZ);const c=await h.add('Grizzly Bears');await etb('Wurmskin Forger',[c]);h.log('Forger, une cible :',q(),marks());
  // sort : répartition annoncée au lancement ; la part d'une cible partie est perdue
  h.js(RAZ);const d=await h.add('Grizzly Bears'),e=await h.add('Hill Giant');
  await sort('Elven Rite',{targets:[d,e],div:{[d]:1,[e]:1}});h.log('Elven Rite 1/1 :',marks());
  h.js(RAZ);const f=await h.add('Grizzly Bears'),g=await h.add('Hill Giant'),i=await h.add('Craw Wurm');
  await h.jsa(`const c=await dbCard('Blessings of Nature');S.stack.push({uid:'sx',kind:'spell',name:c.name,controller:'p1',owner:'p1',card:clone(c),src:{...cardAsObj(c,'p1'),uid:'t1'},units:[{...unitOf(c.spell,''),targets:['${f}','${g}','${i}'],div:{'${f}':1,'${g}':2,'${i}':1}}],params:{},remembered:[],perm:null});S.perms=S.perms.filter(p=>p.uid!=='${g}');render();resolveTop();return 1;`);
  h.log('Blessings 1/2/1, Géant parti :',marks());
  // Shambling Swarm : -1/-1 retirés au nettoyage
  h.js(RAZ);const j=await h.add('Craw Wurm','battlefield','p2'),k=await h.add('Hill Giant','battlefield','p2');
  await h.jsa(`const c=await dbCard('Shambling Swarm');const p=addPerm(clone(c),'p1');render();emit({type:'dies',uid:p.uid,obj:compute(S).X.objs[p.uid]},compute(S).X);S.perms=S.perms.filter(x=>x!==p);for(const t of S.pending)t.sel=['${j}','${k}'];pushPending();resolveTop();return 1;`);
  clic('2');h.log('Swarm :',marks('-1/-1'),'différées',h.js(`S.delayed.length`));
  h.js(`S.phase='end';fireDelayed('cleanup');pushPending();while(S.stack.length)resolveTop();0`);h.log('  au nettoyage :',marks('-1/-1'));
  // sans cible : Invoke Justice (créatures du joueur ciblé, y compris la carte revenue)
  h.js(RAZ);await h.add('Grizzly Bears');await h.add('Hill Giant','battlefield','p2');await h.add('Craw Wurm','graveyard');
  const id=await h.jsa(`const c=await dbCard('Invoke Justice');return candidates(c.spell.target,compute(S).X)[0].uid;`);
  await sort('Invoke Justice',{targets:[id],targets2:['P:p1']});h.log('Invoke Justice :',q());clic('3');h.log(' ',marks());
  h.js(RAZ);const l=await h.add('Grizzly Bears','battlefield','p2'),m=await h.add('Hill Giant','battlefield','p2');
  await h.jsa(`const c=await dbCard('Crashing Wave');S.stack.push({uid:'sw',kind:'spell',name:c.name,controller:'p1',owner:'p1',card:clone(c),src:{...cardAsObj(c,'p1'),uid:'t1'},units:[{...unitOf(c.spell,''),targets:['${l}','${m}']}],params:{X:2},remembered:[],perm:null});render();resolveTop();return 1;`);
  h.log('Crashing Wave :',q());clic('1');h.log(' ',marks('stun'));
};
