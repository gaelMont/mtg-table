// Commander's Insignia, Commander's Insight (903.8), Cobra Trap (118.9, 701.8a)
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='main1';0`);
  const g=await h.add('Grizzly Bears','battlefield','p1');
  await h.add("Commander's Insignia",'battlefield','p1');
  const pt=()=>h.js(`const o=compute(S).X.objs['${g}'];o.p+'/'+o.t`);
  h.log('sans lancer',pt());
  h.js(`P_('p1').cmdCasts={A:2,B:1};P_('p2').cmdCasts={C:2};0`);
  h.log('3 lancers',pt());
  // Insight : X=1, cible p2 (2 lancers)
  h.js(`for(let k=0;k<6;k++)putCard('p2','library',clone(S.perms[0].card));0`);
  const n0=h.js(`Z('p2','hand').length`);
  await h.jsa(`const c=clone(await dbCard("Commander's Insight"));S.stack.push({uid:'sb',kind:'spell',name:c.name,text:c.oracle,card:c,controller:'p1',owner:'p1',perm:null,units:[{...unitOf(c.spell,''),targets:['P:p2']}],params:{X:1},forced:false});resolveTop();return 1`);
  h.log('Insight X=1 : p2 pioche',h.js(`Z('p2','hand').length`)-n0);
  // Cobra Trap
  const cond=()=>h.js(`ev({ncDesByOpp:1},compute(S).X,{controller:'p1'})`);
  const a=await h.add('Sol Ring','battlefield','p1'),b=await h.add('Mind Stone','battlefield','p1'),c=await h.add('Hill Giant','battlefield','p1');
  const kill=(u,by)=>h.js(`runActions([{do:'destroy'}],{controller:'${by}',name:'t',units:[],params:{}},compute(S).X,['${u}']);0`);
  h.js(`S.ts={lifeGained:{},drawn:{},spells:{}};0`);
  const des=(u,by)=>h.js(`EFFD++;CURSO={controller:'${by}'};try{destroyPerm('${u}',compute(S).X)}finally{EFFD--;CURSO=null}`);
  h.log(des(a,'p1'));h.log('par soi',cond());
  h.log(des(c,'p2'));h.log('créature',cond());
  h.log(des(b,'p2'));h.log('artefact par adversaire',cond());
};
