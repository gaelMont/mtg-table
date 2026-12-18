// Veil of Summer : pioche conditionnelle, sorts non contrecarrables, défense talismanique contre le bleu et le noir pour le joueur et ses permanents (702.11d).
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.loop=null;S.active='p1';S.phase='main1';S.ts={spells:{},cast:[]};0`);
  const mine=await h.add('Grizzly Bears','battlefield','p1'),theirs=await h.add('Hill Giant','battlefield','p2');
  for(let i=0;i<3;i++)await h.add('Forest','library','p1');
  const tg=(who,col,t,f)=>h.js(`(()=>{const X=compute(S).X;const r=legalAny('${t}',${JSON.stringify(f)},{controller:'${who}',colors:['${col}'],name:'x',types:['Instant'],uid:'zz'},X);return r.ok?'ciblable':'protégé'})()`);
  const rows=()=>['U','B','R'].map(c=>c+':'+tg('p2',c,'P:p1',{players:1})+'/'+tg('p2',c,mine,{types:['Creature']})).join(' ');
  h.log('avant : joueur/ours',rows());
  await h.add('Veil of Summer','hand','p1');
  const hand0=h.js(`Z('p1','hand').length`);
  const cast=()=>h.js(`const e=Z('p1','hand').find(x=>x.card.name==='Veil of Summer');const uid='s'+(S.nextId++);S.stack.push({uid,kind:'spell',name:e.card.name,text:e.card.oracle,card:e.card,controller:'p1',src:{...e,controller:'p1'},srcUid:null,perm:null,units:[{...unitOf(e.card.spell,''),targets:[],targets2:[]}],params:{},forced:false,thisAb:null});emit({type:'cast',player:'p1',card:e.card,stackUid:uid});pushPending();resolveTop();0`);
  cast();
  const lib=()=>h.js(`Z('p1','library').length`);
  const l0=lib();cast();
  h.log('sans sort bleu ou noir adverse : cartes piochées',l0-lib());
  h.log('après : joueur/ours',rows());
  h.log('permanent adverse',tg('p1','U',theirs,{types:['Creature']}));
  h.js(`S.perms=S.perms.filter(x=>x.uid==='${mine}');S.stack=[];S.ts.castL={};0`);
  // les effets « jusqu'à la fin du tour » prennent fin au nettoyage
  const cp=await h.add('Doom Blade','hand','p2');
  h.js(`S.ts.castL={p2:[Z('p2','hand').find(x=>x.card.name==='Doom Blade').card]};0`);
  const l1=lib();cast();
  h.log('sort noir adverse lancé ce tour : cartes piochées',l1-lib());
  h.js(`S.ts.castL={p2:[Z('p2','hand').find(x=>x.card.name==='Doom Blade').card]};0`);
  await h.add('Lightning Bolt','hand','p2');await h.add('Veil of Summer','hand','p1');
  h.js(`S.ts.castL={p2:[Z('p2','hand').find(x=>x.card.name==='Lightning Bolt').card]};0`);
  const l2=lib();cast();h.log('sort rouge adverse seul : cartes piochées',l2-lib());
};
