// Eerie Ultimatum : un nombre quelconque de cartes de permanent de noms différents du cimetière reviennent (instants et sorcellerie exclus ; doublons de nom écartés).
module.exports=async(W,h)=>{
  await h.add('Eerie Ultimatum','hand','p1');
  for(const n of ['Grizzly Bears','Grizzly Bears','Llanowar Elves','Lightning Bolt'])await h.add(n,'graveyard','p1');
  await h.add('Grizzly Bears','graveyard','p2');
  h.log('noms comptés (X)',await h.js(`ev({zoneNamesF:['you','graveyard',{notTypes:['Instant','Sorcery']}]},compute(S).X,{controller:'p1'})`));
  await h.js(`const e=Z('p1','hand').find(x=>x.card.name==='Eerie Ultimatum');const uid='s'+(S.nextId++);S.stack.push({uid,kind:'spell',name:e.card.name,text:e.card.oracle,card:e.card,controller:'p1',src:e,srcUid:null,perm:null,units:[{...unitOf(e.card.spell,''),targets:[],targets2:[]}],params:{},forced:false,thisAb:null});emit({type:'cast',player:'p1',card:e.card,stackUid:uid});pushPending();resolveTop();0`);
  let g=0;while(await h.js(`!!pick`)&&g++<5){const q=await h.js(`pick.qs[pick.i]`);h.log('choix :',q.opts.map(o=>o[1]).join(','));await h.js(`answer(${JSON.stringify(q.opts.map(o=>o[0]))})`);}
  const bf=n=>h.js(`S.perms.filter(p=>p.card.name==='${n}'&&p.controller==='p1').length`);
  h.log('Grizzly Bears',await bf('Grizzly Bears'),'Llanowar Elves',await bf('Llanowar Elves'));
  h.log('cimetière p1',await h.js(`Z('p1','graveyard').map(e=>e.card.name).sort().join(',')`));
};
