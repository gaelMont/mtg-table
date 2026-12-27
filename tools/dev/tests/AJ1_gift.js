// Gift of Immortality : la créature revient, puis l'Aura se réattache au début de la prochaine étape de fin (603.7, 303.4f).
module.exports=async(W,h)=>{
  const run=async(label,{token,blink}={})=>{
    h.js(`S.perms=[];S.stack=[];S.pending=[];S.delayed=[];pick=null;S.effects=[];S.active='p1';S.phase='main1';for(const p of S.players){Z(p.id,'library').length=0;Z(p.id,'hand').length=0;Z(p.id,'graveyard').length=0;}0`);
    const c=token?h.js(`const t=addPerm({name:'Soldat',types:['Creature'],sub:[],colors:['W'],p:1,t:1,token:true,cost:'',mv:0,abilities:[]},'p2');render();t.uid`):await h.add('Grizzly Bears','battlefield','p2');
    await h.jsa(`const c=clone(await dbCard('Gift of Immortality'));const p=addPerm(c,'p1');p.attachedTo='${c}';render();return 0`);
    h.js(`removePerm('${c}','gy',compute(S).X);render();applySBA();pushPending();0`);
    for(let i=0;i<4&&h.js(`S.stack.length`);i++)h.js(`resolveTop();0`);
    const st=()=>h.js(`'BF '+S.perms.map(p=>p.owner+':'+p.card.name+(p.attachedTo?'>'+(S.perms.find(z=>z.uid===p.attachedTo)?.card.name||'?'):'')).join()+' | cim. '+S.players.map(p=>Z(p.id,'graveyard').map(e=>e.card.name).join()).join('/')+' | différées '+S.delayed.length`);
    h.log(label,'après la mort',await st());
    if(blink)h.js(`const q=S.perms.find(p=>p.card.name==='Grizzly Bears');removePerm(q.uid,'exile',compute(S).X);const e=Z('p2','exile')[0];const t=takeCard(e.id);cardToBattlefield(t.e,'p2',{});render();0`);
    h.js(`enterStep('end');pushPending();0`);for(let i=0;i<4&&h.js(`S.stack.length`);i++)h.js(`resolveTop();0`);
    h.log(label,'après la fin',await st());
  };
  await run('normal');await run('jeton',{token:1});await run('nouvel objet',{blink:1});
};
