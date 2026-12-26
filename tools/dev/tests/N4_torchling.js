// Torchling : changer la cible d'un sort qui ne cible que lui (115.7a)
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.ts={drawn:{},spells:{}};for(const p of S.players)for(const z in p.zones)p.zones[z]=[];0`);
  const t=await h.add('Torchling','battlefield','p1');
  const g=await h.add('Grizzly Bears','battlefield','p2');
  await h.jsa(`const c=await dbCard('Giant Growth');S.stack.push({uid:'s1',kind:'spell',card:clone(c),name:c.name,controller:'p2',owner:'p2',src:srcOfCard(c,'p2'),units:[{actions:[],parts:clone(c.spell.parts),targets:['${t}'],targets2:[],tfilter:c.spell.target,maxT:1,label:''}],params:{},duration:'eot'});return 0`);
  const ok=u=>h.js(`legalAny('S:s1',S.perms.find(p=>p.uid==='${t}').card.activations[2].target,{controller:'p1',uid:'${u}'},compute(S).X).ok`);
  h.log('ciblable pour Torchling',ok(t),'pour l\'ours',ok(g));
  h.js(`const p=S.perms.find(p=>p.uid==='${t}');const a=p.card.activations[2];S.stack.push({uid:'s2',kind:'ability',name:p.card.name,text:a.label,controller:'p1',src:srcOfCard(p.card,'p1'),srcUid:p.uid,units:[{actions:clone(a.actions),parts:[],targets:['S:s1'],targets2:[],tfilter:a.target,label:''}],params:{}});resolveTop();0`);
  h.log('question',h.js(`pick?[pick.qs[0].pickMin,pick.qs[0].opts.length].join('/'):'aucune'`));
  h.js(`answer(['${g}']);0`);
  h.log('cible changée',h.js(`S.stack[0].units[0].targets[0]==='${g}'`));
};
