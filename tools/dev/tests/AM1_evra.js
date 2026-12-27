// Evra : échange PV / force (701.12g, 613.4b)
module.exports=async(W,h)=>{
  const st=u=>h.js(`(()=>{const o=compute(S).X.objs['${u}'];return S.players[0].life+' PV, '+(o?o.p+'/'+o.t:'partie')})()`);
  const go=async(u,gone)=>{await h.jsa(`const c=await dbCard('Evra, Halcyon Witness');const A=c.activations[0];S.stack.push({uid:'s'+(S.nextId++),kind:'ability',name:c.name,controller:'p1',srcUid:'${u}',src:srcOfCard(c,'p1'),units:[{...unitOf(A,""),targets:[],targets2:[]}],params:{}});${gone?`removePerm('${u}','gy',compute(S).X);`:''}resolveTop();return 0;`);};
  const reset=(l)=>h.js(`S.perms=[];S.stack=[];S.effects=[];S.players[0].life=${l};0`);
  for(const [l,lock,gone] of [[20,0,0],[1,0,0],[20,1,0],[20,0,1]]){
    reset(l);if(lock)await h.add('Platinum Emperion','battlefield','p1');
    const u=await h.add('Evra, Halcyon Witness','battlefield','p1');await go(u,gone);
    h.log(l,lock?'Emperion':'',gone?'partie':'','->',st(u));
    if(l===20&&!lock&&!gone){h.js(`S.perms.find(p=>p.uid==='${u}').counters['+1/+1']=1;0`);h.log(' marqueur ->',st(u));await go(u,0);h.log(' second échange ->',st(u));}
  }
};
