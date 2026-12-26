// See Double ne peut pas être copié (101.2, 707.10) ; See the Truth : une carte depuis la main, trois depuis ailleurs, une pour une copie.
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='main1';0`);
  await h.add('See Double','library','p1');
  const run=(from,copy)=>h.jsa(`for(let i=0;i<3;i++)putCard('p1','library',clone(await dbCard('Island')));
    const c=clone(await dbCard('See the Truth'));const n=Z('p1','hand').length;
    S.stack=[{uid:'s'+(S.nextId++),kind:'spell',name:c.name,card:c,controller:'p1',owner:'p1',fromZone:'${from}',copy:${copy},units:[{targets:[],actions:c.spell.actions,parts:[],duration:'eot'}],src:{name:c.name,controller:'p1',colors:['U'],types:['Sorcery'],sub:[],super:[],kws:[]}}];
    for(let g=0;g<4&&S.stack.length;g++)resolveTop();window.__n=n;return 1;`).then(()=>{for(let i=0;i<4&&h.js(`!!pick`);i++)h.js(`{const q=pick.qs?pick.qs[pick.i]:pick.q;answer(q&&q.opts?q.opts.slice(0,q.pickN||1).map(o=>o[0]):[])}0`);return h.js(`Z("p1","hand").length-window.__n`);});
  h.log('depuis la main',await run('hand',false));
  h.log('depuis le cimetière',await run('graveyard',false));
  h.log('copie',await run('graveyard',true));
  const r=await h.jsa(`const c=clone(await dbCard('See Double'));
    S.stack=[{uid:'sA',kind:'spell',name:c.name,card:c,controller:'p2',units:[{targets:[]}]}];
    const c2=clone(await dbCard('See Double'));
    S.stack.push({uid:'sB',kind:'spell',name:'Copieur',card:{name:'Copieur',types:['Instant'],colors:[]},controller:'p1',units:[{targets:['S:sA'],actions:[{do:'copySpell',n:1,noNew:1}],parts:[],duration:'eot'}],src:{name:'Copieur',controller:'p1',colors:[],types:['Instant'],sub:[],super:[],kws:[]}});
    resolveTop();return S.stack.map(s=>s.name).join(', ')+' | modes '+c2.spell.modes.length+' cantBeCopied '+c2.cantBeCopied;`);
  h.log('pile après copie :',r);
};
