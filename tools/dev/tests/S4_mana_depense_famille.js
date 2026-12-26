// « si {X} a été dépensé pour le lancer » : condition d'intervention (603.4) et « sacrifiez à moins que » à la résolution (608.2h).
module.exports=async(W,h)=>{
  const run=async(name,lands,extra)=>{
    h.js(`S.perms=[];S.stack=[];S.pending=[];pick=null;S.active='p1';S.phase='main1';Z('p2','hand').length=0;Z('p1','hand').length=0;0`);
    for(const l of lands)await h.add(l,'battlefield','p1');
    if(extra)await h.add(extra[0],extra[1],'p2');
    const s=await h.add(name,'hand','p1');
    h.js(`openCheck(Z('p1','hand').find(e=>e.id==='${s}').card,'p1','cast',null,null,'${s}');render();doStack();resolveTop();render();0`);
    for(let i=0;i<6;i++){
      h.js(`pushPending();render();0`);
      if(h.js(`!!pick&&pick.mode==='check'`))h.js(`render();doStack();0`);
      if(h.js(`S.stack.length`))h.js(`resolveTop();render();0`);
    }
    h.log(name,lands.join(','),'| sur le champ',h.js(`S.perms.some(p=>p.card.name===${JSON.stringify(name)})`),
      '| célérité',h.js(`(()=>{const X=(R&&R.X)||{objs:{}};const p=S.perms.find(x=>x.card.name==='Gruul Scrapper');const o=p&&X.objs[p.uid];return !!o&&o.abilities.some(a=>a.kind==='keyword'&&a.name==='Haste')})()`),
      '| artefact p2',h.js(`S.perms.some(p=>p.card.name==='Sol Ring')`));
  };
  await run('Gruul Scrapper',['Forest','Forest','Forest','Mountain']);
  await run('Gruul Scrapper',['Forest','Forest','Forest','Forest']);
  await run('Azorius Herald',['Plains','Plains','Island']);
  await run('Azorius Herald',['Plains','Plains','Plains']);
  await run('Tin Street Hooligan',['Mountain','Forest'],['Sol Ring','battlefield']);
  await run('Tin Street Hooligan',['Mountain','Mountain'],['Sol Ring','battlefield']);
};
