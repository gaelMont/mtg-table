// Firemane Commando : pioche à deux attaquants ; l'autre joueur pioche seulement si aucune créature ne vous attaque.
module.exports=async(W,h)=>{
  h.js(`if(!P_('p3'))S.players.push({id:'p3',name:'J3',life:40,zones:{hand:[],library:[],graveyard:[],exile:[]}});0`);
  const run=async(who,defs)=>{h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.emblems=[];pick=null;S.combat=null;S.loop=null;S.turn=5;S.active='${who}';S.phase='attack';S.players.forEach(p=>{Z(p.id,'hand').length=0;Z(p.id,'library').length=0});render();0`);
    for(const p of ['p1','p2','p3'])for(let i=0;i<3;i++)await h.add('Forest','library',p);
    await h.add('Firemane Commando','battlefield','p1');const w=await h.add('Chandra, Torch of Defiance','battlefield','p1');
    const u=[];for(let i=0;i<defs.length;i++)u.push(await h.add('Grizzly Bears','battlefield',who));
    h.js(`for(const p of S.perms)p.sick=false;atkSel={${u.map((x,i)=>`'${x}':'${defs[i]==='W'?'W:'+w:defs[i]}'`).join(',')}};declareAttackers(true);pushPending();for(let i=0;i<5&&S.stack.length;i++)resolveTop();render();0`);
    h.log(who,'attaque',defs.join('+'),': mains',h.js(`['p1','p2','p3'].map(p=>Z(p,'hand').length).join('/')`));};
  await run('p1',['p2','p3']);await run('p1',['p2']);
  await run('p2',['p3','p3']);await run('p2',['p3','p1']);await run('p2',['W','p3']);await run('p2',['p3']);
};
