// Suspects Mage's Attendant à Portent of Calamity : total de VM 8, facultatifs, « jusqu'à ».
module.exports=async(W,h)=>{
  const reset=()=>h.js(`pick=null;toast='';S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='main1';for(const p of S.players)for(const z of Object.keys(p.zones))p.zones[z]=[];0`);
  const names=z=>h.js(`Z('p1','${z}').map(e=>e.card.name).join('+')||'-'`);
  const bf=()=>h.js(`S.perms.map(x=>x.card.name).join('+')||'-'`);
  const q=()=>h.js(`pick?.qs?'min '+(pick.qs[pick.i].pickMin??'-')+' / '+(pick.qs[pick.i].pickN??'oui-non'):'aucune question'`);
  // March from the Tomb : la contrainte de total
  h.log('March :',await h.jsa(`const c=await dbCard('March from the Tomb');return JSON.stringify(c.spell.target.tc);`));
  reset();const e=await h.add('Mistbreath Elder','battlefield');
  h.js(`S.pending=[];enterStep('upkeep');pushPending();topRun(()=>resolveTop());0`);h.log('Elder seul :',q());h.js(`answer([])`);h.log('  refus : bf',bf());
  // Nexus of Becoming : exil facultatif ; Patron : jusqu'à deux terrains
  reset();await h.add('Nexus of Becoming','battlefield');for(const n of ['Grizzly Bears','Hill Giant'])await h.add(n,'hand');await h.add('Island','library');
  h.js(`enterStep('bcombat');pushPending();topRun(()=>resolveTop());0`);h.log('Nexus :',q());h.js(`answer([])`);h.log('  refus : bf',bf(),'| main',names('hand'));
  reset();const p=await h.add('Patron of the Moon','battlefield');for(const n of ['Island','Forest','Swamp'])await h.add(n,'hand');
  h.js(`const p=S.perms[0];const d=p.card.activations[0];S.stack.push({uid:'sa',kind:'ability',name:p.card.name,text:'',card:p.card,controller:'p1',src:{controller:'p1',colors:[],types:[]},srcUid:p.uid,units:[{...unitOf(d,''),targets:[]}],params:{}});topRun(()=>resolveTop());0`);h.log('Patron :',q());h.js(`answer([pick.qs[pick.i].opts[0][0]])`);h.log('  un seul : bf',bf());
  // may sur les déclenchements ; Obscura sans cible obligatoire
  for(const n of ['One with Nature','Phantom Carriage','Obscura Interceptor'])h.log(n,await h.jsa(`const c=await dbCard('${n}');const a=c.abilities.find(a=>a.kind==='triggered');const r=a.do.find(x=>x.do==='reflexive')?.ab;return r?'cibles '+r.minTargets+' à '+r.maxTargets:'may '+a.may;`));
};
