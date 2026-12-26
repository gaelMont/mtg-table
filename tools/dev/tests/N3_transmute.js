// Transmute Artifact : sacrifice, recherche, différence payée ou non (202.3, 118.12)
module.exports=async(W,h)=>{
  const run=async(sac,found,pay,lands)=>{
    h.js(`S.perms=[];S.stack=[];S.pending=[];pick=null;for(const z of ['library','graveyard','hand'])Z('p1',z).length=0;0`);
    if(sac)await h.add(sac,'battlefield','p1');
    for(let i=0;i<lands;i++)await h.add('Island','battlefield','p1');
    await h.add(found,'library','p1');
    await h.jsa(`const c=clone(await dbCard('Transmute Artifact'));const u='s'+(S.nextId++);S.stack.push({uid:u,kind:'spell',name:c.name,text:'',card:c,controller:'p1',owner:'p1',src:{controller:'p1',colors:c.colors,types:c.types,sub:[],name:c.name,kws:[]},srcUid:null,perm:null,units:[{...unitOf(c.spell,''),targets:[],targets2:[]}],params:{},forced:false,thisAb:null});return u`);
    h.js(`resolveTop();0`);
    const A={};
    for(let i=0;i<6&&h.js(`!!(pick&&pick.mode==='choice')`);i++){
      const qs=JSON.parse(h.js(`JSON.stringify(pick.qs)`));
      for(const q of qs){const o=q.opts||q.a;A[q.key]=q.key.startsWith('u:')?(pay?'paid':'notpaid'):q.pickN?o.slice(0,q.pickN).map(x=>x[0]):o[0][0];}
      h.js(`const A0=${JSON.stringify(A)};pick=null;resolveTop(A0);0`);
    }
    h.log(sac||'rien','->',found,pay?'payé':'non payé',':',h.js(`JSON.stringify({bf:S.perms.map(p=>p.card.name).filter(n=>n!=='Island'),gy:Z('p1','graveyard').map(e=>e.card.name).sort(),lib:Z('p1','library').length})`));
  };
  await run('Sol Ring','Mox Ruby',false,0);
  await run('Sol Ring','Gilded Lotus',true,4);
  await run('Sol Ring','Gilded Lotus',false,4);
  await run('Sol Ring','Gilded Lotus',true,1);
  await run(null,'Mox Ruby',false,0);
};
