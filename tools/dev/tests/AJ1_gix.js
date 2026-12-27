// Gix's Command : marqueurs et lien de vie (la créature échappe au mode 2), retour du cimetière, sacrifice de la plus forte par chaque adversaire.
module.exports=async(W,h)=>{
  const run=async(label,modes)=>{
    h.js(`S.perms=[];S.stack=[];S.pending=[];pick=null;S.loop=null;S.effects=[];S.active='p1';S.phase='main1';for(const p of S.players){Z(p.id,'library').length=0;Z(p.id,'hand').length=0;Z(p.id,'graveyard').length=0;}0`);
    await h.add('Grizzly Bears','battlefield','p1');await h.add('Hill Giant','battlefield','p2');await h.add('Savannah Lions','battlefield','p2');await h.add('Craw Wurm','battlefield','p2');
    await h.add('Llanowar Elves','graveyard','p1');await h.add('Runeclaw Bear','graveyard','p1');await h.add('Air Elemental','graveyard','p1');
    await h.jsa(`const c=clone(await dbCard("Gix's Command"));S.stack.push({uid:'s'+(S.nextId++),kind:'spell',name:c.name,text:c.oracle,card:c,controller:'p1',owner:'p1',srcUid:null,src:{uid:'x',name:c.name,controller:'p1',colors:c.colors,types:c.types,sub:[],super:[],kws:[]},perm:null,units:${JSON.stringify(modes)}.map(i=>({...unitOf(c.spell.modes[i],c.spell.modes[i].label),targets:[],targets2:[]})),params:{}});resolveTop();return 0`);
    for(let i=0;i<6&&h.js(`!!pick`);i++){const q=h.js(`pick.qs[pick.i].opts.map(o=>o[1]).join()`);h.log(' choix',q);h.js(`const Q=pick.qs[pick.i];answer(Q.pickN?Q.opts.slice(0,Q.pickN).map(o=>o[0]):[Q.opts[0][0]]);0`);}
    h.log(label,h.js(`(()=>{const X=compute(S).X;return S.perms.map(p=>p.owner+':'+p.card.name+' '+X.objs[p.uid].p+'/'+X.objs[p.uid].t+((X.objs[p.uid].abilities||[]).some(a=>a.name==='Lifelink')?' lien de vie':'')).join(', ')+' | main '+Z('p1','hand').map(e=>e.card.name).join()})()`));
  };
  await run('marqueurs puis destruction',[0,1]);
  await run('retour et sacrifice',[2,3]);
};
