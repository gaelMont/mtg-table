// Living Lore : en arrivant exile un instant/sorcellerie du cimetière (614.12) ; F/E = VM de la carte exilée (604.3) ; dégâts de combat : sacrifice, lancer gratuit
module.exports=async(W,h)=>{
  const settle=()=>h.js(`const ans=()=>{let g=0;while(pick&&g++<6){const q=pick.qs[pick.i];const L=q.opts||q.a||[];const o=L.find(x=>x[0]==='yes')||L[0];answer(q.pickN?[o[0]]:o[0]);}};for(let i=0;i<6;i++){ans();pushPending();ans();if(S.loop)break;if(S.stack.length)resolveTop();ans();}0`);
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.emblems=[];S.loop=null;pick=null;for(const p of S.players)for(const z of Object.keys(p.zones))p.zones[z]=[];S.active='p1';S.phase='combat';0`);
  await h.add('Lightning Bolt','graveyard','p1');await h.add('Demonic Tutor','graveyard','p1');await h.add('Grizzly Bears','graveyard','p1');
  const l=await h.jsa(`const c=await dbCard('Living Lore');const p=addPerm(clone(c),'p1');pick=null;enterWithChoices(p,compute(S).X);return p.uid;`);
  h.log('choix proposés :',h.js(`pick?pick.qs[0].opts.map(o=>o[1]).join(' / '):'aucun'`));
  const dt=h.js(`pick.qs[0].opts.find(o=>/Demonic/.test(o[1]))[0]`);
  h.js(`pick.A.eg=['${dt}'];pick.done(pick.A);pick=null;render();0`);
  h.log('exil :',h.js(`Z('p1','exile').map(e=>e.card.name+(e.exiledWith?' (lié)':'')).join(',')`),'; cimetière :',h.js(`Z('p1','graveyard').map(e=>e.card.name).join(',')`));
  h.log('F/E :',h.js(`(()=>{const o=compute(S).X.objs['${l}'];return o.p+'/'+o.t})()`));
  // dégâts de combat à un joueur : sacrifice, puis lancer gratuit de la carte exilée
  h.js(`emit({type:'damageOnce',uid:'${l}',toPlayer:true,toCre:false,combat:true,n:2},compute(S).X);0`);
  settle();
  h.log('Living Lore présent :',h.js(`S.perms.some(x=>x.uid==='${l}')`),'; exil :',h.js(`Z('p1','exile').map(e=>e.card.name+(e.freeCast?' (lancer gratuit)':'')).join(',')||'vide'`),'');
  h.log('lancer gratuit possible :',h.js(`S.loop?S.loop.castable.map(id=>locate(id).e.card.name).join(',')+' (étape '+S.loop.stage+', gratuit '+S.loop.castFree+')':'aucun processus'`));
  h.js(`loopStep('loopstop',{});0`);
  h.log('processus terminé :',h.js(`!S.loop`));
};
