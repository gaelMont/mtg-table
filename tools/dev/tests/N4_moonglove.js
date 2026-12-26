// Touch of Moonglove : une créature blessée par la créature ciblée qui meurt ce tour-ci fait perdre 2 PV à son contrôleur
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.delayed=[];S.ts={drawn:{},spells:{}};for(const p of S.players)for(const z in p.zones)p.zones[z]=[];0`);
  const a=await h.add('Grizzly Bears','battlefield','p1');
  const b=await h.add('Hill Giant','battlefield','p2');
  const c=await h.add('Grizzly Bears','battlefield','p2');
  await h.jsa(`const c=await dbCard('Touch of Moonglove');S.stack.push({uid:'s1',kind:'spell',card:clone(c),name:c.name,controller:'p1',owner:'p1',src:srcOfCard(c,'p1'),units:[{actions:clone(c.spell.actions),parts:clone(c.spell.parts),targets:['${a}'],targets2:[],tfilter:c.spell.target,maxT:1,label:''}],params:{},duration:'eot'});resolveTop();return 0`);
  h.js(`(S.ts.dmgFrom??={})['${b}']=['${a}'];destroyPerm('${b}',compute(S).X);destroyPerm('${c}',compute(S).X);0`);
  h.log('en attente',h.js(`S.pending.length`));
  h.js(`S.pending.forEach(t=>S.stack.push({uid:t.uid,kind:'trigger',name:t.srcName,text:t.ab.text,controller:t.controller,src:t.src,ev:t.ev,units:[{actions:clone(t.ab.do),parts:[],targets:[],targets2:[],label:''}],params:{}}));S.pending=[];resolveTop();0`);
  h.log('PV p1',h.js(`P_('p1').life`),'p2',h.js(`P_('p2').life`));
};
