// Points de suites.txt : Urza Assembles the Titans (I), Urgent Necropsy, Portent of Calamity, Moonlight Bargain, Mana-Charged Dragon.
module.exports=async(W,h)=>{
const reset=()=>h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.emblems=[];S.loop=null;S._loopHalt=null;pick=null;S.active='p1';S.phase='main1';S.combat=null;for(const p of S.players){p.life=40;for(const z in p.zones)p.zones[z]=[];}0`);
const zone=(z,p='p1')=>h.js(`Z('${p}','${z}').map(e=>e.card.name).join(',')||'-'`);
// Urza I : révélation facultative pour toute carte, mise en main seulement d'un planeswalker
for(const top of ['Forest','Ajani, Mentor of Heroes'])for(const rep of ['yes','no']){
  reset();const u=await h.add('Urza Assembles the Titans','battlefield','p1');await h.add(top,'library','p1');
  h.log('Urza I',top,rep,':',h.js(`const p=S.perms.find(x=>x.uid==='${u}');S.pending=[{uid:'t1',srcUid:p.uid,src:p,srcName:p.card.name,controller:'p1',ab:p.card.abilities.find(a=>a.on&&a.on.n===1),ev:{}}];pushPending();resolveTop();let g=0,q=[];while(pick?.qs&&g++<6){const x=pick.qs[pick.i];q.push(x.q.replace(/^.*? : /,'').slice(0,60));answer(x.a?'${rep}':[]);}q.join(' / ')+' | main '+Z('p1','hand').map(e=>e.card.name).join(',')+' | dessus '+Z('p1','library').map(e=>e.card.name).join(',')`));
}
// Urgent Necropsy : la même créature-artefact pour deux « cible » (115.3), comptée une fois
reset();const s=await h.add('Solemn Simulacrum','battlefield','p2');const n=await h.add('Urgent Necropsy','hand','p1');
const g=await h.add('Colossal Dreadmaw','graveyard','p1');
h.log('Necropsy',h.js(`const l=locate('${n}');openCheck(l.e.card,'p1','cast',null,null,'${n}');pick.sel={0:['${s}'],1:['${s}']};const ex=xCosts(pick)[0];pick.xs={0:['${g}']};'preuves '+xN(ex,pick)+' ok '+xCheck(ex,0,pick,R.X).ok`));
h.log('Necropsy',h.js(`pick.force=true;render();doStack();resolveTop();'champ '+S.perms.length+' cim p2 '+Z('p2','graveyard').map(e=>e.card.name).join(',')+' exil '+Z('p1','exile').length`));
// Portent of Calamity : au plus une carte par type, sort gratuit à partir de quatre
for(const sel of [[0,1,2],[0,1,2,3]]){
  reset();for(const c of ['Grizzly Bears','Lightning Bolt','Forest','Sol Ring','Raging Goblin'])await h.add(c,'library','p1');
  h.js(`S.stack=[{uid:'s1',kind:'ability',name:'Portent of Calamity',controller:'p1',params:{X:5},units:[{targets:[],parts:[],actions:[{do:'loop',kind:'portent'}]}]}];resolveTop();0`);
  h.log('Portent',h.js(`const L=S.loop;const C=L.cards;'deux créatures '+atraxaOk([C[0],C[4]])`));
  h.js(`const L=S.loop;for(const i of ${JSON.stringify(sel)})loopStep('loopput',{id:L.cards[i].id});loopStep('loopgo',{});0`);
  h.log('Portent exil',sel.length,':',h.js(`S.loop?S.loop.stage+' lançables '+S.loop.castable.map(i=>locate(i).e.card.name).join(','):'fini'`),'| main',zone('hand'),'| cim',zone('graveyard'));
  if(sel.length===4){h.js(`loopStep('loopstop',{});0`);h.log('Portent fin main',zone('hand'),'| exil',zone('exile'));}
}
// Moonlight Bargain : 2 PV par carte gardée, impossible au-delà du total de PV
for(const life of [40,3]){
  reset();h.js(`P_('p1').life=${life};0`);for(const c of ['Grizzly Bears','Lightning Bolt','Forest','Sol Ring','Raging Goblin','Island'])await h.add(c,'library','p1');
  h.js(`S.stack=[{uid:'s2',kind:'ability',name:'Moonlight Bargain',controller:'p1',units:[{targets:[],parts:[],actions:[{do:'loop',kind:'moonlight'}]}]}];resolveTop();const L=S.loop;loopStep('loopput',{id:L.cards[0].id});loopStep('loopput',{id:L.cards[1].id});loopStep('loopgo',{});0`);
  h.log('Moonlight',life,'PV :',h.js(`P_('p1').life+(S.loop?' (refusé)':'')`),'| main',zone('hand'),'| cim',zone('graveyard'));
}
// Mana-Charged Dragon : +X/+0, X = total payé par tous les joueurs
reset();const d=await h.add('Mana-Charged Dragon','battlefield','p1');for(const p of ['p1','p1','p2','p2','p2'])await h.add('Mountain','battlefield',p);
h.log('Dragon',h.js(`const p=S.perms.find(x=>x.uid==='${d}');S.pending=[{uid:'t3',srcUid:p.uid,src:p,srcName:p.card.name,controller:'p1',ab:p.card.abilities.find(a=>a.on&&a.on.event==='attacks'),ev:{}}];pushPending();resolveTop();let g=0;const n={p1:'2',p2:'3'};while(pick?.qs&&g++<9){const x=pick.qs[pick.i];const who=x.key.split(':').pop();answer([n[who]||'0']);}const o=compute(S).X.objs['${d}'];o.p+'/'+o.t+' engagés '+S.perms.filter(q=>q.tapped).length`));
};
