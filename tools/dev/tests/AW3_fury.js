// Aurelia's Fury : engage les créatures blessées « de cette façon » ; les joueurs blessés ne peuvent pas lancer de sort non-créature ce tour-ci.
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.emblems=[];S.active='p1';S.phase='main1';0`);
  const a=await h.add('Craw Wurm','battlefield','p2');const b=await h.add('Craw Wurm','battlefield','p2');
  h.js(`S.perms.find(p=>p.uid==='${b}').marks={};0`);
  await h.jsa(`const c=clone(await dbCard("Aurelia's Fury"));S.stack=[{uid:'s1',kind:'spell',name:c.name,text:c.oracle,card:c,controller:'p1',src:{controller:'p1',colors:['R','W'],types:['Instant'],name:c.name,card:c},srcUid:null,perm:null,units:[{...unitOf(c.spell,''),targets:['${a}','P:p2'],targets2:[],div:{'${a}':2,'P:p2':1}}],x:3,params:{X:3},forced:false,thisAb:null}];return 0;`);
  h.js(`resolveTop();render();0`);
  const tp=u=>h.js(`!!S.perms.find(p=>p.uid==='${u}').tapped`);
  h.log('blessée engagée',tp(a),'non ciblée engagée',tp(b),'PV p2',h.js(`P_('p2').life`),'PV p1',h.js(`P_('p1').life`));
  const ok=async(n,p)=>{const id=await h.add(n,'hand',p);return h.js(`(()=>{const e=locate('${id}').e;S.active='${p}';openCheck(e.card,'${p}','cast',null,null,e.id);const t=timing(e.card,'${p}','cast');pick=null;return t.L.some(x=>/Aurelia/.test(x[1]))?'interdit':'permis'})()`);};
  h.log('p2 éphémère',await ok('Lightning Bolt','p2'),'p2 créature',await ok('Grizzly Bears','p2'),'p1 éphémère',await ok('Lightning Bolt','p1'));
};
