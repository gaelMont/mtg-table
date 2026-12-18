// Search for Glory : mana de sources de neige dépensé pour lancer le sort (107.4h, 601.2h) = PV gagnés ; recherche d'un permanent de neige, d'une carte légendaire ou d'une Saga.
module.exports=async(W,h)=>{
  h.js(`S.perms=S.perms.filter(p=>p.controller!=='p1');S.stack=[];S.pending=[];pick=null;S.active='p1';S.phase='main1';0`);
  await h.add('Snow-Covered Plains','battlefield','p1');await h.add('Snow-Covered Plains','battlefield','p1');await h.add('Plains','battlefield','p1');
  const snowN=(cost)=>h.js(`(()=>{const r=payable('p1','${cost}',0,compute(S).X);return r.ok?'mana de neige '+r.snowN:'impayable'})()`);
  h.log('{2}{W} : 2 terrains de neige + 1 normal',await snowN('{2}{W}'));
  h.js(`S.perms=S.perms.filter(p=>!(p.card.name==='Snow-Covered Plains'));0`);
  h.log('{W} : seulement une Plaine normale',await snowN('{W}'));
  for(const n of ['Lightning Bolt','Snow-Covered Forest','Grizzly Bears','Elspeth Conquers Death','Isamaru, Hound of Konda','Sol Ring','Ice Floe'])await h.add(n,'library','p1');
  const run=async(snow)=>{
    const life0=+await h.js(`P_('p1').life`);
    await h.jsa(`const c=clone(await dbCard('Search for Glory'));S.stack.push({uid:'s'+(S.nextId++),kind:'spell',name:c.name,text:c.oracle,card:c,controller:'p1',owner:'p1',perm:null,units:[{...unitOf(c.spell,''),targets:[]}],params:{},forced:false,snowSpentN:${snow}});resolveTop();return 1`);
    h.log('candidats',await h.js(`pick&&pick.qs?JSON.stringify(pick.qs.map(q=>(q.opts||q.a||[]).map(x=>x[1]).sort().join(' | '))):'pas de choix : '+JSON.stringify(Object.keys(pick||{}))`));
    return life0;
  };
  const l0=await run(2);
  h.js(`if(pick){const q=pick.qs[0];const o=(q.opts||q.a||[]).find(x=>/Isamaru/.test(x[1]));answer(pick.qs[0].pickN?[o[0]]:o[0]);}for(let i=0;i<4&&(S.pending.length||S.stack.length||pick);i++){if(pick)answer(pick.qs[0].pickN?[]:'');else if(S.pending.length)pushPending();else resolveTop();}0`);
  h.log('PV gagnés pour 2 mana de neige',(+await h.js(`P_('p1').life`))-l0);
  h.log('en main',await h.js(`Z('p1','hand').filter(e=>e.card.name==='Isamaru, Hound of Konda').length`));
  const l1=await run(0);
  h.js(`pick=null;S.stack=[];0`);
  h.log('PV gagnés pour 0 mana de neige',(+await h.js(`P_('p1').life`))-l1);
};
