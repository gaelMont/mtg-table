// Flames of the Blood Hand : blessures imprévenables, gain de vie remplacé par rien jusqu'à la fin du tour (614.1a).
module.exports=async(W,h)=>{
  const reset=()=>h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.emblems=[];S.loop=null;pick=null;S.active='p1';S.phase='main1';if(S.ts)delete S.ts.noGain;S.players.forEach(p=>p.life=20);render();0`);
  const cast=(tg)=>h.jsa(`const c=clone(await dbCard('Flames of the Blood Hand'));S.stack.push({uid:'fb',kind:'spell',name:c.name,text:c.oracle,card:c,src:{name:c.name,controller:'p1',colors:c.colors,types:c.types,kws:[]},controller:'p1',owner:'p1',perm:null,units:[{...unitOf(c.spell,''),targets:['${tg}']}],params:{},forced:false});resolveTop();render();return 1`);
  const pv=()=>h.js(`S.players.slice(0,2).map(p=>p.life).join('/')`);
  reset();await h.add('Leyline of Punishment','exile','p1');await cast('P:p2');h.log('joueur ciblé, PV',pv());
  h.js(`gainP('p2',5);gainP('p1',2);0`);h.log('après gains (p1 +2, p2 +5)',pv());
  h.js(`lifeAdd('p2',3);0`);h.log('total fixé plus haut',pv());
  reset();const k=await h.add('Chandra, Torch of Defiance','battlefield','p2');await cast(k);h.js(`gainP('p2',5);gainP('p1',1);0`);h.log('planeswalker ciblé : son contrôleur',pv());
};
