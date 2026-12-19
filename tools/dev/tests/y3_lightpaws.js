// Light-Paws : une Aura lancée arrive, recherche d'une Aura (VM <=, nom différent de chaque Aura contrôlée, pouvant enchanter Light-Paws) mise attachée à Light-Paws
module.exports=async(W,h)=>{
  const settle=()=>h.js(`const ans=()=>{let g=0;while(pick&&g++<6){const q=pick.qs[pick.i];const L=q.opts||q.a||[];const o=L.find(x=>x[0]==='yes')||L[0];answer(q.pickN?[o[0]]:o[0]);}};for(let i=0;i<6;i++){ans();pushPending();ans();if(S.loop)break;if(S.stack.length)resolveTop();ans();}0`);
  const names=['Holy Strength','Pacifism','Unquestioned Authority','Curse of the Pierced Heart','Arrest'];
  const go=async(label,cast,hs)=>{
    h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.emblems=[];S.loop=null;pick=null;for(const p of S.players)for(const z of Object.keys(p.zones))p.zones[z]=[];S.active='p1';S.phase='main1';0`);
    const lp=await h.add("Light-Paws, Emperor's Voice",'battlefield','p1');const bear=await h.add('Grizzly Bears','battlefield','p1');
    for(const n of names)await h.add(n,'library','p1');
    if(hs)await h.jsa(`const c=await dbCard('Holy Strength');const p=addPerm(clone(c),'p1');p.attachedTo='${bear}';return p.uid;`);
    h.js(`S.pending=[];0`);
    await h.jsa(`const c=await dbCard('Pacifism');const p=addPerm(clone(c),'p1',${cast?"{castBy:'p1',castFrom:'hand',castByYou:1,enteredTurn:S.turn,owner:'p1'}":"{enteredTurn:S.turn,owner:'p1'}"});p.attachedTo='${bear}';emit({type:'etb',uid:p.uid,controller:'p1'},compute(S).X);return p.uid;`);
    h.log(label,': déclencheur en attente',h.js(`S.pending.length`));
    settle();
    const a=h.js(`S.perms.filter(p=>p.attachedTo==='${lp}').map(p=>p.card.name).join(',')||'aucune'`);
    h.log('  Aura sur Light-Paws :',a,'; bibliothèque :',h.js(`Z('p1','library').length`));
  };
  await go('Aura lancée',true);
  await go('Aura non lancée',false);
  await go('Aura lancée, Holy Strength déjà contrôlée',true,true);
};
