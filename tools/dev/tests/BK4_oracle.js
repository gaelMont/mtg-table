// Relecture d'oracles (suspects Rip à Thirst for Discovery) : conditions et facultatifs.
module.exports=async(W,h)=>{
const reset=()=>h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.emblems=[];S.loop=null;pick=null;S.ts={};S.active='p1';S.phase='main1';S.combat=null;for(const p of S.players){p.life=40;for(const z in p.zones)p.zones[z]=[];}0`);
const zone=(z,p='p1')=>h.js(`Z('${p}','${z}').map(e=>e.card.name).sort().join(',')||'-'`);
const champ=()=>h.js(`S.perms.map(p=>p.card.name).sort().join(',')||'-'`);
// résout un sort de la base (ses actions) ; les questions « oui/non » reçoivent rep, les autres leur première option
const run=(n,i,rep='yes')=>h.jsa(`const c=clone(await dbCard(${JSON.stringify(n)}));const sp=${i==null?'c.spell':`c.abilities.filter(a=>a.kind==='triggered')[${i}]`};S.stack.push({uid:'s'+(S.nextId++),kind:'ability',name:c.name,controller:'p1',units:[{targets:[],parts:sp.parts||[],affects:sp.affects,duration:sp.duration||'eot',actions:sp.actions||sp.do}]});resolveTop();let g=0;while(pick?.qs&&g++<9){const x=pick.qs[pick.i];answer(x.a?'${rep}':x.opts.length?[x.opts[0][0]]:[]);}return g;`);
// Sift Through Sands : les DEUX sorts nommés, recherche facultative
for(const [cast,rep] of [[['Peer Through Depths','Reach Through Mists'],'yes'],[['Peer Through Depths','Peer Through Depths'],'yes'],[['Peer Through Depths','Reach Through Mists'],'no']]){
  reset();await h.add('The Unspeakable','library','p1');for(let i=0;i<3;i++)await h.add('Island','library','p1');
  await h.jsa(`const L=[];for(const n of ${JSON.stringify(cast)})L.push(clone(await dbCard(n)));S.ts.castL={p1:L};return 0;`);
  await run('Sift Through Sands',null,rep);h.log('Sift',cast.map(c=>c.split(' ')[0]).join('+'),rep,':',champ());
}
// High Marshal Arguel : les deux permanents nommés sont nécessaires
h.log('Arguel nom plafonné restant',await h.jsa(`const c=await dbCard('High Marshal Arguel');return String(JSON.stringify(c).includes('LimitMax'));`));
// Power Plant Worker : Mine Worker et Tower Worker
for(const L of [['Mine Worker','Tower Worker'],['Mine Worker','Mine Worker']]){
  reset();const u=await h.add('Power Plant Worker','battlefield','p1');for(const n of L)await h.add(n,'battlefield','p1');
  h.log('Worker',L.join('+'),h.js(`const p=S.perms[0];const a=p.card.activations[0];S.stack.push({uid:'w1',kind:'ability',name:p.card.name,controller:'p1',srcUid:p.uid,units:[{targets:[],parts:[],actions:a.actions}]});resolveTop();'marqueurs '+(p.counters['+1/+1']||0)`));
}
// Rip : « si Rip est engagé »
for(const t of ['autre','Rip']){
  reset();const r=await h.add('Rip, Spawn Hunter','battlefield','p1');const o=await h.add('Grizzly Bears','battlefield','p1');
  h.log('Rip engagé :',t,h.js(`const id='${t==='Rip'?r:o}';S.perms.find(p=>p.uid===id).tapped=true;S.phase='combat';S.pending=[];enterStep('main2');S.pending.length+S.stack.length`));
}
// Terminal Velocity : célérité, dégâts à la sortie, sacrifice à la fin
reset();await h.add('Hill Giant','hand','p1');await h.add('Grizzly Bears','battlefield','p2');
await run('Terminal Velocity',null);
h.log('Velocity',champ(),h.js(`const p=S.perms.find(q=>q.card.name==='Hill Giant');const X=compute(S).X;const hs=(X.objs[p.uid].abilities||[]).some(a=>a.name==='Haste');S.phase='main2';S.pending=[];enterStep('end');let g=0;while((S.pending.length||S.stack.length)&&g++<9){if(S.pending.length)pushPending();if(S.stack.length)resolveTop();}'célérité '+hs+' | champ '+(S.perms.map(q=>q.card.name+(q.damage?' ('+q.damage+' blessures)':'')).join(',')||'-')+' | cim p1 '+Z('p1','graveyard').map(e=>e.card.name).join(',')`));
// The Irencrag devient Everflame
reset();await h.add('The Irencrag','battlefield','p1');
h.log('Irencrag',h.js(`S.perms[0].card.abilities.filter(a=>a.kind==='triggered')[0].may`));
// Steamcore Scholar : un seul éphémère défaussé suffit
reset();await h.add('Forest','library','p1');await h.add('Forest','library','p1');await h.add('Lightning Bolt','hand','p1');
await run('Steamcore Scholar',0);h.log('Steamcore cim',zone('graveyard'),'| main',zone('hand'));
// Thicket Elemental et Songbirds : facultatifs
reset();await h.add('Grizzly Bears','library','p1');await h.add('Forest','library','p1');await run('Thicket Elemental',0);h.log('Thicket',champ());
};
