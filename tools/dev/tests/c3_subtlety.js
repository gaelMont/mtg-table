// Subtlety : à l'arrivée, un sort de créature ou de planeswalker visé quitte la pile (sans être contré) ; son propriétaire le met sur le dessus ou sous sa bibliothèque ; l'évocation exile une carte bleue de la main
module.exports=async(W,h)=>{
  const sub=await h.add('Subtlety','battlefield','p1');
  const spell=(name,pid)=>h.jsa(`const e={id:'t'+(S.nextId++),card:clone(await dbCard(${JSON.stringify(name)}))};const uid='s'+(S.nextId++);S.stack.push({uid,kind:'spell',name:${JSON.stringify(name)},text:'',card:e.card,controller:'${pid}',owner:'${pid}',src:e,srcUid:null,perm:null,units:[{targets:[],targets2:[],actions:[],parts:[]}],params:{},forced:false,thisAb:null});return uid`);
  const trig=(tg)=>h.js(`const p=S.perms.find(x=>x.card.name==='Subtlety');const ab=p.card.abilities.find(a=>a.kind==='triggered');S.stack.push({uid:'t'+(S.nextId++),kind:'ability',name:'Subtlety',text:ab.text,card:p.card,controller:'p1',src:p,srcUid:p.uid,perm:null,units:[{...unitOf({target:ab.target,minTargets:0,actions:ab.do},''),targets:${JSON.stringify(tg)},targets2:[]}],params:{},forced:false,thisAb:ab});0`);
  const run=(ans)=>h.js(`resolveTop();if(pick&&pick.mode==='choice'){const A={};for(const q of pick.qs)A[q.key]='${ans}';pick=null;resolveTop(A);}0`);
  const st=()=>h.js(`'pile: '+S.stack.map(x=>x.name).join(',')+' | bib p2: haut='+(Z('p2','library')[0]?.card.name)+' bas='+(Z('p2','library').slice(-1)[0]?.card.name)+' | cim p2: '+Z('p2','graveyard').map(e=>e.card.name).join(',')`);
  h.log('départ',await st());
  const s1=await spell('Grizzly Bears','p2');trig(['S:'+s1]);run('top');
  h.log('propriétaire choisit le dessus',await st());
  const s2=await spell('Hill Giant','p2');trig(['S:'+s2]);run('bottom');
  h.log('propriétaire choisit le dessous',await st());
  const s3=await spell('Lightning Bolt','p2');trig(['S:'+s3]);h.js(`resolveTop();0`);
  h.log('cible illégale (éclair) : le sort reste',await st());
  h.log('évocation :',h.js(`JSON.stringify((S.perms.find(x=>x.card.name==='Subtlety').card.ways||[]).map(w=>w.k+' '+(w.extra||[]).map(e=>e.kind+':'+e.n).join('+')))`));
};
