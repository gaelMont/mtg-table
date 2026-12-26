// Dwarven Catapult : X divisé entre les créatures de l'adversaire ciblé, arrondi à l'inférieur (107.1a).
module.exports=async(W,h)=>{
  const run=async(x,n)=>{
    h.js(`S.perms=[];S.stack=[];S.pending=[];0`);
    const u=[];for(let i=0;i<n;i++)u.push(await h.add('Craw Wurm','battlefield','p2'));
    const mine=await h.add('Craw Wurm','battlefield','p1');
    await h.jsa(`const c=clone(await dbCard('Dwarven Catapult'));S.stack=[{uid:'s1',kind:'spell',name:c.name,text:c.oracle,card:c,controller:'p1',src:{controller:'p1',colors:['R'],types:['Instant'],name:c.name,card:c},srcUid:null,perm:null,units:[{...unitOf(c.spell,''),targets:['P:p2'],targets2:[]}],x:${x},params:{X:${x}},forced:false,thisAb:null}];return 0;`);
    h.js(`resolveTop();0`);
    h.log('X='+x,'créatures='+n,'blessures',h.js(`JSON.stringify(S.perms.filter(p=>p.uid!=='${mine}').map(p=>p.damage||0))`),'les miennes',h.js(`S.perms.find(p=>p.uid==='${mine}').damage||0`));
  };
  await run(7,3);await run(2,3);await run(5,0);
};
