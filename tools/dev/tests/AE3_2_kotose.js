// Kotose : exil de la carte ciblée et de ses homonymes, jouer une seule des cartes exilées tant que Kotose est contrôlé (mana de n'importe quelle couleur)
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.emblems=[];S.active='p1';S.phase='main1';S.players.forEach(p=>{for(const z of ['hand','graveyard','library','exile'])Z(p.id,z).length=0;});0`);
  const t=await h.add('Lightning Bolt','graveyard','p2');await h.add('Lightning Bolt','hand','p2');await h.add('Lightning Bolt','library','p2');await h.add('Grizzly Bears','library','p2');
  const k=await h.add('Kotose, the Silent Spider');
  h.js(`R.X=compute(S).X;emit({type:'etb',uid:'${k}'});pushPending();0`);
  for(let g=0;g<3&&h.js(`!!pick&&!pick.qs`);g++)h.js(`act({a:'picked',u:'Z:${t}'})`);
  h.js(`if(!S.stack[0].units?.[0]?.targets?.length&&S.stack[0].units?.[0])S.stack[0].units[0].targets=['Z:${t}'];resolveTop();0`);
  for(let g=0;g<8&&h.js(`!!pick&&!!pick.qs`);g++){const q=h.js(`pick.qs[pick.i]`);h.js(`answer(${JSON.stringify(q.opts?q.opts.slice(0,q.pickN||1).map(o=>o[0]):q.a[0][0])})`);}
  const n=z=>h.js(`Z('p2','${z}').map(e=>e.card.name).sort().join(',')`);
  h.log('exil',n('exile'),'| biblio',n('library'),'| main',n('hand'));
  const perm=()=>h.js(`(()=>{R.X=compute(S).X;return Z('p2','exile').map(e=>{const p=permission(e.card,e.id,'exile','p1');return p?(p.anyMana?'oui(toute couleur)':'oui'):'non'}).join(' ')})()`);
  h.log('permission',perm());
  h.js(`(()=>{const e=Z('p2','exile')[0];openCheck(e.card,'p1','cast',null,null,e.id);pick.sel={'0':['P:p2']};render();doStack();return 0})()`);
  h.log('après un sort lancé',h.js(`S.stack.map(x=>x.name).join()`),'|',perm());
  h.js(`S.stack=[];S.emblems=[];0`);
  h.js(`S.emblems.push({name:'K',controller:'p1',duration:'whileCtl',srcUid:'${k}',triggers:[],reps:[],cards:Z('p2','exile').map(e=>e.id),statics:[{rule:{type:'mayPlay',zone:'exile',remembered:1,once:1,anyMana:1,filter:{}}}]});0`);
  h.js(`S.perms=[];applySBA({});0`);
  h.log('Kotose parti',perm(),'effets',h.js(`S.emblems.length`));
};
