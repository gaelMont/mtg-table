// Wistfulness : « si {G}{G} / {U}{U} a été dépensé » (601.2h, 603.4), lancement normal et évocation
module.exports=async(W,h)=>{
  const t=(L,c)=>h.js(`String(cond({spentColorN:{c:'${c}',n:2,of:'GU'}},compute(S).X,{spentAllow:${JSON.stringify(L)},controller:'p1'}))`);
  for(const L of [['G','G'],['U','U','G','R','R'],['GU','GU'],['GU','GU','GU','GU','R'],['GW','GU','GU','GU'],[]])h.log(L.join(' ')||'rien','G',t(L,'G'),'U',t(L,'U'));
  const run=async(lands,way,leave)=>{
    h.js(`S.perms=[];S.stack=[];S.pending=[];pick=null;S.choice=null;S.active='p1';S.phase='main1';0`);
    for(const l of lands)await h.add(l,'battlefield','p1');await h.add('Sol Ring','battlefield','p2');
    for(let i=0;i<3;i++)await h.add('Forest','library','p1');
    const s=await h.add('Wistfulness','hand','p1');const H=h.js(`Z('p1','hand').length`);
    h.js(`openCheck(Z('p1','hand').find(e=>e.id==='${s}').card,'p1','cast',null,null,'${s}');${way?"pick.way=0;":''}render();doStack();resolveTop();render();pushPending();render();0`);
    const noms=()=>h.js(`S.stack.map(x=>{const t=x.text||x.ab?.text||'';return x.kind==='spell'?x.name:t.includes('{G}{G}')?'exil':t.includes('{U}{U}')?'pioche':'sacrifice';}).join(', ')||'vide'`);
    h.log(lands.join(',')+(way?' (évocation)':''),'| pile',noms());
    if(leave)h.js(`removePerm(S.perms.find(p=>p.card.name==='Wistfulness').uid,'gy',compute(S).X,{sac:1});0`);
    for(let i=0;i<8&&(h.js(`S.stack.length`)||h.js(`!!pick&&pick.mode==='choice'`));i++)h.js(`if(pick&&pick.mode==='choice'){answer([pick.qs[pick.i].opts[0][0]]);}else resolveTop();render();0`);
    h.log('  Sol Ring',h.js(`String(S.perms.some(p=>p.card.name==='Sol Ring'))`),'main nette',h.js(`Z('p1','hand').length`)-H+1,'choix restant',h.js(`String(!!pick)`),'Wistfulness en jeu',h.js(`String(S.perms.some(p=>p.card.name==='Wistfulness'))`));
  };
  await run(['Forest','Forest','Island','Island','Island']);
  await run(['Island','Island','Island','Island','Island']);
  await run(['Forest','Forest'],true,true);
};
