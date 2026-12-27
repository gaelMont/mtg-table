// Redirection facultative (Blood of the Martyr) et par marque (Reverberation) : choix d'ordre avec une modification propre au destinataire d'origine (616.1) ; Ruin in Their Wake.
module.exports=async(W,h)=>{
  const setup=async()=>{h.js(`pick=null;S.perms=[];S.stack=[];S.pending=[];S.optRedir=[];S.active='p1';S.phase='main1';for(const p of S.players)p.life=40;0`);
    return h.add('Goldnight Castigator','battlefield','p1');};
  /* le choix est posé pendant une action rejouable */
  const run=async(code,rdm)=>{h.js(`window.__f=()=>{const X=compute(S).X;logm(${code});};topRun(window.__f);0`);
    for(let i=0;i<6&&h.js(`!!pick`);i++){const k=h.js(`pick.qs[pick.i].key`);const v=k.startsWith('rdm')?rdm:k.startsWith('or:')?'y':'prev';if(k.startsWith('rdm'))h.log('  question :',h.js(`pick.qs[pick.i].a.map(x=>x[1]).join(' | ')`));h.js(`answer('${v}');0`);}};
  const dmg=(src,u)=>`dealDmg(${src},'${u}',2,false,X)`;
  for(const ch of ['mod','redir']){const u=await setup();
    h.js(`S.optRedir=[{id:'r1',name:'Blood of the Martyr',ctl:'p1',turn:S.turn,filter:{types:['Creature']}}];0`);
    await run(dmg(`{name:'Choc',controller:'p2',colors:['R'],types:['Instant'],kws:[]}`,u),ch);
    h.log('facultative',ch,': PV p1',h.js(`P_('p1').life`));}
  for(const ch of ['mod','redir']){const u=await setup();
    await run(dmg(`{name:'Lave',controller:'p2',colors:['R'],types:['Sorcery'],kws:[],marks:{redirectCtl:1}}`,u),ch);
    h.log('marque',ch,': PV p2',h.js(`P_('p2').life`),'; Castigator blessé',h.js(`S.perms.find(p=>p.uid==='${u}').damage||0`));}
  for(const wastes of [0,1])for(const may of wastes?['y','n']:['-']){
    h.js(`pick=null;S.perms=[];S.stack=[];for(const p of S.players)for(const z in p.zones||{})p.zones[z]=[];for(const z of ['library','hand'])for(const e of Z('p1',z).slice())takeCard(e.id);0`);
    await h.add('Forest','library','p1');await h.add('Grizzly Bears','library','p1');if(wastes)await h.add('Wastes','battlefield','p1');
    await h.jsa(`const c=clone(await dbCard('Ruin in Their Wake'));S.stack=[{uid:'s9',kind:'spell',name:c.name,text:c.oracle,card:c,controller:'p1',owner:'p1',src:{controller:'p1',types:c.types,colors:[],name:c.name,card:c},units:[{...unitOf(c.spell,''),targets:[],targets2:[]}]}];return 0;`);
    h.js(`resolveTop();0`);
    for(let i=0;i<6&&h.js(`!!pick`);i++){const Q=JSON.parse(h.js(`JSON.stringify({q:pick.qs[pick.i].q,a:pick.qs[pick.i].a||null,o:pick.qs[pick.i].opts||null,n:pick.qs[pick.i].pickN||0})`));
      const v=Q.o?[Q.o[0][0]]:may==='y'?(Q.a&&Q.a[0][0])||'yes':(Q.a&&Q.a[1][0])||'no';h.log('  choix :',Q.q.slice(0,90),'->',Q.o?Q.o[0][1]:v);h.js(`answer(${JSON.stringify(v)});0`);}
    h.log('Ruin : Wastes',wastes,may,'| Forest en jeu',h.js(`S.perms.filter(p=>p.card.name==='Forest').map(p=>p.tapped?'engagée':'dégagée').join()||'non'`),'| main',h.js(`Z('p1','hand').map(e=>e.card.name).join()||'-'`),'| biblio',h.js(`Z('p1','library').length`));}
};
