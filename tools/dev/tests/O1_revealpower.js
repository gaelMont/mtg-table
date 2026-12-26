// Titan's Presence : exil si la force de la cible est au plus celle de la carte révélée en coût (601.2b)
module.exports=async(W,h)=>{
  const run=async(label,shown,target)=>{h.js(`pick=null;S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.active='p1';S.phase='main1';S.players.forEach(p=>{Z(p.id,'hand').length=0;Z(p.id,'exile').length=0;});0`);
    for(let i=0;i<3;i++)await h.add('Wastes','battlefield','p1');
    const t=await h.add(target,'battlefield','p2');const c=await h.add(shown,'hand','p1');const id=await h.add("Titan's Presence",'hand','p1');
    h.js(`openCheck(Z('p1','hand').find(e=>e.id==='${id}').card,'p1','cast',null,null,'${id}');pick.xs=[['${c}']];render();0`);
    h.js(`pick.sel={0:['${t}']};render();doStack();0`);
    const st=h.js(`S.stack.length`);h.js(`if(S.stack.length)resolveTop();render();0`);
    h.log(label,'pile',st,'exil p2',h.js(`Z('p2','exile').map(e=>e.card.name).join('/')||'aucun'`),'main p1',h.js(`Z('p1','hand').map(e=>e.card.name).join('/')`));};
  await run('A force 2 contre révélée 4/3','Thought-Knot Seer','Grizzly Bears');
  await run('B force 4 contre révélée 1/1','Eldrazi Mimic','Serra Angel');
};
