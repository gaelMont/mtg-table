// Witch Engine : capacité ciblée (pas de mana, 605.1a) qui donne le contrôle
module.exports=async(W,h)=>{
  const w=await h.add('Witch Engine');
  h.log('capacités de mana',h.js(`manaAbs(compute(S).X.objs['${w}']).length`),'activées',h.js(`S.perms.find(p=>p.uid==='${w}').card.activations.length`));
  await h.jsa(`const c=await dbCard('Witch Engine'),a=c.activations[0];const so={controller:'p1',srcUid:'${w}',params:{},remembered:[],name:c.name,src:c,units:[{targets:['P:p2']}]};S._resolving=so;runActions(a.actions,so,compute(S).X,['P:p2'],{},'w');S._resolving=null;return 0;`);
  h.log('réserve p1',h.js(`JSON.stringify(poolOf('p1'))`),'contrôleur',h.js(`compute(S).X.objs['${w}'].controller`));
};
